# BugZero website

The website of BugZero 24/7 Pest Control Goa (pestcontrolgoa.in). A static React website: no server to run.

```
frontend/   React 19, React Router, Vite. Every page is also written as plain HTML when you build.
```

## Run it

You need Node 22.12 or newer.

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The pages update as you save.

- **Build:** `npm run build` writes the finished website to `frontend/dist`.
- **Tests:** `npm test`.

## Before you go live

1. Create the four mailboxes: info, sales, billing and hr @pestcontrolgoa.in.
2. Set up the enquiry form, see below.
3. Keep the Google Sheet private, and turn on 2-Step Verification for its Google account.
4. Fill in the rest of `site.js`: phone, address, legal name and GSTIN.
5. After deploying, send a test from the booking, contact and job forms. Check the spam folders too.
6. Add the site at search.google.com/search-console and submit https://pestcontrolgoa.in/sitemap.xml

## Set up the enquiry form

Use the Google account where you want to read the enquiries.

1. Create a new Google Sheet, then open **Extensions > Apps Script**.
2. Delete what is there, paste in all of `google/enquiries.gs`, and save.
3. Choose **setup** at the top and press **Run**. Allow the permissions. Google warns that the app is not verified,
   because it is your own script: press **Advanced**, then **Go to**. A sample email arrives.
4. Press **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Press **Deploy**.
5. Copy the web app address, which ends in `/exec`, into `FORM_URL` in `frontend/src/config/site.js`.

After changing the script: **Deploy > Manage deployments > Edit > New version**. This keeps the same address.

## Good to know

- **Enquiries go through a Google script**, which saves them in a Google Sheet and mails them. If you change the
  service, change the privacy policy and the Content-Security-Policy in `render.yaml` too. Every enquiry ends with a
  CONSENT RECORD: keep these. If someone asks you to delete their data, delete both the row and the email.
- **Limits:** 60 enquiries an hour, set in the script. A normal Gmail account can send about 100 emails a day; after
  that, enquiries are still saved in the Sheet, with "no" under Emailed.
- **Visits are counted with Google Analytics**, through the Tag Manager container in `GTM_ID` in `site.js`. It is off on
  localhost. The privacy policy says it is not used for advertising, so `lib/analytics.js` refuses advertising use. Before
  you add ads or other tags in Tag Manager, change that file, the privacy policy and the Content-Security-Policy.
- **Consent words** are in one file, `frontend/src/config/consent.json`. If you change the words, change the version there too.
- **Chat answers** are in `frontend/src/components/chat/knowledge.js`. The chat works without AI, at no cost.
- **New page:** add a file in `frontend/src/pages`, list it in `pages/index.js`, and add it to `public/sitemap.xml`.

## Deploy on Render

`render.yaml` sets up a free Static Site, which does not sleep. In Render choose **New > Blueprint**, pick this
repository and the `master` branch. Every push to `master` then deploys by itself.

- **Domain:** add pestcontrolgoa.in under Settings > Custom Domains, and make the DNS changes Render shows. Keep the MX
  and TXT records, or mail to the domain stops.
- **The older Docker service** (`bugzero-site`) is not needed any more. Move the domain off it, then delete it in Render.
- **Without the Blueprint:** New > Static Site, root directory `frontend`, build command `npm ci && npm run build`,
  publish directory `dist`. Then add the headers from `render.yaml` by hand.
