const env = import.meta.env || {};
const phone = String(env.VITE_CONTACT_PHONE || "").trim();
const instagram = String(env.VITE_INSTAGRAM_HANDLE || "").trim().replace(/^@/, "");

export const contact = {
  email: env.VITE_CONTACT_EMAIL || "hello@solvex.example",
  phone,
  phoneLabel: phone,
  phoneUrl: phone ? `tel:${phone.replace(/[^+\d]/g, "")}` : "",
  instagram,
  instagramUrl: instagram ? `https://www.instagram.com/${encodeURIComponent(instagram)}/` : "",
};
