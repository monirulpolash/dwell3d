/**
 * ============================================================================
 * dwell3d — SINGLE-FILE SITE CONFIGURATION
 * ============================================================================
 *
 * Edit this file to customize all copy, branding, navigation, portfolio
 * developments, amenities, metrics, and contact details across the site.
 * Every UI component reads directly from `siteConfig`.
 */

export interface NavLink {
  label: string;
  href: string;
}

export type ProjectStatus = "Now Selling" | "Under Construction" | "Private Release" | "Completed";

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  location: string;
  typology: string;
  status: ProjectStatus;
  priceFrom: string;
  beds: string;
  area: string;
  completion: string;
  architect: string;
  /** CSS colour or subtle architectural tonal gradient — no external image URLs. */
  imagePlaceholder: string;
  /** Accent line colour paired with the placeholder plate. */
  plateAccent: string;
  summary: string;
  highlights: string[];
}

export interface AmenityItem {
  number: string;
  category: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
    location: string;
  };
  nav: {
    links: NavLink[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subcopy: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    scrollCue: string;
    modelCaption: string;
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ProjectItem[];
  };
  amenitiesSection: {
    eyebrow: string;
    title: string;
    intro: string;
    items: AmenityItem[];
  };
  statsSection: {
    eyebrow: string;
    items: StatItem[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    intro: string;
    email: string;
    phone: string;
    address: string;
    hours: string;
    formTitle: string;
    submitLabel: string;
    successTitle: string;
    successMessage: string;
  };
  footer: {
    summary: string;
    copyrightOwner: string;
    note: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Varela Developments",
    wordmark: "VARELA",
    tagline: "Architectural residences shaped by light, stone, and quiet proportion.",
    location: "Dubai & Lisbon",
  },
  nav: {
    links: [
      { label: "Developments", href: "#developments" },
      { label: "Amenities", href: "#amenities" },
      { label: "Practice", href: "#practice" },
      { label: "Enquire", href: "#contact" },
    ],
    ctaLabel: "Private Viewing",
    ctaHref: "#contact",
  },
  hero: {
    eyebrow: "Architectural Residences · 2026 Collection",
    headline: "Measured space for unhurried living.",
    subcopy:
      "Varela designs low-density villas and courtyard residences across Dubai and the Atlantic coast—combining honed limestone, deep shade overhangs, and serene water courts.",
    primaryCta: {
      label: "Explore Developments",
      href: "#developments",
    },
    secondaryCta: {
      label: "Request Dossier",
      href: "#contact",
    },
    scrollCue: "Scroll to orbit residence",
    modelCaption: "Massing Study 04 — Cantilevered Courtyard Villa",
  },
  projectsSection: {
    eyebrow: "Selected Portfolio",
    title: "Six developments in progress and completion.",
    intro:
      "Each address is conceived as a singular architectural study—limited in unit count, oriented for passive cooling, and finished in natural stone and brushed bronze.",
    items: [
      {
        id: "al-wasl-pavilion",
        code: "VR—01",
        name: "Al Wasl Pavilion Residences",
        location: "Jumeirah 1, Dubai",
        typology: "Courtyard Villas",
        status: "Now Selling",
        priceFrom: "AED 18.5M",
        beds: "5–6 Bedrooms",
        area: "8,900 sq ft",
        completion: "Q4 2026",
        architect: "Atelier Nouri + Varela Studio",
        imagePlaceholder: "linear-gradient(155deg, #ebe5d9 0%, #d4cab7 100%)",
        plateAccent: "#5e5339",
        summary:
          "Twelve walled courtyard villas arranged around mature olive groves and shaded lap pools, minutes from the Jumeirah coastline.",
        highlights: [
          "Double-height travertine reception opening onto a private lap pool",
          "Deep 2.4m cantilevered eaves for natural solar shading",
          "Subterranean gallery garage for four vehicles with staff quarters",
        ],
      },
      {
        id: "creek-monolith",
        code: "VR—02",
        name: "Khor Terraces",
        location: "Dubai Creek Harbour",
        typology: "Waterfront Sky Villas",
        status: "Under Construction",
        priceFrom: "AED 11.2M",
        beds: "3–4 Bedrooms",
        area: "4,650 sq ft",
        completion: "Q2 2027",
        architect: "Varela Studio",
        imagePlaceholder: "linear-gradient(160deg, #dfe2de 0%, #bcc2ba 100%)",
        plateAccent: "#454c43",
        summary:
          "Twenty-eight full-floor and duplex residences stepped back along the water promenade with bronze brise-soleil screens.",
        highlights: [
          "Private lift lobby and wraparound planted loggia on every level",
          "Acoustic triple glazing framed in anodized dark bronze",
          "Direct berth access along the private residents' quay",
        ],
      },
      {
        id: "saadiyat-dunes",
        code: "VR—03",
        name: "Saadiyat Horizon Villas",
        location: "Saadiyat Island, Abu Dhabi",
        typology: "Coastal Estates",
        status: "Private Release",
        priceFrom: "AED 26.0M",
        beds: "6 Bedrooms",
        area: "11,400 sq ft",
        completion: "Q1 2028",
        architect: "Studio Maris & Partners",
        imagePlaceholder: "linear-gradient(150deg, #eee4d3 0%, #cdb898 100%)",
        plateAccent: "#6b573b",
        summary:
          "Nine beachfront compounds elevated above preserved coastal dunes, crafted in rammed earth plaster and honed Omani marble.",
        highlights: [
          "Unobstructed Gulf horizon from elevated infinity-edge plinth",
          "Detached guest pavilion connected by a shaded colonnade",
          "Dedicated wellness suite with cold plunge and cedar sauna",
        ],
      },
      {
        id: "difc-house",
        code: "VR—04",
        name: "Gatehouse Atelier",
        location: "DIFC, Dubai",
        typology: "Lateral Apartments",
        status: "Completed",
        priceFrom: "AED 8.4M",
        beds: "2–3 Bedrooms",
        area: "3,100 sq ft",
        completion: "Ready for Handover",
        architect: "Varela Studio",
        imagePlaceholder: "linear-gradient(155deg, #dfdcd7 0%, #bab3a8 100%)",
        plateAccent: "#4e4940",
        summary:
          "An intimate twelve-storey limestone tower offering quiet lateral residences and a private library club overlooking the financial district.",
        highlights: [
          "3.6m clear ceiling heights with recessed linear lighting",
          "Bespoke smoked oak millwork and monolithic stone islands",
          "24-hour concierge, resident reading room, and private dining vault",
        ],
      },
      {
        id: "tilal-ridge",
        code: "VR—05",
        name: "Hatta Ridge Retreat",
        location: "Al Hajar Foothills, UAE",
        typology: "Mountain Sanctuaries",
        status: "Now Selling",
        priceFrom: "AED 14.8M",
        beds: "4 Bedrooms",
        area: "6,800 sq ft",
        completion: "Q3 2027",
        architect: "Dar Al-Hajar Collective",
        imagePlaceholder: "linear-gradient(155deg, #e2dcd1 0%, #b7ab99 100%)",
        plateAccent: "#594f3d",
        summary:
          "Sixteen basalt-and-lime residences anchored into terraced mountain contours with panoramic desert twilight vistas.",
        highlights: [
          "Thermal mass stone walls engineered for highland temperature shifts",
          "Sunken fire court and stargazing roof terrace",
          "Off-grid solar array paired with smart climate storage",
        ],
      },
      {
        id: "comporta-pines",
        code: "VR—06",
        name: "Comporta Pine House",
        location: "Comporta, Portugal",
        typology: "Atlantic Villas",
        status: "Private Release",
        priceFrom: "EUR 4.9M",
        beds: "4–5 Bedrooms",
        area: "5,400 sq ft",
        completion: "Q2 2027",
        architect: "Atelier Tejo",
        imagePlaceholder: "linear-gradient(160deg, #e3e5dc 0%, #c1c6b4 100%)",
        plateAccent: "#4b5240",
        summary:
          "Low-slung timber and whitewashed masonry pavilions nestled beneath umbrella pines, ten minutes from Atlantic dunes.",
        highlights: [
          "Cross-ventilated living pavilion opening to wildflower meadows",
          "22-metre mineral swimming lane edged in local limestone",
          "Bespoke Portuguese ceramic tilework and linen-lined closets",
        ],
      },
    ],
  },
  amenitiesSection: {
    eyebrow: "Shared Ethos & Amenities",
    title: "Quietly orchestrated services, never overstated.",
    intro:
      "Every Varela address pairs residential privacy with hotel-calibre stewardship—from thermal wellness suites to long-term architectural maintenance.",
    items: [
      {
        number: "01",
        category: "Wellness & Water",
        title: "Mineral Lap Pools & Bathhouses",
        description:
          "Ozone-filtered 25-metre pools, travertine steam rooms, and quiet cold-plunge chambers reserved strictly for residents and guests.",
      },
      {
        number: "02",
        category: "Stewardship",
        title: "24/7 Estate Concierge",
        description:
          "Discreet arrival courts, private chauffeur staging, fine-art climate storage, and year-round residence care when travelling.",
      },
      {
        number: "03",
        category: "Culture & Work",
        title: "Private Library & Tasting Room",
        description:
          "Sound-isolated study alcoves, curated architectural monographs, and an intimate dining salon available for private reservations.",
      },
      {
        number: "04",
        category: "Landscape",
        title: "Drought-Adapted Courtyard Gardens",
        description:
          "Native ghaf, olive, and desert botanicals designed with microclimate shading and greywater irrigation loops.",
      },
      {
        number: "05",
        category: "Craft",
        title: "Natural Material Provenance",
        description:
          "Hand-honed limestone, FSC-certified European oak, and patinated architectural bronze selected to age gracefully over decades.",
      },
      {
        number: "06",
        category: "Mobility",
        title: "Subterranean Arrival & EV Valet",
        description:
          "Gallery-lit underground parking with dedicated high-output EV charging bays and direct private lift access.",
      },
    ],
  },
  statsSection: {
    eyebrow: "Practice in Figures",
    items: [
      {
        value: "14",
        label: "Completed & Active Estates",
        detail: "Across Dubai, Abu Dhabi, and Southern Europe",
      },
      {
        value: "1.9M",
        label: "Square Feet Delivered",
        detail: "Low-density residential architecture since 2016",
      },
      {
        value: "98%",
        label: "On-Schedule Handover",
        detail: "Integrated design-build delivery team",
      },
      {
        value: "12–28",
        label: "Residences Per Address",
        detail: "Intentionally capped for lasting privacy",
      },
    ],
  },
  contactSection: {
    eyebrow: "Private Enquiries",
    title: "Arrange a private viewing or request floor plans.",
    intro:
      "Speak directly with our advisory desk in Dubai or Lisbon. Private architectural walkthroughs and material sample reviews are held by appointment.",
    email: "advisory@vareladevelopments.example",
    phone: "+971 4 550 0194",
    address: "Building 7, Alserkal & DIFC Gallery, Dubai, UAE",
    hours: "Sunday – Friday · 09:00 to 19:00 GST",
    formTitle: "Request a Residence Dossier",
    submitLabel: "Submit Enquiry",
    successTitle: "Enquiry received",
    successMessage:
      "Thank you. A senior advisor from Varela Developments will respond within one business day with the requested floor plans and viewing availability.",
  },
  footer: {
    summary:
      "Varela Developments crafts low-density residential architecture defined by natural stone, controlled daylight, and enduring proportion.",
    copyrightOwner: "Varela Developments",
    note: "Built with dwell3d — Open Source Real Estate 3D Template (MIT).",
  },
};
