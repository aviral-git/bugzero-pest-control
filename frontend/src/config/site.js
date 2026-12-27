/* ------------------------------------------------------------------
   BUGZERO SETTINGS. Fill these in, rebuild, and every page updates.
   Leave a line empty and the site says it is still to be added.
   whatsapp: the 10-digit number of the WhatsApp Business account, without +91
------------------------------------------------------------------- */
export const SITE = {
  phone: "",
  whatsapp: "9185275365",
  email: "info@pestcontrolgoa.in", // general questions and new customers
  emailSales: "sales@pestcontrolgoa.in", // business and commercial enquiries
  emailBilling: "billing@pestcontrolgoa.in", // bills, payments and refunds
  emailHr: "hr@pestcontrolgoa.in", // jobs
  address: "",
  legalName: "",
  gst: "",
  grievanceName: "Abhishek Rane",
};

/* The web address of the Google script that receives the forms, see README. It is made to be public.
   While it is empty the forms cannot send, and ask the visitor to press Email instead. */
export const FORM_URL = "https://script.google.com/macros/s/AKfycbxf4Jy4giGLiAHbC10I1q1UZhLwAO13OPZ9K-K0IBKO-i9Ig_aMMPxxhMxumcZBxr0I/exec";

/* Google Tag Manager, for Google Analytics. Leave it empty to switch it off. */
export const GTM_ID = "GTM-K9QNNJLQ";

export const ORIGIN = "https://pestcontrolgoa.in";

/* opens our chat with the message typed in; the visitor only has to press send */
export const whatsappChat = (text) => `https://wa.me/91${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
