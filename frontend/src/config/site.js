/* ------------------------------------------------------------------
   BUGZERO SETTINGS. Fill these in, rebuild, and every page updates.
   Leave a line empty and the site says it is still to be added.
   phone, whatsapp: 10-digit numbers, without +91. The home page (telephone) and the chat (knowledge.js) also
   have the phone number, so change it there too.
------------------------------------------------------------------- */
export const SITE = {
  phone: "9185275365",
  whatsapp: "9185275365",
  email: "info@pestcontrolgoa.in", // general questions and new customers
  emailSales: "sales@pestcontrolgoa.in", // business and commercial enquiries
  emailBilling: "billing@pestcontrolgoa.in", // bills, payments and refunds
  emailHr: "hr@pestcontrolgoa.in", // jobs
  address: "No. 932, Arrarim, Salmona, Saligao, Bardez, Goa - 403511",
  legalName: "",
  gst: "",
  grievanceName: "Abhishek Rane",
  grievancePhone: "", // 10 digits, for complaints and privacy; not the business number
};

/* The web address of the Google script that receives the forms, see README. It is made to be public.
   While it is empty the forms cannot send, and ask the visitor to press Email instead. */
export const FORM_URL = "https://script.google.com/macros/s/AKfycbxf4Jy4giGLiAHbC10I1q1UZhLwAO13OPZ9K-K0IBKO-i9Ig_aMMPxxhMxumcZBxr0I/exec";

/* Google Tag Manager, for Google Analytics. Leave it empty to switch it off. */
export const GTM_ID = "GTM-K9QNNJLQ";

export const ORIGIN = "https://pestcontrolgoa.in";

/* opens our chat with the message typed in; the visitor only has to press send */
export const whatsappChat = (text) => `https://wa.me/91${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
