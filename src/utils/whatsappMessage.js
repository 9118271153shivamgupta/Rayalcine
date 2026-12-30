import { companyContact } from "../data/navLinks";

const cleanDigits = (val) => String(val || "").replace(/\D/g, "");

export const getPrimaryPhone = () =>
  cleanDigits(companyContact.phonePrimary) || "9911233912";

export const buildWhatsAppUrl = ({
  name = "",
  phone = "",
  state = "",
  country = "",
  city = "",
  requirement = "",
  productCode = "",
  productName = "",
  quantity = "",
  message = "",
  website = window.location.origin,
} = {}) => {
  const primary = companyContact.phonePrimary || "9911233912";
  const secondary = companyContact.phoneSecondary;
  const phonesLine = secondary ? `${primary} / ${secondary}` : primary;

  const lines = [
    `Thanks for contacting ROYAL CINE CHAIRS`,
    `Pls call ${phonesLine}${website ? ` or logon to ${website}` : ""}`,
  ];

  const details = [];
  if (name) details.push(`Name: ${name}`);
  if (phone) details.push(`Mobile: ${phone}`);
  if (city) details.push(`City/Hall: ${city}`);
  if (state) details.push(`State: ${state}`);
  if (country) details.push(`Country: ${country}`);
  if (requirement) details.push(`Requirement: ${requirement}`);
  if (productCode || productName) {
    details.push(`Model: ${[productCode, productName].filter(Boolean).join(" - ")}`);
  }
  if (quantity) details.push(`Approx Seats: ${quantity}`);
  if (message) details.push(`Note: ${message}`);

  if (details.length > 0) {
    lines.push("", ...details);
  }

  return `https://wa.me/91${getPrimaryPhone()}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
};