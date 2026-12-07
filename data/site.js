// One place for facts that search and answer engines read.
export const site = {
  name: "Lawniche",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lawniche.vercel.app",
  locale: "en_IN",
  city: "Guwahati",
  region: "Assam",
  // Northeastern states (the territory of the NCLT Guwahati Bench).
  states: ["Assam", "Arunachal Pradesh", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Sikkim", "Tripura"],
  lang: "en-IN",
  updated: "2026-12-01",
  tagline: "Insolvency and Bankruptcy | Legal and Secretarial | Auditing and Taxation",
  description:
    "Lawniche is a Guwahati consultancy for insolvency (IBC), advocacy, chartered accountancy and company secretarial services across Northeast India.",
  // Set to true only after data/services.js `contact` holds real details.
  // Until then, placeholder contacts are kept out of structured data.
  contactReady: false,
};

export const knowsAbout = [
  "Insolvency and Bankruptcy Code, 2016",
  "Stressed assets",
  "Special situations",
  "Turnaround management",
  "Transaction advisory",
  "Company law and secretarial compliance",
  "LLP compliance",
  "Auditing",
  "Taxation",
  "Legal services",
];
