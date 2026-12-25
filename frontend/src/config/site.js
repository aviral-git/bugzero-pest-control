/* ------------------------------------------------------------------
   BUGZERO SETTINGS. Fill these in, rebuild, and every page updates.
   Leave a line empty and the site says it is still to be added.
   whatsapp: country code and number, digits only, like "919800000000"
------------------------------------------------------------------- */
export const SITE = {
  phone: "",
  whatsapp: "",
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

export const ORIGIN = "https://pestcontrolgoa.in";

export const whatsappLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
