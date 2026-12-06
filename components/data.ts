// ===== EDIT CONTACT DETAILS HERE =====
export const CONTACT = {
  phone: "[Phone Number]",       // shown on the site, e.g. "+91 98765 43210"
  phoneHref: "tel:+910000000000",
  email: "[Email Address]",
  whatsapp: "910000000000",      // country code + number, no + or spaces
};

// All images live in /public/images. Missing photos fall back to a styled placeholder.
export const SERVICES = [
  { title: "Aluminium Roofing Sheet Installation", text: "Lightweight, corrosion-resistant aluminium roofing installed to a precise, weather-tight finish.", img: "images/service-1.jpg" },
  { title: "Industrial & Metal Roofing", text: "Durable metal roofing for factories, plants and warehouses built for heavy-duty performance.", img: "images/service-2.jpg" },
  { title: "Standing Seam Roofing Systems", text: "Concealed-fix standing seam roofs for long spans, clean lines and superior leak resistance.", img: "images/service-3.jpg" },
  { title: "Airport Roofing Projects", text: "Large-span terminal and airside roofing executed to the exacting standards of aviation.", img: "images/service-4.jpg" },
  { title: "Roofing Rectification & Maintenance", text: "Leak rectification, sheet replacement and planned maintenance that extend roof life.", img: "images/service-5.jpg" },
];

export const SECTORS = [
  { code: "S—01", title: "Airports", text: "Terminals, hangars & aviation facilities — large spans, zero tolerance for leaks.", img: "images/sector-airport.jpg" },
  { code: "S—02", title: "Industrial", text: "Factories, plants & warehousing — durable metal roofing built for operations.", img: "images/sector-industrial.jpg" },
  { code: "S—03", title: "Infrastructure", text: "Large-scale public & commercial projects delivered across India.", img: "images/sector-infra.jpg" },
];

export const STEPS = [
  { title: "Site Assessment", text: "Review of drawings, site conditions and project requirements." },
  { title: "Planning", text: "Material, manpower and safety planning aligned to your schedule." },
  { title: "Installation", text: "Precise execution by our skilled installation team." },
  { title: "Quality Check & Handover", text: "Inspection and on-time handover of a weather-tight roof." },
];

// Edit names & locations once photos are added.
export const PROJECTS = [1, 2, 3, 4, 5, 6].map(n => ({ img: `images/project-${n}.jpg`, name: "Project Name", place: "City, State" }));

export const WHY = [
  { title: "Quality Workmanship", text: "Clean detailing and weather-tight finishes on every sheet." },
  { title: "Skilled Installation Team", text: "Experienced crews trained for large-span, at-height work." },
  { title: "Safety-Focused Execution", text: "Safety planning and protective practice built into every job." },
  { title: "Timely Project Completion", text: "Execution planned around your milestones and handover dates." },
  { title: "Pan-India Project Capabilities", text: "Teams that mobilise to project sites across the country." },
];

export const EASE = [0.22, 1, 0.36, 1] as const;
