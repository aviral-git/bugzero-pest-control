# BugZero website

The website of BugZero 24/7 Pest Control Goa (pestcontrolgoa.in). React in front, Spring Boot behind, one jar to run.

```
frontend/   React 19, React Router, Vite. Every page is also written as plain HTML when you build.
backend/    Spring Boot 4, Java 21. Serves the site, mails the enquiries, talks to the optional AI helper.
```

## Run it

You need Java 21 or newer. For work on the pages you also need Node 22.12 or newer.

**The whole site, as on the live server** (the build downloads its own Node):

```
cd backend
.\mvnw.cmd package
java -jar target\bugzero-site.jar --spring.profiles.active=dev
```

Open http://localhost:8080. With the `dev` profile, mails are shown in the log and not sent.
Another port: add `--server.port=9090`.

**While you change pages** (updates as you save), in two terminals:

```
cd backend    then   .\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=dev"
cd frontend   then   npm install   and   npm run dev
```

Open http://localhost:5173. If the backend is on another port, set `BACKEND_URL` first,
for example `$env:BACKEND_URL="http://localhost:9090"`.

**Tests:** `.\mvnw.cmd test` in `backend`, `npm test` in `frontend`.

## Before you go live

1. Fill in `frontend/src/config/site.js`: phone, WhatsApp, address, legal name and GSTIN. Then build again.
2. Create the four mailboxes: info, sales, billing and hr @pestcontrolgoa.in.
3. Set the variables below on the server, and start the jar **without** the `dev` profile.
4. Send yourself a test enquiry from the Contact page. Check the spam folder too.
5. When SSL works, set `HTTPS_ONLY=true`.
6. Add the site at search.google.com/search-console and submit https://pestcontrolgoa.in/sitemap.xml

| Variable | What it is |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT` | Mail server. The port is 587 unless you change it. For 465 also set `SMTP_SSL=true` and `SMTP_STARTTLS=false` |
| `SMTP_USERNAME`, `SMTP_PASSWORD` | The mailbox that sends. Never put the password in a file of this project |
| `MAIL_FROM` | Sender address, `info@pestcontrolgoa.in` unless you change it |
| `HTTPS_ONLY` | `true` sends http visitors to https |
| `PORT` | 8080 unless you change it |
| `BUGZERO_AI_KEY` | Optional AI helper, see below |

The hosting must be able to run Java, such as a VPS. Ordinary cPanel or PHP hosting usually cannot.
If nginx or another proxy stands in front, let it pass on `Host`, `X-Forwarded-For` and `X-Forwarded-Proto`.
Without these the enquiry form refuses visitors or counts them all as one.

## Good to know

- **Enquiries are mailed, not stored.** The privacy policy says the website keeps no copy. If you ever add a database,
  change the policy first. Every mail ends with a CONSENT RECORD: keep these mails.
- **Consent words** are in one file, `frontend/src/config/consent.json`, used by the forms and the server.
  If you change the words, change the version there too.
- **Limits:** 5 enquiries from one address in 10 minutes and 100 an hour in all. They are kept in memory, so they start
  again when the server restarts, and they assume one running server.
- **Chat answers** are in `frontend/src/components/chat/knowledge.js`. The chat works without AI, at no cost.
- **AI helper (off):** set `BUGZERO_AI_KEY` on the server, change `ai: false` to `ai: true` in `site.js` and build again.
  Set a monthly spending limit first. What it may say comes from `backend/src/main/resources/chat-facts.txt`.
- **New page:** add a file in `frontend/src/pages`, list it in `pages/index.js`, and add it to `public/sitemap.xml`.

## Deploy on Render

`render.yaml` and `Dockerfile` do the work. In Render choose **New > Blueprint**, pick this repository and the
`master` branch, and fill in the three mail settings it asks for. Every push to `master` then deploys by itself.

- **Mail:** the free plan blocks the usual mail ports, so use a mail service that accepts port 2525 (check with the
  service), and verify pestcontrolgoa.in there. Until mail works, "Send enquiry" shows visitors an error.
- **Free plan:** the site sleeps after 15 minutes without visitors, and the next visitor waits while it starts.
- **Domain:** add pestcontrolgoa.in under Settings > Custom Domains, and make the DNS changes Render shows.
