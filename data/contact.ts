// Coordonnées affichées sur le site : le seul endroit à modifier.
// Un champ vide ("") n'est affiché nulle part.
type ContactDetails = {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  cv: string;
};

export const contact: ContactDetails = {
  email: "nasss.chml@gmail.com",
  phone: "", // laisser vide pour garder le numéro uniquement dans le CV
  location: "Troyes et alentours, Genève",
  linkedin: "https://linkedin.com/in/nassia-chemlal",
  cv: "/documents/CV_Nassia_Chemlal.pdf", // fichier dans public/documents
};

export const emailHref = contact.email ? `mailto:${contact.email}` : "";
export const phoneHref = contact.phone ? `tel:${contact.phone.replace(/[^+\d]/g, "")}` : "";
