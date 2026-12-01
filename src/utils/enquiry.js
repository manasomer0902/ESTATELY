export const ESTATELY_WHATSAPP = "7007527711";
export const ESTATELY_EMAIL = "manasomer09@gmail.com";

export function createWhatsAppUrl(message) {
  return `https://wa.me/${ESTATELY_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function createPropertyEnquiryMessage({
  name,
  email,
  phone,
  enquiryType,
  property,
  message,
}) {
  return [
    "Hello ESTATELY, I would like to make an enquiry.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Enquiry Type: ${enquiryType}`,
    `Property: ${property || "General enquiry"}`,
    "",
    "Message:",
    message,
  ].join("\n");
}
