# Stagstone Protection — website

A fast, modern, static website for **Stagstone Protection Ltd**. There's no framework, database or CMS: plain HTML, CSS and JavaScript, hosted on **Netlify** (free plan) with **Netlify Forms** handling enquiries.

**Moving the site to Netlify for the first time? Follow [MIGRATION.md](MIGRATION.md).**

## Site map

| Page | File |
|---|---|
| Home | `index.html` |
| Experience (Royal protection experience) | `experience/index.html` |
| Estate Management | `estate-management/index.html` |
| RST & CPO | `rst-cpo/index.html` |
| About (founder) | `about/index.html` |
| Contact (with the enquiry form) | `contact/index.html` |
| Enquiry sent (shown only if JavaScript is off) | `contact/thank-you/index.html` |
| Privacy notice | `privacy/index.html` |
| Page not found | `404.html` |

Hosting files: `_headers` (security and caching headers for Netlify), `robots.txt`, `sitemap.xml`. `build.ps1` creates the folder you upload to Netlify.

Shared files:

- `assets/css/styles.css` — all styling (colours, fonts and layout are set at the top)
- `assets/js/site.js` — header, footer, navigation and **contact details** (one place)
- `assets/img/` — logo, icons and photography
- `assets/fonts/` — self-hosted fonts (Cormorant Garamond and Manrope, SIL Open Font Licence)

## How to update

### Change the phone number, email, company number or menu
Open `assets/js/site.js` and edit the `SITE` block at the top. The header, footer and contact page all update automatically. The phone number is currently blank, so it is hidden everywhere. To show a number, enter it (e.g. an office line), and also add a Telephone line to `contact/index.html` and a `"telephone"` entry to the structured data in `index.html`.

```js
const SITE = {
  phone: "",              // blank = hidden; e.g. "+44 1234 567 890"
  email: "scott@stagstoneprotection.com",
  companyNumber: "",      // e.g. "SC123456" – shown in the footer
  registeredOffice: "",   // shown in the footer
  preview: false,         // set to true to show a "Preview" badge
  nav: [ ... ]            // menu items
};
```

### Change wording on a page
Open the page's `index.html` and edit the text between the tags. For example:

```html
<h2>Well planned. <em>Calmly</em> delivered.</h2>
<p>Every client and property has different priorities…</p>
```

Words wrapped in `<em>…</em>` appear in the silver italic accent style.

### Swap a photo
Put the new image in `assets/img/`, ideally a landscape JPG about 2000px wide and under 400 KB. Then change the `src="…"` on the relevant `<img>` and update its `alt` text.

### Update the founder's portrait
Replace `assets/img/scott-cox.jpg` with a new portrait of the same name. Portrait orientation (about 2:3) works best.

### Contact form
The form on the contact page is a Netlify Form called `enquiry`. Netlify collects each enquiry, filters spam and emails it to the address set in the Netlify dashboard (**Forms > Submission notifications**). The visitor's email address is used as the reply-to address, so pressing Reply answers them directly.

- To add or remove a field, edit the `<form>` in `contact/index.html`, then redeploy. Netlify reads the form fields when the site is deployed.
- Keep `name="email"` on the email field so replies work, and keep the hidden `form-name` and `bot-field` fields.
- On the old GitHub Pages copy of the site, the form falls back to opening the visitor's email app, because GitHub Pages cannot receive forms.

### Make changes show straight away
Browsers keep a copy of `styles.css` and `site.js` for up to 10 minutes. Every page links to them with a version number, e.g. `site.js?v=20261209`. After changing either file, replace that number in every page (including both places in `404.html` and `contact/thank-you/index.html`) with today's date so visitors get the new version immediately.

## Publish an update

1. Make your changes and check them locally (below).
2. In PowerShell, in this folder, run `.\build.ps1`. It creates the **`netlify-deploy`** folder and checks it for broken links and leftover files.
3. In Netlify, open the site, go to **Deploys**, and drag the `netlify-deploy` folder onto the drop area.

Each production deploy uses 15 of the free plan's 300 monthly credits, so group changes together. Full instructions, including rollback, are in [MIGRATION.md](MIGRATION.md).

Only the files listed in `build.ps1` are published. This README, `MIGRATION.md`, `build.ps1`, Git history and any supplied source files (such as the original portrait and print PDF) are never uploaded.

## Preview locally

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

The enquiry form only sends on Netlify. Locally it will show its error message, which is expected.

## Still to do

- [ ] Replace the logo with the original vector (SVG) artwork from the designer. The current mark is extracted from the business-card mock-up.
- [ ] Add the company number and registered office (`companyNumber`, `registeredOffice`), which UK companies must show on their website
- [ ] Confirm all biography wording, honours and claims with Scott, including the "stag and the stone" wording on the About page
- [ ] Confirm the privacy notice wording with Scott (lawful basis, retention, ICO registration)
- [ ] Add any licensing or accreditation details (e.g. SIA licence, ICO registration, insurance) if desired
- [ ] Move hosting to Netlify and point `stagstoneprotection.com` at it ([MIGRATION.md](MIGRATION.md))

## Image credits

Photography from [Unsplash](https://unsplash.com), used under the Unsplash Licence. The source of each image is `https://images.unsplash.com/<photo id>`:

| File | Unsplash photo |
|---|---|
| hero-highland-loch.jpg | photo-1639156310190-21cc5e7cef7a |
| estate-manor.jpg | photo-1787304494167-2ceeaaaf0a5d |
| estate-gates.jpg | photo-1770398213837-3bf893afb4d8 |
| cpo-range-rover.jpg | photo-1739545886706-12f45c90f9e9 (number plate blurred) |
| rst-range-rover-estate.jpg | photo-1549632891-a0bea6d0355b (number plate blurred) |
| highland-loch.jpg | photo-1639156310190-21cc5e7cef7a |
| scottish-castle-loch.jpg | photo-1589489873423-d1745278a8f4 |
| misty-forest.jpg | photo-1731770204188-5369f5f698bf |
| rst-london-townhouse.jpg | photo-1682367857654-8b740bfa379a |
| estate-mansion.jpg | photo-1660930854679-00512cee59d5 |
| stag-red-deer.jpg | photo-1643665338717-9a27bea5bbc6 |
| estate-vehicle.jpg | photo-1653641305372-a084f9b78858 |
| airfield-arrival.jpg | photo-1684426091058-555f5ffc0fdd |

`scott-cox.jpg` was supplied by Stagstone Protection.
