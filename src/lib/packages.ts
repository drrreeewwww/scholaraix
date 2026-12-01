export const packages = [
  {
    id: "sparx-maths",
    name: "Sparx Maths",
    price: 5,
    platforms: ["Sparx Maths"],
    kind: "Individual",
  },
  {
    id: "sparx-science",
    name: "Sparx Science",
    price: 5,
    platforms: ["Sparx Science"],
    kind: "Individual",
  },
  { id: "seneca", name: "Seneca", price: 5, platforms: ["Seneca"], kind: "Individual" },
  {
    id: "double-sparx",
    name: "Double Sparx",
    price: 8,
    platforms: ["Sparx Maths", "Sparx Science"],
    kind: "Bundle",
  },
  {
    id: "full-lifetime",
    name: "Full Lifetime",
    price: 12,
    platforms: ["Sparx Maths", "Sparx Science", "Seneca"],
    kind: "Complete package",
  },
] as const;
export const purchaseTerms = { access: "Lifetime", payment: "One-time", recurring: false } as const;
export function getPackage(id: string) {
  return packages.find((item) => item.id === id);
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Scholar X` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Scholar X` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
