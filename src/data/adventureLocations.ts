import { KERALA_IV_GALLERY, type GalleryPhoto } from "@/data/portfolio";
import { SOUTH_INDIA_GPS_PINS } from "@/data/southIndiaGeo";

export type AdventureLocationId =
  | "chennai"
  | "hosur"
  | "rgcb"
  | "jntbgri"
  | "cmfri";

export interface AdventureSubExperience {
  title: string;
  organization: string;
  category: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  skills: string[];
  gallery?: GalleryPhoto[];
  galleryTitle?: string;
  featuredImage?: string;
  featuredImageCaption?: string;
  logo?: string;
}

export interface AdventureLocation {
  id: AdventureLocationId;
  order: number;
  name: string;
  shortPill: string;
  stateLabel: string;
  landmarkTitle: string;
  category: string;
  period: string;
  organizationHeadline: string;
  shortTeaser: string;
  previewImage: string;
  accent: string;
  accentSoft: string;
  worldPos: [number, number, number];
  markerWorldPos: [number, number, number];
  scrollFocus: number;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  skills: string[];
  experience: AdventureSubExperience;
}

const P = SOUTH_INDIA_GPS_PINS;

export const ADVENTURE_LOCATIONS: AdventureLocation[] = [
  {
    id: "chennai",
    order: 1,
    name: "Chennai",
    shortPill: "Chennai · STP",
    stateLabel: "Tamil Nadu",
    landmarkTitle: "Nagalkeni Sewage Treatment Plant",
    category: "Industrial Visit · Environmental Biotech",
    period: "Academic Industrial Visit",
    organizationHeadline: "Nagalkeni Sewage Treatment Plant (STP), Chennai",
    shortTeaser:
      "Municipal biological wastewater treatment, aerobic bioremediation basins, and effluent quality telemetry.",
    previewImage: "/images/expedition/chennai-culture.jpg",
    accent: "#0D9488",
    accentSoft: "#CCFBF1",
    worldPos: [P.chennai.wx, 0.36, P.chennai.wz],
    markerWorldPos: [P.chennai.wx, 0.38, P.chennai.wz],
    scrollFocus: 0.22,
    cameraPos: [4.2, 3.1, 2.3],
    cameraTarget: [P.chennai.wx, 0.35, P.chennai.wz],
    skills: [
      "Environmental Bioremediation",
      "Biological Wastewater Treatment",
      "Aeration & Clarifier Operations",
      "BOD / COD Telemetry",
    ],
    experience: {
      title: "Environmental Bioremediation & Wastewater Treatment Visit",
      organization: "Nagalkeni Sewage Treatment Plant (STP), Chennai",
      category: "Industrial Visit",
      period: "Academic Field Exposure",
      role: "Biotechnology Undergraduate Visitor",
      summary:
        "Structured technical industrial visit to Nagalkeni STP in Chennai examining municipal-scale biological wastewater treatment, microbial degradation stages, aeration basins, secondary clarification, and treated effluent monitoring.",
      highlights: [
        "Observed primary screening, grit removal, and biological aerobic digestion stages in active municipal operation",
        "Studied microbial consortium roles in reducing BOD/COD loads during secondary wastewater treatment",
        "Reviewed effluent telemetry parameters, treated water reuse standards, and biosolids stabilization workflows",
      ],
      skills: [
        "Environmental Bioremediation",
        "Aerobic Digestion",
        "BOD / COD Monitoring",
        "Municipal STP Operations",
      ],
      featuredImage: "/images/expedition/chennai-culture.jpg",
      featuredImageCaption:
        "Chennai Industrial Visit — Nagalkeni Sewage Treatment Plant (STP)",
    },
  },
  {
    id: "hosur",
    order: 2,
    name: "Hosur",
    shortPill: "Hosur · MASS Bio",
    stateLabel: "TN – Bengaluru Border",
    landmarkTitle: "MASS Biotech Bioreactor Facility",
    category: "Industrial Visit · Bioprocessing",
    period: "Academic Industrial Visit",
    organizationHeadline: "MASS Biotech, Hosur",
    shortTeaser:
      "Industrial-scale bioprocessing, fermentation vessels, and downstream scale-up manufacturing at MASS Biotech.",
    previewImage: "/images/expedition/hosur-culture.jpg",
    accent: "#E11D48",
    accentSoft: "#FFE4E6",
    worldPos: [P.hosur.wx, 0.38, P.hosur.wz],
    markerWorldPos: [P.hosur.wx, 0.4, P.hosur.wz],
    scrollFocus: 0.41,
    cameraPos: [0.8, 3.2, 2.9],
    cameraTarget: [P.hosur.wx, 0.35, P.hosur.wz],
    skills: [
      "Industrial Bioprocessing",
      "Bioreactor Operations",
      "Scale-Up Manufacturing",
      "Downstream Processing",
    ],
    experience: {
      title: "Industrial Bioprocessing & Scale-Up Manufacturing Visit",
      organization: "MASS Biotech, Hosur (TN – Bengaluru Border)",
      category: "Industrial Visit",
      period: "Academic Industrial Exposure",
      role: "Biotechnology Engineering Student Visitor",
      summary:
        "Structured industrial visit to MASS Biotech in Hosur along the TN–Bengaluru industrial corridor examining commercial-scale upstream fermentation, bioreactor control loops, sterile transfer lines, and downstream product recovery.",
      logo: "/images/expedition/mass-biotech-logo.png",
      highlights: [
        "Observed transition of bench-scale microbial bioprocesses to commercial production bioreactors",
        "Reviewed industrial sterile process piping, batch monitoring parameters, and scale-up quality controls",
        "Connected classroom Bioprocess Engineering and Downstream Processing principles with real plant workflows",
      ],
      skills: [
        "Bioreactor Scale-Up",
        "Upstream Fermentation",
        "Downstream Processing",
        "Industrial QA/QC",
      ],
      featuredImage: "/images/expedition/hosur-culture.jpg",
      featuredImageCaption:
        "MASS Biotech Industrial Bioprocessing Visit — Hosur Corridor",
    },
  },
  {
    id: "rgcb",
    order: 3,
    name: "BRIC-RGCB",
    shortPill: "TVM · BRIC-RGCB",
    stateLabel: "Thiruvananthapuram, Kerala",
    landmarkTitle: "Rajiv Gandhi Centre for Biotechnology",
    category: "Kerala IV · Day 1 · Cancer Biology",
    period: "Aug 2026 · Kerala IV",
    organizationHeadline: "BRIC-RGCB, Thiruvananthapuram",
    shortTeaser:
      "Day 1 Kerala IV — Advanced cancer biology research, translational screening, and the 21-type HPV Multiplex Assay SOP.",
    previewImage: "/images/kerala-iv/01-rgcb-entrance.jpg",
    accent: "#DB2777",
    accentSoft: "#FCE7F3",
    worldPos: [P.trivandrum.wx - 0.14, 0.36, P.trivandrum.wz - 0.04],
    markerWorldPos: [P.trivandrum.wx - 0.22, 0.38, P.trivandrum.wz - 0.06],
    scrollFocus: 0.605,
    cameraPos: [-3.9, 2.75, 6.1],
    cameraTarget: [P.trivandrum.wx - 0.16, 0.36, P.trivandrum.wz - 0.05],
    skills: [
      "Cancer Biology Research",
      "21-HPV Multiplex Assay SOP",
      "Molecular Screening",
      "Translational Biotech",
    ],
    experience: {
      title: "Day 1 — Cancer Biology Research & 21-HPV Multiplex Assay SOP",
      organization:
        "Rajiv Gandhi Centre for Biotechnology (BRIC-RGCB), Thiruvananthapuram",
      category: "Kerala Industrial Visit · Day 1",
      period: "Aug 2026",
      role: "Biotechnology Undergraduate Visitor",
      summary:
        "Our first day of the Kerala Industrial Visit took us to the Rajiv Gandhi Centre for Biotechnology (BRIC-RGCB), Thiruvananthapuram, providing insightful exposure to advanced cancer biology research, screening workflows, and the Standard Operating Procedure (SOP) for a Multiplex Assay detecting ~21 HPV types in a single assay.",
      highlights: [
        "Saw how biotechnology concepts translate directly into real-world cancer diagnosis and therapeutic research",
        "Walked through advanced laboratory workflows for in-depth cancer biology and molecular screening",
        "Detailed technical study of the SOP for a Multiplex Assay designed to detect ~21 HPV types in a single run",
      ],
      skills: [
        "Cancer Biology",
        "21-HPV Multiplex Assay SOP",
        "Molecular Diagnostics",
        "Translational Research",
      ],
      gallery: [
        KERALA_IV_GALLERY[0],
        KERALA_IV_GALLERY[1],
        KERALA_IV_GALLERY[2],
        KERALA_IV_GALLERY[7],
      ],
      galleryTitle: "BRIC-RGCB Cancer Biology Visit (4 Photos)",
    },
  },
  {
    id: "jntbgri",
    order: 4,
    name: "JNTBGRI",
    shortPill: "TVM · JNTBGRI",
    stateLabel: "Palode, Thiruvananthapuram",
    landmarkTitle: "JNTBGRI Botanical & Tissue Culture Labs",
    category: "Kerala IV · Plant Biotech & KSST",
    period: "21 Aug 2026 · Kerala IV",
    organizationHeadline: "JNTBGRI & KSST Planetarium, Thiruvananthapuram",
    shortTeaser:
      "Phytochemistry, Plant Molecular Biology, Plant Tissue Culture, Herbarium, Orchidarium, and KSST Museum & Priyadarshini Planetarium.",
    previewImage: "/images/kerala-iv/05-plant-culture-jars.jpg",
    accent: "#059669",
    accentSoft: "#D1FAE5",
    worldPos: [P.trivandrum.wx + 0.16, 0.38, P.trivandrum.wz - 0.36],
    markerWorldPos: [P.trivandrum.wx + 0.22, 0.4, P.trivandrum.wz - 0.42],
    scrollFocus: 0.775,
    cameraPos: [-2.7, 2.75, 5.5],
    cameraTarget: [P.trivandrum.wx + 0.18, 0.38, P.trivandrum.wz - 0.38],
    skills: [
      "Phytochemistry Lab",
      "Plant Molecular Biology",
      "Plant Tissue Culture",
      "Herbarium & Biodiversity",
    ],
    experience: {
      title: "Plant Biotechnology, Herbarium & KSST Science Exploration",
      organization:
        "Jawaharlal Nehru Tropical Botanic Garden & Research Institute (JNTBGRI) · KSST Planetarium",
      category: "Kerala Industrial Visit · Plant Biotech",
      period: "21 Aug 2026",
      role: "Biotechnology Field Visitor",
      summary:
        "Enriching scientific visit at JNTBGRI, Thiruvananthapuram combining hands-on laboratory exposure across Phytochemistry, Plant Molecular Biology, Plant Tissue Culture, Herbarium, and the Tropical Orchidarium, alongside the KSST Museum & Priyadarshini Planetarium.",
      highlights: [
        "Explored Phytochemistry Lab, Plant Molecular Biology Lab, and sterile in-vitro Plant Tissue Culture workflows",
        "Studied curated Herbarium archives, tropical Orchidarium conservation, and Western Ghats biodiversity",
        "Visited KSST Museum & Priyadarshini Planetarium exploring physics, mechanics, astronomy, and computing exhibits",
      ],
      skills: [
        "Phytochemistry",
        "Plant Tissue Culture",
        "Plant Molecular Biology",
        "Herbarium & Conservation",
        "KSST Planetarium",
      ],
      gallery: [
        KERALA_IV_GALLERY[4],
        KERALA_IV_GALLERY[14],
        KERALA_IV_GALLERY[12],
        KERALA_IV_GALLERY[3],
        KERALA_IV_GALLERY[5],
        KERALA_IV_GALLERY[6],
        KERALA_IV_GALLERY[11],
        KERALA_IV_GALLERY[13],
      ],
      galleryTitle: "JNTBGRI & KSST Planetarium (8 Photos)",
    },
  },
  {
    id: "cmfri",
    order: 5,
    name: "ICAR-CMFRI",
    shortPill: "TVM · CMFRI",
    stateLabel: "Vizhinjam, Thiruvananthapuram",
    landmarkTitle: "ICAR-CMFRI Marine Aquarium & Hatchery",
    category: "Kerala IV · Marine Biotechnology",
    period: "Aug 2026 · Kerala IV",
    organizationHeadline: "ICAR-CMFRI Vizhinjam Regional Centre, Kerala",
    shortTeaser:
      "Marine fisheries research aquarium, coastal mariculture systems, and hatchery biology along the Vizhinjam Malabar Coast.",
    previewImage: "/images/kerala-iv/10-cmfri-vizhinjam-group.jpg",
    accent: "#0284C7",
    accentSoft: "#E0F2FE",
    worldPos: [P.trivandrum.wx + 0.08, 0.36, P.trivandrum.wz + 0.32],
    markerWorldPos: [P.trivandrum.wx + 0.14, 0.38, P.trivandrum.wz + 0.36],
    scrollFocus: 0.95,
    cameraPos: [-3.5, 2.75, 6.95],
    cameraTarget: [P.trivandrum.wx + 0.1, 0.36, P.trivandrum.wz + 0.34],
    skills: [
      "Marine Biotechnology",
      "Fisheries Hatchery Systems",
      "Coastal Mariculture",
      "Aquatic Biodiversity",
    ],
    experience: {
      title: "Marine Fisheries Research Aquarium & Hatchery Observation",
      organization:
        "ICAR-Central Marine Fisheries Research Institute (CMFRI), Vizhinjam, Thiruvananthapuram",
      category: "Kerala Industrial Visit · Marine Science",
      period: "Aug 2026",
      role: "Biotechnology Field Visitor",
      summary:
        "Coastal field visit to the ICAR-CMFRI Vizhinjam Regional Centre along the Arabian Sea in Thiruvananthapuram, exploring marine biodiversity conservation, research aquaria, and sustainable hatchery engineering.",
      highlights: [
        "Observed live marine organism culture, controlled hatchery rearing tanks, and coastal biodiversity exhibits",
        "Learned how marine biotechnology supports sustainable aquaculture and ocean ecosystem conservation",
        "Completed the multi-day Kerala scientific industrial visit along the Vizhinjam Malabar shoreline",
      ],
      skills: [
        "Marine Biotechnology",
        "Hatchery Biology",
        "Mariculture",
        "Aquatic Conservation",
      ],
      gallery: [
        KERALA_IV_GALLERY[9],
        KERALA_IV_GALLERY[10],
        KERALA_IV_GALLERY[8],
      ],
      galleryTitle: "ICAR-CMFRI Vizhinjam Marine Visit (3 Photos)",
    },
  },
];

export const ADVENTURE_LOCATION_MAP: Record<
  AdventureLocationId,
  AdventureLocation
> = Object.fromEntries(
  ADVENTURE_LOCATIONS.map((loc) => [loc.id, loc])
) as Record<AdventureLocationId, AdventureLocation>;
