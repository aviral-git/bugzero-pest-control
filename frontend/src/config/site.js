/* ------------------------------------------------------------------
   BUGZERO SETTINGS. Fill these in, rebuild, and every page updates.
   Leave a line empty and the site says it is still to be added.
   whatsapp: country code and number, digits only, like "919800000000"
------------------------------------------------------------------- */
export const SITE = {
  ai: false, // true only after the server has BUGZERO_AI_KEY, see README
  phone: "",
  whatsapp: "",
  email: "info@pestcontrolgoa.in", // general questions and new customers
  emailSales: "sales@pestcontrolgoa.in", // business and commercial enquiries
  emailBilling: "billing@pestcontrolgoa.in", // bills, payments and refunds
  emailHr: "hr@pestcontrolgoa.in", // jobs
  address: "",
  legalName: "",
  gst: "",
  licence: "DOA-GOA/I.ACT-68/PCO/FORM III/25-26/00210",
  grievanceName: "Abhishek Rane",
};

export const ORIGIN = "https://pestcontrolgoa.in";

export const whatsappLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
