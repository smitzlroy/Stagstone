# Moving stagstoneprotection.com to Netlify

This guide moves the Stagstone Protection website from Darren's personal GitHub Pages to a **Netlify account owned by Stagstone Protection**, on Netlify's **free plan**, with the enquiry form handled by **Netlify Forms**. The domain stays registered with **123 Reg**, and its DNS stays at 123 Reg.

Work through it in order. **Don't change anything at 123 Reg until Part C.** The current site stays online the whole time, and nothing in Parts A and B affects it.

Netlify details in this guide were checked against Netlify's documentation on 9 December 2026. Netlify changes its screens from time to time, so if a menu name is slightly different, look for the closest match.

---

## What you need

- About an hour for Parts A and B, plus up to a day of waiting for DNS in Part C.
- The business email inbox (`scott@stagstoneprotection.com`) to hand, for sign-up and form confirmation emails.
- The 123 Reg login for the account that holds `stagstoneprotection.com`.
- The website folder (this folder) on a Windows PC, to build the upload folder. Or ask Darren for a ready-made `netlify-deploy` folder.

---

## Part A: Netlify account

### 1. Create the account
1. Go to <https://app.netlify.com/signup>.
2. Sign up **with email** using the business address, not with a GitHub, GitLab or Bitbucket account. This keeps the site independent of anyone's personal GitHub.
3. Choose the **Free** plan if asked. Don't enter payment details.

### 2. Turn on two-factor authentication
1. Click your avatar (top right) and open **User settings**.
2. Find **Security** and set up **Two-factor authentication** with an authenticator app.
3. Save the recovery codes somewhere safe, away from the computer.

### 3. Understand the free plan
New Netlify accounts use **credits**. The free plan includes **300 credits a month** with a **hard limit**. If they run out, Netlify pauses the site and visitors see "Site not available" until the next month. You can't buy extra credits on the free plan.

What uses credits ([Netlify docs](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/)):

| What | Credits |
|---|---|
| Each **production deploy** (publishing an update) | 15 |
| Bandwidth (data sent to visitors) | 20 per GB |
| Web requests | 2 per 10,000 |
| **Netlify Forms submissions** | **Free, unlimited** |

This site is about 3.4 MB in total, and a full scroll of the home page downloads about 1.9 MB the first time; repeat visits use the browser's cache. As a rough guide, two updates a month (30 credits) leaves around 13 GB of bandwidth, which is several thousand full home-page visits. The main thing to avoid is publishing lots of small updates: **group changes together**.

### 4. Check credit usage
Go to your **team** (top-left menu) and open **Billing** or **Usage**. Check it weekly for the first month, then monthly. If usage climbs unexpectedly, speak to Darren before it reaches 300.

---

## Part B: Put the website on Netlify

### 5. Build the upload folder
On the PC with this folder:
1. Open the folder in File Explorer, click the address bar, type `powershell` and press Enter.
2. Run:
   ```powershell
   .\build.ps1
   ```
3. You should see `Built 40 files (3.4 MB) in ...\netlify-deploy` in green. Red `PROBLEM` lines mean something needs fixing first.

The build copies only the public website files, removes the old GitHub Pages settings and checks for broken links.

### 6. The folder to upload
Upload **`netlify-deploy`** and nothing else. It contains `index.html`, `404.html`, `_headers`, `robots.txt`, `sitemap.xml`, the page folders and `assets`. **Never upload the main project folder.** It contains notes, the build script and Git history.

### 7. First upload
1. Make sure you're logged in to Netlify.
2. Go to <https://app.netlify.com/drop>.
3. Drag the **`netlify-deploy`** folder onto the page.
4. Wait for it to finish. Netlify gives the site a random address such as `something-random-123.netlify.app`.
5. Optional: rename it in **Project configuration > General > Project details > Change project name**, for example to `stagstoneprotection`. The temporary address becomes `stagstoneprotection.netlify.app` if the name is free.

### 8. Make the site public and check it
New projects on the free plan may start **private**, so only you can see them. Netlify may show a "pre-launch" toolbar to say so.
1. Select **Make public**, or go to **Project configuration > General > Visitor access > Project visibility** and choose **Public**.
2. Open the `.netlify.app` address in a private/incognito window and check every page.

> **About the "Powered by Netlify" badge.** Netlify adds a small "Powered by Netlify" badge to the bottom corner of new free-plan sites, and on the free plan it can't be switched off (checked on the live site, 10 December 2026). Upgrading to Netlify's Personal plan lets you turn it off under **Project configuration > General > Powered by Netlify badge**. Because the site's security settings don't allow inline code, the browser console shows two harmless warnings about Netlify's badge script. Visitors don't see them, and the site works normally.

### 9. Turn on form detection
1. In the project, go to **Forms**.
2. Select **Enable form detection**.
3. **Upload the site again** so Netlify scans it: go to **Deploys** and drag the same `netlify-deploy` folder onto the drop area at the bottom of the page. Netlify only looks for forms after detection is switched on.

### 10. Check Netlify found the form
Under **Forms** you should now see a form called **`enquiry`**. If it isn't there, check that form detection is enabled and redeploy.

---

## Part C1: Enquiry emails

### 11. Send enquiries to the business inbox
1. Go to **Forms > Submission notifications** and select **Add notification > Email notification**.
2. Event: **New form submission**. Form: **enquiry**.
3. Email: the business address that should receive enquiries.
4. Save.

If the address isn't the Netlify account's own login, Netlify emails it **once** to confirm. **Notifications only start after someone clicks Confirm** in that email. Check the junk folder.

Netlify sends these emails from `formresponses@netlify.com`, so add that address to the mailbox's safe senders. The subject line is set by the form: **"New website enquiry (number)"**.

### 12. Where enquiries are stored
**Forms > enquiry** lists every verified enquiry. Netlify's spam filter (Akismet) puts suspected spam under **Spam submissions**. Look there occasionally in case a real enquiry was caught. You can mark it as verified.

### 13 to 16. Test the form
On the `.netlify.app` address:

| Test | Expected result |
|---|---|
| Press **Send enquiry** with everything empty | Red messages under Full name, Email and How can we help, and nothing is sent |
| Enter `test@` as the email | "Please enter a valid email address…" |
| Fill in all fields properly and send | Button shows "Sending…", then the message *"Thank you for contacting Stagstone Protection…"* appears and the form clears |
| Check **Forms > enquiry** | The test enquiry is listed with every field |
| Check the business inbox | A notification email arrives within a few minutes |
| Press **Reply** in that email | The reply is addressed to the email typed into the form |
| Turn off Wi-Fi/data and send | An error message appears and everything typed is kept |

Delete test enquiries from the dashboard afterwards.

---

## Part C2: Point the domain at Netlify

### 17 to 19. Add the domain in Netlify
1. Go to **Domain management > Production domains > Add a domain**.
2. Enter `stagstoneprotection.com` and confirm you own it. Netlify adds both `stagstoneprotection.com` and `www.stagstoneprotection.com` automatically.
3. Make sure **`stagstoneprotection.com`** is marked as the **primary domain** (Options > Set as primary domain). Netlify then redirects `www` to it automatically.
4. Select **Pending DNS verification** next to each domain and **write down exactly what Netlify shows**. **Use the values Netlify shows you, not the examples below.**

> Netlify recommends using `www` as the primary domain when DNS stays outside Netlify, because a `www` address can use its global network more directly. The site is set up for `stagstoneprotection.com` as the primary address, as requested. It works well that way, and you can change it later.

### 20. Open DNS at 123 Reg
1. Log in at <https://www.123-reg.co.uk/>.
2. Open **Domains > stagstoneprotection.com > DNS** (labelled **Manage DNS** or **DNS Records**).

### 21. Back up what's there (don't skip this)
Take screenshots of the **DNS Records** tab and the **Forwarding** tab before changing anything. These records were visible from the internet on 9 December 2026:

| Type | Name | Value | Purpose | Change? |
|---|---|---|---|---|
| A | @ | 3.33.251.168 | 123 Reg web forwarding to GitHub | **Replace** |
| A | @ | 15.197.225.128 | 123 Reg web forwarding to GitHub | **Replace** |
| CNAME | www | stagstoneprotection.com | www address | **Replace** |
| MX | @ | stagstoneprotection-com.mail.protection.outlook.com | **Email** | Keep |
| TXT | @ | v=spf1 include:spf.protection.outlook.com -all | **Email (SPF)** | Keep |
| TXT | _dmarc | v=DMARC1; p=quarantine; … | **Email (DMARC)** | Keep |
| CNAME | autodiscover | autodiscover.outlook.com | **Email (Outlook setup)** | Keep |
| CNAME | enterpriseregistration | enterpriseregistration.windows.net | Microsoft 365 | Keep |
| CNAME | enterpriseenrollment | enterpriseenrollment-s.manage.microsoft.com | Microsoft 365 | Keep |
| NS | @ | ns53/ns54.domaincontrol.com | 123 Reg nameservers | **Keep (don't change nameservers)** |

No DKIM records (`selector1._domainkey` / `selector2._domainkey`) were found. If your screenshot shows any `_domainkey`, `TXT` or other Microsoft records, **keep those too**. The rule is simple: **only touch the `@` A records, the `www` record and the forwarding.**

### 22. Remove the GitHub forwarding
1. Open the **Forwarding** tab.
2. Delete the web forwarding that sends the domain to `smitzlroy.github.io/Stagstone`, including any forwarding on `www`.
3. Don't touch email forwarding, if there is any.

123 Reg may put a "Parked" A record back on `@` after you remove forwarding. That's fine, because you replace it in the next step.

### 23 to 26. Add the Netlify records
On the **DNS Records** tab:

1. **The main domain (`@`).** Netlify's [external DNS instructions](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/) give two options:
   - If 123 Reg offers an **ALIAS** or **ANAME** record type, add `@` pointing to the value Netlify shows (currently `apex-loadbalancer.netlify.com`).
   - Otherwise add an **A** record for `@` with the IP address Netlify shows (currently `75.2.60.5`).

   **Delete every other A record on `@`.** Only the Netlify one should remain.
2. **`www`.** Edit the existing `www` record so it's a **CNAME** pointing to your Netlify address, e.g. `stagstoneprotection.netlify.app`, exactly as Netlify shows it.
3. **Leave the MX, TXT, autodiscover, enterprise and NS records exactly as they are.**
4. Save.

### 27. Wait for DNS
DNS changes usually show up within an hour, but can take up to a day. Some people may still see the old site during that time. That's normal.

To check from a Windows PC:
```powershell
Resolve-DnsName stagstoneprotection.com -Server 8.8.8.8
Resolve-DnsName www.stagstoneprotection.com -Server 8.8.8.8
```
The first should show Netlify's address, and the second should show your `.netlify.app` name.

### 28. HTTPS certificate
Once Netlify sees the new DNS, it issues a free certificate automatically. Check **Domain management > HTTPS**. It should say the certificate is active. If it's still waiting after a few hours, select **Verify DNS configuration**.

### 29 and 30. Check the addresses
In a private/incognito window, check each address:

| Type | Should end up at |
|---|---|
| `stagstoneprotection.com` | `https://stagstoneprotection.com/` |
| `http://stagstoneprotection.com` | `https://stagstoneprotection.com/` |
| `www.stagstoneprotection.com` | `https://stagstoneprotection.com/` |

The address bar must **never** show `github.io`. If it does, the 123 Reg forwarding is still switched on (step 22), or your browser remembers the old redirect. Try another browser or a phone on mobile data.

---

## Part D: Final checks

31. Open the site on a desktop and a phone: home page, every menu item, footer links, and the 404 page (try `stagstoneprotection.com/test`).
32. Check images load and the menu opens on a phone.
33. Send one real test enquiry from `stagstoneprotection.com/contact/` and confirm the email arrives.
34. **Check business email still works:** send an email to `scott@stagstoneprotection.com` from a personal account, and send one out from it.
35. **Only now** tell Darren everything works. He can then retire the GitHub Pages copy (switch off Pages in the GitHub repository settings, or replace it with a redirect to `stagstoneprotection.com`). Leave it running until then; it's the fallback.

Also, once live: register the site with [Google Search Console](https://search.google.com/search-console) and submit `https://stagstoneprotection.com/sitemap.xml`. This is optional but helps the site appear in Google.

---

## Rollback plan

| Problem | Do this |
|---|---|
| The Netlify site has a problem after an update | **Deploys**, select the last good deploy, **Publish deploy**. It's live again within seconds. |
| The domain doesn't work after the DNS change, or email stops | At 123 Reg, put the records back exactly as in your step 21 screenshots. Restore the **Forwarding** to `https://smitzlroy.github.io/Stagstone/` if you want the old site back. The GitHub Pages copy keeps working throughout. |
| Email stops working | You've almost certainly changed or deleted a mail record. Restore the MX, TXT and CNAME records from the screenshot. Email isn't affected by the website records. |
| HTTPS certificate won't issue | Check there are no leftover A records on `@` other than Netlify's, then select **Verify DNS configuration** in Netlify. |

---

## Future maintenance

### 36. Publishing an update
1. Make the change in the website folder (or ask Darren).
2. Run `.\build.ps1`.
3. In Netlify, open **Deploys** and drag the new `netlify-deploy` folder onto the drop area.

Each update costs 15 credits, so collect changes and publish them together. If you change `assets/css/styles.css` or `assets/js/site.js`, update the `?v=` date in every page (see README).

The free plan allows only one person on the Netlify account, so Darren can't be added as a team member without upgrading. Either Scott uploads the folder Darren sends him, or Darren uploads it with Scott present. **Don't share the Netlify password or 2FA codes by email.**

### 37. Rolling back
**Deploys**, select an earlier deploy, then **Publish deploy**. Netlify keeps your previous deploys.

### 38. Monitoring usage
Check **Billing/Usage** each month (step 4). Bandwidth is the main cost. If the site ever gets close to 300 credits, the options are to move to Netlify's Personal plan or to reduce image sizes further.

### 39. Reviewing enquiries
Notification emails arrive in the business inbox. Everything is also kept under **Forms > enquiry**. Check **Spam submissions** occasionally, and delete old enquiries once they're dealt with, in line with the privacy notice.

### 40. Backups
- Keep a copy of this whole folder somewhere safe (OneDrive or a dated zip), especially after each change.
- The GitHub repository can also stay as a private backup copy. The live site doesn't depend on it.
- Keep the step 21 DNS screenshots.
