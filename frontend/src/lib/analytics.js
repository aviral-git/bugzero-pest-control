import { GTM_ID } from "../config/site.js";

/* Google Tag Manager, which loads Google Analytics. It is started from here and not from index.html, because the
   security rules in render.yaml do not allow scripts written inside a page. */
export function startAnalytics() {
  if (!GTM_ID || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return; // our own testing is not a visit
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  /* the privacy policy says: for counting visits only, never for advertising */
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  gtag("js", new Date());
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
}
