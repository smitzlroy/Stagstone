<#
  Builds the Netlify upload folder for Stagstone Protection.

  Usage (from this folder, in PowerShell):
      .\build.ps1

  Output: .\netlify-deploy\  - drag this folder onto Netlify (see MIGRATION.md).

  What it does:
    - copies only the public website files (no Git history, notes, source images or scripts)
    - removes blocks marked <!-- github-pages-only:start --> ... <!-- github-pages-only:end -->
    - switches on blocks marked <!-- netlify-only:start ... netlify-only:end -->
    - checks the result for leftover GitHub Pages references and missing files
#>
$ErrorActionPreference = "Stop"
$src = $PSScriptRoot
$out = Join-Path $src "netlify-deploy"
$utf8 = New-Object System.Text.UTF8Encoding $false

$include = @(
  "index.html", "404.html", "robots.txt", "sitemap.xml", "_headers",
  "about", "contact", "estate-management", "experience", "privacy", "rst-cpo", "assets"
)

if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory $out | Out-Null
foreach ($item in $include) {
  $path = Join-Path $src $item
  if (-not (Test-Path $path)) { throw "Missing required file or folder: $item" }
  Copy-Item $path -Destination $out -Recurse
}

$gh = '(?s)[ \t]*<!-- github-pages-only:start -->.*?<!-- github-pages-only:end -->\r?\n?'
$nl = '(?s)<!-- netlify-only:start\r?\n(.*?)[ \t]*netlify-only:end -->'
Get-ChildItem $out -Recurse -Filter *.html | ForEach-Object {
  $html = [IO.File]::ReadAllText($_.FullName)
  $html = [regex]::Replace($html, $gh, "")
  $html = [regex]::Replace($html, $nl, '$1')
  [IO.File]::WriteAllText($_.FullName, $html, $utf8)
}

# Sanity checks
$problems = @()
$files = Get-ChildItem $out -Recurse -File
foreach ($f in $files | Where-Object { $_.Extension -in ".html", ".js", ".css", ".txt", ".xml" -or $_.Name -eq "_headers" }) {
  $text = [IO.File]::ReadAllText($f.FullName)
  if ($text -match 'github\.io|github-pages-only|netlify-only') { $problems += "GitHub Pages leftovers in $($f.FullName)" }
  if ($text -match 'noindex, nofollow') { $problems += "Preview 'noindex' left in $($f.FullName)" }
}
foreach ($f in $files | Where-Object { $_.Extension -eq ".html" }) {
  $html = [IO.File]::ReadAllText($f.FullName)
  foreach ($m in [regex]::Matches($html, '(?:src|href)="([^"#:?]+)(?:\?[^"]*)?"')) {
    $ref = $m.Groups[1].Value
    if ($ref -match '^(mailto|tel|https?):') { continue }
    $base = if ($ref.StartsWith("/")) { $out } else { $f.DirectoryName }
    $target = Join-Path $base ($ref.TrimStart("/") -replace "/", "\")
    if (-not (Test-Path $target)) { $problems += "Broken link '$ref' in $($f.FullName.Substring($out.Length))" }
  }
}
if ($files | Where-Object { $_.Name -match '\.(md|ps1|pdf|jpeg|map)$|^\.' }) { $problems += "Non-public files found in the deploy folder" }
if (-not (Select-String -Path (Join-Path $out "contact\index.html") -Pattern 'data-netlify="true"' -Quiet)) { $problems += "Netlify form attribute missing from contact page" }

if ($problems) { $problems | ForEach-Object { Write-Host "PROBLEM: $_" -ForegroundColor Red }; exit 1 }
$size = ($files | Measure-Object Length -Sum).Sum / 1MB
Write-Host ("Built {0} files ({1:N1} MB) in {2}" -f $files.Count, $size, $out) -ForegroundColor Green
