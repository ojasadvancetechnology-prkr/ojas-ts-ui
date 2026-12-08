// Single source of truth for company contact details.
// The Contact page, footer and enquiry form all read from these values together.
// Any future empty value renders as a clearly-labelled placeholder, never as a link.
import indiaFlag from "@/assets/flags/india-flag.png";
import singaporeFlag from "@/assets/flags/singapore-flag.png";

export const CONTACT = {
  addresses: [
    {
      id: "singapore",
      flagImage: singaporeFlag,
      flagAlt: "Singapore flag",
      label: "Singapore Address",
      value: "10 Ubi Crescent, #07-52, Ubi Tech Park Lobby C, Singapore 408564",
      mapUrl: "",
    },
    {
      id: "india",
      flagImage: indiaFlag,
      flagAlt: "India flag",
      label: "India Address",
      value: "OJAS, Papanaidupeta (Post), Kurrakalva Village, TCL Road, Tirupati, Andhra Pradesh 517526",
      mapUrl: "https://maps.app.goo.gl/bB4y4tbmMhKcXMns5",
    },
  ],
  email: "Sales@ojas-ts.com",
  enquiryEmail: "Sales@ojas-ts.com",
  mapEmbedUrl: "",
  mapUrl: "https://maps.app.goo.gl/bB4y4tbmMhKcXMns5",
  social: {
    linkedin: "https://www.linkedin.com/company/ojas-nexora-software-india-private-limited/home/?viewAsMember=true",
    x: "https://x.com/ojasphysicalai",
    instagram: "https://www.instagram.com/ojas.physicalai?utm_source=qr&gwpx=MWRjZ3U1aGoxMmJ0Zg==",
    youtube: "https://www.youtube.com/channel/UCLpGbZQG3rXbfeAvGLBKFRQ",
    github: "",
    facebook: "https://www.facebook.com/share/1FiccVMe97/",
  },
};

export const PLACEHOLDERS = {
  address: "[Company address – to be provided]",
  email: "[Official email – to be provided]",
  enquiryEmail: "[Business enquiry email – to be provided]",
};

export const enquiryEmail = () => CONTACT.enquiryEmail || CONTACT.email;
export const hasSocial = () => Object.values(CONTACT.social).some(Boolean);
