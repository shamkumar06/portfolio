export const RESUME_PDF_URL = "#";

export type MilestoneCategoryId =
  | "academic"
  | "projects"
  | "internships"
  | "hackathons";

export type ResearchDiscipline =
  | "Mechanical Engineering"
  | "Downstream Processing"
  | "Computational Biology"
  | "Artificial Intelligence & Machine Learning";

export const MILESTONE_CATEGORIES: {
  id: MilestoneCategoryId;
  title: string;
  eyebrow: string;
  description: string;
}[] = [
  {
    id: "academic",
    title: "Academic Journey",
    eyebrow: "Foundation & Institutional Exposure",
    description:
      "Undergraduate biotechnology engineering curriculum paired with clinical and industrial bioprocess facility exposure across South India.",
  },
  {
    id: "projects",
    title: "Projects & Research",
    eyebrow: "Cross-Disciplinary Engineering & Science",
    description:
      "Applied builds spanning all-terrain mechanical systems, closed-loop bioprocess extraction, biostatistical modeling, and regulatory-grounded Agentic AI.",
  },
  {
    id: "internships",
    title: "Internships & Experience",
    eyebrow: "Wet-Lab Bench & Team Operations",
    description:
      "Hands-on microbial and mammalian cell culturing, hospital diagnostic workflow observation, and multi-hat national competition leadership.",
  },
  {
    id: "hackathons",
    title: "Hackathons & Achievements",
    eyebrow: "Verified Recognitions & Honors",
    description:
      "National and international honors across clinical bioinformatics, precision agriculture, and mathematical vehicle modelling.",
  },
];

export const RESEARCH_DISCIPLINES: ResearchDiscipline[] = [
  "Mechanical Engineering",
  "Downstream Processing",
  "Computational Biology",
  "Artificial Intelligence & Machine Learning",
];

export interface GalleryPhoto {
  src: string;
  caption: string;
  focus?: string;
  portrait?: boolean;
}

export interface AcademicEntry {
  id: string;
  period: string;
  yearBadge: string;
  accent: string;
  title: string;
  institution: string;
  summary: string;
  highlights: string[];
  tags: string[];
  image?: string;
  imageFocus?: string;
  logo?: string;
  gallery?: GalleryPhoto[];
  galleryTitle?: string;
  gallerySubtitle?: string;
}

export const KERALA_IV_GALLERY: GalleryPhoto[] = [
  {
    src: "/images/kerala-iv/01-rgcb-entrance.jpg",
    caption:
      "Rajiv Gandhi Centre for Biotechnology (BRIC-RGCB), Thiruvananthapuram, Kerala",
    focus: "object-center",
  },
  {
    src: "/images/kerala-iv/02-rgcb-cancer-lab-briefing.jpg",
    caption:
      "Advanced cancer biology & molecular screening briefing inside RGCB laboratory",
    focus: "object-[50%_35%]",
  },
  {
    src: "/images/kerala-iv/03-rgcb-campus-portrait.jpg",
    caption: "On-site at BRIC-RGCB Thiruvananthapuram during Day 1 of the Kerala Industrial Visit",
    focus: "object-[50%_22%]",
    portrait: true,
  },
  {
    src: "/images/kerala-iv/04-tissue-culture-demo.jpg",
    caption:
      "Scientist demonstrating micropropagated plant tissue culture specimens",
    focus: "object-[50%_32%]",
    portrait: true,
  },
  {
    src: "/images/kerala-iv/05-plant-culture-jars.jpg",
    caption: "Inspecting sterile in-vitro plant tissue culture jars in lab coat",
    focus: "object-[50%_32%]",
  },
  {
    src: "/images/kerala-iv/06-technical-seminar.jpg",
    caption:
      "Technical session on translational biotechnology & assay SOPs",
    focus: "object-[50%_35%]",
  },
  {
    src: "/images/kerala-iv/07-lab-orientation.jpg",
    caption: "Departmental research lab tour and interactive Q&A in Kerala",
    focus: "object-[50%_38%]",
  },
  {
    src: "/images/kerala-iv/08-kerala-cohort-group.jpg",
    caption: "Biotechnology cohort group photo during Kerala Industrial Visit (Aug 2026)",
    focus: "object-[50%_40%]",
  },
  {
    src: "/images/kerala-iv/09-kerala-cohort-selfie.jpg",
    caption: "Cohort moments on the Kerala Industrial Visit",
    focus: "object-[50%_35%]",
  },
  {
    src: "/images/kerala-iv/10-cmfri-vizhinjam-group.jpg",
    caption:
      "ICAR-CMFRI Vizhinjam Regional Centre — Marine Fisheries Research Aquarium & Hatchery, Thiruvananthapuram",
    focus: "object-[50%_38%]",
  },
  {
    src: "/images/kerala-iv/11-cmfri-campus.jpg",
    caption: "Field observation at ICAR-CMFRI Vizhinjam, Thiruvananthapuram",
    focus: "object-[50%_28%]",
    portrait: true,
  },
  {
    src: "/images/kerala-iv/12-jntbgri-labs-collage.jpg",
    caption:
      "JNTBGRI Plant Systematics, Tissue Culture, Herbarium & KSST Museum / Priyadarshini Planetarium (Aug 21, 2026)",
    focus: "object-center",
    portrait: true,
  },
  {
    src: "/images/kerala-iv/13-jntbgri-orchidarium.jpg",
    caption:
      "Tropical Orchidarium & plant biodiversity conservatory at JNTBGRI, Thiruvananthapuram",
    focus: "object-center",
  },
  {
    src: "/images/kerala-iv/14-jntbgri-jackfruit-sculpture.jpg",
    caption: "Biotech team at JNTBGRI Botanic Garden grounds, Thiruvananthapuram",
    focus: "object-[50%_38%]",
    portrait: true,
  },
  {
    src: "/images/kerala-iv/15-jntbgri-botanic-garden.jpg",
    caption:
      "Jawaharlal Nehru Tropical Botanic Garden and Research Institute (JNTBGRI) campus & biodiversity reserve",
    focus: "object-center",
  },
];

export const ACADEMIC_JOURNEY: AcademicEntry[] = [
  {
    id: "little-flower-primary",
    period: "2011 – 2016 · 1st – 5th Standard",
    yearBadge: "2011 – 2016",
    accent: "#10B981",
    title: "Primary Schooling (Grades 1–5)",
    institution:
      "Little Flower Matriculation Higher Secondary School, Kundrathur, Chennai - 600 069",
    summary:
      "Early primary foundation cultivating curiosity across science, mathematics, and disciplined classroom learning.",
    highlights: [
      "Completed Grades 1–5 foundational studies in Kundrathur, Chennai",
    ],
    tags: ["1st – 5th Std", "Primary Education", "Kundrathur"],
    image: "/images/academics/little-flower-school-hd.jpg",
    imageFocus: "object-[42%_42%]",
  },
  {
    id: "shriram-matriculation",
    period: "2016 – 2021 · 6th – 10th Standard",
    yearBadge: "2016 – 2021",
    accent: "#06B6D4",
    title: "Middle & High School (Grades 6–10)",
    institution:
      "Shriram Matriculation Higher Secondary School, Thiruneermalai, Chennai - 600 044",
    summary:
      "Middle and high school training building analytical problem solving, core biological sciences, and board exam readiness.",
    highlights: [
      "Completed Grades 6–10 Matriculation studies at Thiruneermalai",
    ],
    tags: ["6th – 10th Std", "Matriculation", "Thiruneermalai"],
    image: "/images/academics/shriram-school-hd.jpg",
    imageFocus: "object-[50%_28%]",
  },
  {
    id: "somasundaram-higher-secondary",
    period: "2021 – 2023 · 11th – 12th Standard",
    yearBadge: "2021 – 2023",
    accent: "#6366F1",
    title: "Higher Secondary Education (Grades 11–12)",
    institution:
      "Somasundaram Government Boys Higher Secondary School, Kovur, Chennai",
    summary:
      "Senior secondary specialization preparing for undergraduate biotechnology engineering and translational science.",
    highlights: [
      "Completed Grades 11–12 Higher Secondary schooling at Kovur",
    ],
    tags: ["11th – 12th Std", "Higher Secondary", "Kovur"],
    image: "/images/academics/somasundaram-school-hd.jpg",
    imageFocus: "object-[42%_45%]",
  },
  {
    id: "btech-biotech",
    period: "2023 – 2027 · Final Year (Dec 2026)",
    yearBadge: "2023 – 2027",
    accent: "#0EA5E9",
    title: "B.Tech. in Biotechnology (Autonomous) — Final Year UG",
    institution: "Prathyusha Engineering College, Tiruvallur",
    summary:
      "Four-year undergraduate engineering training (currently Final Year, Dec 2026) uniting wet-lab molecular biology, bioprocess engineering, biostatistics, and Agentic AI computational systems.",
    highlights: [
      "Core wet-lab proficiency: LAF Aseptic Culturing, Media Formulation, SDS-PAGE, and Spectrophotometry",
      "Quality & regulatory discipline: Batch Manufacturing Records (BMR), Standard Operating Procedures (SOP), and QA/QC",
      "Cross-disciplinary bridge into Python, R/RStudio, LangGraph Agentic AI, embedded hardware, and 3D CAD",
    ],
    tags: [
      "Final Year UG · Dec 2026",
      "B.Tech. Biotechnology",
      "Tiruvallur",
      "Wet-Lab & AI",
    ],
    image: "/images/academics/prathyusha-college-hd.jpg",
    imageFocus: "object-[50%_54%]",
    logo: "/images/academics/prathyusha-logo.png",
  },
  {
    id: "industrial-exposure",
    period: "2023 – Present · Industry Visits",
    yearBadge: "2023 – 2026",
    accent: "#8B5CF6",
    title: "Industrial & Research Facility Exposure",
    institution: "Thiruvananthapuram (Kerala) · Chennai · Hosur",
    summary:
      "Structured technical field visits across premier cancer biology, molecular diagnostics, plant biotechnology, environmental bioremediation, and industrial bioprocessing facilities across South India.",
    highlights: [
      "BRIC-RGCB (Thiruvananthapuram, Kerala) — Day 1 Kerala Industrial Visit: exposure to advanced cancer biology research, translational screening workflows, and the Standard Operating Procedure (SOP) for a Multiplex Assay detecting ~21 HPV types in a single assay",
      "JNTBGRI (Thiruvananthapuram, Kerala) — Hands-on exposure across Phytochemistry Lab, Plant Molecular Biology Lab, Plant Tissue Culture Lab, Herbarium, and Botanic Garden & Plant Diversity conservation",
      "KSST Museum, Priyadarshini Planetarium & ICAR-CMFRI Vizhinjam (Kerala) — Interdisciplinary exposure across physics, mechanics, astronomy, computing exhibits, and marine fisheries hatchery systems",
      "Nagalkeni STP (Chennai) — Environmental bioremediation & wastewater treatment telemetry",
      "MASS Biotech (Hosur) — Industrial bioprocessing & scale-up manufacturing",
    ],
    tags: [
      "BRIC-RGCB Trivandrum",
      "21-HPV Multiplex SOP",
      "JNTBGRI Plant Biotech",
      "Phytochemistry & Herbarium",
      "KSST Planetarium",
      "ICAR-CMFRI Kerala",
      "Nagalkeni STP",
      "MASS Biotech",
    ],
    gallery: KERALA_IV_GALLERY,
    galleryTitle:
      "Kerala Industrial Visit · BRIC-RGCB, JNTBGRI & KSST Planetarium, Thiruvananthapuram",
    gallerySubtitle:
      "Multi-day scientific expedition in Thiruvananthapuram: Day 1 at BRIC-RGCB exploring advanced cancer biology research, screening, and the SOP for a Multiplex Assay detecting ~21 HPV types in a single assay; followed by JNTBGRI (Phytochemistry, Plant Molecular Biology, Plant Tissue Culture, Herbarium & Botanic Garden), ICAR-CMFRI Vizhinjam, and the KSST Museum & Priyadarshini Planetarium.",
  },
];

export interface ResearchProject {
  id: string;
  discipline: ResearchDiscipline;
  dateRange: string;
  title: string;
  subtitle: string;
  recognition?: string;
  metric?: string;
  summary: string;
  highlights: string[];
  tags: string[];
  visualType: "aquamind" | "baja" | "biomarker" | "card";
  stages?: string[];
  regulatoryStandards?: string[];
}

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: "sae-baja",
    discipline: "Mechanical Engineering",
    dateRange: "May 2025 – Jul 2026",
    title: "SAE BAJA Chennai 2026 — Team Yantramanav",
    subtitle: "National All-Terrain Off-Road Vehicle Engineering & Operations",
    recognition:
      "3rd Prize in Mathematical Modelling · Chairman Special Award",
    summary:
      "Core engineering and leadership contributor in a 25+ member national all-terrain off-road vehicle team mentored by Mr. Gopinath Narayanan, competing at the national finals (Jun 19–21, 2026, Hindusthan College of Engineering & Technology, Coimbatore).",
    highlights: [
      "Engineering Scope: Chassis & Roll Cage, Suspension, Steering & Braking, Powertrain, 3D CAD & Simulations, Fabrication & Testing",
      "Multi-Hat Ownership: Documentation Lead, Finance Coordinator, Purchase Auditor, and Main Driver",
      "Awarded 3rd Prize in Mathematical Modelling for validated vehicle dynamics and analytical rigor",
      "Honored with the Chairman Special Award for Hardwork, Perseverance & Dedication",
    ],
    tags: [
      "Chassis & Roll Cage",
      "Suspension & Braking",
      "Powertrain",
      "3D CAD & ANSYS",
      "Mathematical Modelling",
      "Main Driver",
    ],
    visualType: "baja",
  },
  {
    id: "aquamind",
    discipline: "Downstream Processing",
    dateRange: "Mar 2025 – Present",
    title: "AquaMind",
    subtitle: "Strawberry Hydroponic Automated Fertigation & Dosing System",
    recognition:
      "Top 5 Finalist · AGRO 360 International Hackathon (TCE & Sathyam Group)",
    summary:
      "Data-driven closed-loop hydroponic fertigation and fluid dosing platform uniting ESP32 microcontrollers, industrial pH, EC, dissolved oxygen, and temperature probes with automated relay dosing loops and Android/Firebase telemetry—transitioning greenhouse cultivation from manual reactive tracking to predictive precision agriculture.",
    highlights: [
      "Closed-loop ESP32 PID & threshold relay control for automated pH down/up and EC nutrient dosing",
      "Continuous industrial sensor fusion: pH, Electrical Conductivity (EC), Dissolved Oxygen (DO), and root-zone temperature",
      "Real-time Android & Firebase telemetry suite with anomaly alerts and longitudinal crop growth logging",
      "Engineered specifically for high-value strawberry (Fragaria × ananassa) root-zone stability",
    ],
    tags: [
      "ESP32",
      "Closed-Loop Dosing",
      "Industrial pH / EC / DO",
      "Firebase",
      "Android Studio",
    ],
    visualType: "aquamind",
  },
  {
    id: "ikwath",
    discipline: "Downstream Processing",
    dateRange: "Prototype Study",
    title: "iKwath",
    subtitle: "Pod-Based Smart Kwatha (Kadha) Automated Extraction System",
    metric: "QR + BLE Formulation Engine",
    summary:
      "Pod-based smart Kwatha (Kadha) maker featuring QR-coded herbal formulation profiling and Bluetooth mobile control—automating reproducible botanical decoction extraction across home users and Ayurvedic clinicians.",
    highlights: [
      "QR-scanned formulation profiles automatically tune extraction temperature and hold cycles",
      "Bluetooth companion mobile control for real-time decoction monitoring and standardization",
    ],
    tags: ["Bio-Extraction", "QR Profiling", "Bluetooth Mobile", "Thermal Control"],
    visualType: "card",
  },
  {
    id: "diagnostic-r",
    discipline: "Computational Biology",
    dateRange: "Biostatistics Study",
    title: "Diagnostic Classification in R",
    subtitle: "Biostatistical Predictive Modeling & ROC Evaluation",
    metric: "92.04% Accuracy",
    summary:
      "End-to-end biostatistical diagnostic classification pipeline built in R/RStudio covering exploratory data analysis, logistic regression modeling, ROC curve discrimination, and confusion matrix validation.",
    highlights: [
      "Achieved 92.04% diagnostic prediction accuracy validated via confusion matrix and ROC analysis",
      "Reproducible statistical EDA, feature collinearity diagnostics, and threshold calibration in R/RStudio",
    ],
    tags: ["R / RStudio", "Logistic Regression", "EDA & ROC", "Confusion Matrix"],
    visualType: "card",
  },
  {
    id: "biowear",
    discipline: "Computational Biology",
    dateRange: "Biosensing Prototype",
    title: "BioWear",
    subtitle: "Non-Invasive 8-Parameter Dermal Physiological Monitor",
    metric: "8-Parameter Telemetry",
    summary:
      "Non-invasive 8-parameter dermal physiological monitoring wearable tracking surface pH, skin hydration, temperature, and UV exposure with threshold-based automated dosing for industrial worker safety.",
    highlights: [
      "Continuous multi-sensor dermal telemetry: surface pH, hydration, skin temperature, and UV index",
      "Threshold-triggered automated protective dosing loops designed for occupational safety",
    ],
    tags: ["Surface pH", "Hydration & UV", "Threshold Dosing", "Worker Safety"],
    visualType: "card",
  },
  {
    id: "biomarker-validation",
    discipline: "Artificial Intelligence & Machine Learning",
    dateRange: "Dec 2026",
    title: "Biomarker Validation Strategy",
    subtitle: "Agentic AI + RAG Clinical Dossier Engine · Culminating Flagship",
    recognition:
      "1st Place Winner · Zenix Bio Hackathon 01 (Agilisium, World Trade Center, Chennai · ₹17,500 First Prize)",
    summary:
      "End-to-end regulatory-grade clinical biomarker validation platform combining LangGraph orchestration, LangSmith observability, an LLM Synonym Expander & Quote-Verified Extractor, Supabase Vector DB, Human-in-the-Loop verification, and GRADE Framework evidence ranking—generating PMID-verified clinical dossiers (.DOCX / .PDF / .MD) across five translational validation stages.",
    highlights: [
      "LangGraph multi-agent workflow with LangSmith tracing, LLM Synonym Expander, and Quote-Verified Extractor",
      "Supabase Vector DB retrieval paired with Human-in-the-Loop (HITL) clinical verification gates",
      "GRADE Framework evidence ranking grounded in global regulatory frameworks",
      "Outputs audit-ready, PMID-Verified Clinical Dossiers in .DOCX, .PDF, and .MD formats",
    ],
    stages: [
      "Pre-Analytical SOP",
      "Analytical Wet-Lab Validation",
      "Bioinformatics & CHIP QC",
      "Clinical & Biostatistical Design",
      "Clinical Utility / TAT & QA Governance",
    ],
    regulatoryStandards: [
      "U.S. FDA BMV 2018",
      "FDA-NIH BEST",
      "openFDA 510(k)",
      "CLIA & CAP",
      "EU IVDR (2017/746)",
      "India CDSCO (2017)",
    ],
    tags: [
      "LangGraph",
      "LangSmith",
      "Supabase Vector DB",
      "RAG + HITL",
      "GRADE Framework",
      "FDA / EU IVDR / CDSCO",
    ],
    visualType: "biomarker",
  },
];

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  kind: string;
  summary: string;
  tags: string[];
  image?: string;
  imageLabel?: string;
  video?: string;
  videoLabel?: string;
  gallery?: GalleryPhoto[];
}

export const DG_VAISHNAV_GALLERY: GalleryPhoto[] = [
  {
    src: "/images/dg-vaishnav/01-laf-inoculation.jpg",
    caption: "Aseptic microbial inoculation inside Laminar Air Flow (LAF) hood",
    focus: "object-[55%_35%]",
  },
  {
    src: "/images/dg-vaishnav/02-microalgae-microscope.jpg",
    caption: "Live microalgal cell density & morphology under light microscopy",
    focus: "object-center",
  },
  {
    src: "/images/dg-vaishnav/03-chlorophyll-tubes.jpg",
    caption: "Microalgal chlorophyll pigment extract dilution series",
    focus: "object-center",
  },
  {
    src: "/images/dg-vaishnav/04-colorimeter-od.jpg",
    caption: "Optical density measurement with digital photo colorimeter & vortex mixer",
    focus: "object-[50%_28%]",
    portrait: true,
  },
  {
    src: "/images/dg-vaishnav/05-microscope-inspection.jpg",
    caption: "Microscopic slide examination of cultured algal & microbial strains",
    focus: "object-[50%_35%]",
    portrait: true,
  },
  {
    src: "/images/dg-vaishnav/06-gel-electrophoresis.jpg",
    caption: "Vertical gel electrophoresis (SDS-PAGE) apparatus setup",
    focus: "object-center",
  },
  {
    src: "/images/dg-vaishnav/07-antimicrobial-plate.jpg",
    caption: "Antimicrobial agar well-diffusion assay (Ethanol & Hexane extracts)",
    focus: "object-center",
    portrait: true,
  },
  {
    src: "/images/dg-vaishnav/08-zone-inhibition-measure.jpg",
    caption: "Measuring antimicrobial zone of inhibition diameter in millimeters",
    focus: "object-center",
  },
  {
    src: "/images/dg-vaishnav/09-algal-beaker-culture.jpg",
    caption: "Active microalgal liquid biomass culture in borosilicate beaker",
    focus: "object-center",
    portrait: true,
  },
  {
    src: "/images/dg-vaishnav/10-media-flasks.jpg",
    caption: "Prepared sterile nutrient broth formulations in 100 mL flasks",
    focus: "object-center",
  },
  {
    src: "/images/dg-vaishnav/11-laf-team-culturing.jpg",
    caption: "Collaborative aseptic sub-culturing at the LAF workstation",
    focus: "object-[55%_35%]",
  },
  {
    src: "/images/dg-vaishnav/12-sterile-laf-setup.jpg",
    caption: "Autoclaved glassware & sterile conical flasks ready inside LAF cabinet",
    focus: "object-[50%_40%]",
  },
  {
    src: "/images/dg-vaishnav/13-lab-safety-session.jpg",
    caption: "Laboratory safety & wet-lab protocol orientation at DDGD Vaishnav College",
    focus: "object-[50%_35%]",
  },
];

export const INTERNSHIPS_EXPERIENCE: ExperienceItem[] = [
  {
    id: "dg-vaishnav",
    organization: "D.G. Vaishnav College",
    role: "Algae Biotech & Microbial Culturing Intern",
    period: "Jul 2025 · Wet-Lab Internship",
    kind: "Research Internship",
    summary:
      "Microalgal strain maintenance, sterile media preparation, aseptic LAF sub-culturing, colorimeter optical density assays, SDS-PAGE setup, and antimicrobial zone-of-inhibition screening.",
    tags: ["Algae Biotech", "Microbial Culturing", "Media Formulation", "Aseptic Bench"],
    gallery: DG_VAISHNAV_GALLERY,
  },
  {
    id: "bethel-bio",
    organization: "Bethel Bio-Research Centre",
    role: "Animal Cell Culture & Viability Workshop",
    period: "Oct 2025",
    kind: "Hands-On Workshop",
    summary:
      "Hands-on mammalian cell culture protocols, Laminar Air Flow aseptic handling, contamination control, and cell viability assessment.",
    tags: ["Animal Cell Culture", "LAF Handling", "Viability Assays"],
  },
  {
    id: "railway-hospital",
    organization: "Southern Railway HQ Hospital",
    role: "Clinical Diagnostic Lab Observer",
    period: "Clinical Exposure",
    kind: "Clinical Observation",
    summary:
      "Observation of high-throughput clinical pathology, biochemical assays, pre-analytical sample workflows, and hospital QA/QC governance.",
    tags: ["Clinical Diagnostics", "Pre-Analytical SOP", "Hospital QA/QC"],
  },
  {
    id: "yantramanav-ops",
    organization: "Team Yantramanav · SAE BAJA Chennai 2026",
    role: "Documentation Lead · Finance Coordinator · Purchase Auditor · Main Driver",
    period: "May 2025 – Jul 2026",
    kind: "Engineering Leadership",
    summary:
      "Managed technical design documentation, procurement auditing, team finances, and primary track driving across a 25+ engineer national competition squad mentored by Mr. Gopinath Narayanan.",
    tags: ["Documentation Lead", "Finance & Audit", "Main Driver", "25+ Team"],
  },
  {
    id: "saeiss-ddc-volunteer",
    organization: "SAEINDIA Southern Section · Prathyusha Engineering College",
    role: "Event Volunteer — 12th Edition Drone Development Challenge 2026-27",
    period: "23rd – 25th Oct 2026",
    kind: "Volunteered in Workshop",
    summary:
      "Volunteered at the 12th Edition SAEISS Drone Development Challenge & technical workshops featuring Dr. Japakumar Singaram PhD (Systems & Control Engineering, SDR, Deep Learning, Edge AI) and Dr. R. K. Ramanathan (Former Director, Aeronautical Development Agency, Ministry of Defence, Govt. of India). Received Certificate of Appreciation.",
    tags: [
      "Volunteered in Workshop",
      "SAEISS DDC 2026-27",
      "Edge AI & Control Session",
      "Certificate of Appreciation",
    ],
    image: "/images/sae-ddc-volunteer-certificate.jpg",
    imageLabel: "Certificate of Appreciation · SAEISS DDC 2026-27",
    video: "/videos/sae-drone-workshop-volunteer.mp4",
    videoLabel: "Workshop & Volunteer Highlight Reel · 0:38",
  },
];

export interface AchievementItem {
  id: string;
  date: string;
  award: string;
  event: string;
  organizer: string;
  project: string;
  detail: string;
  hasCertificate?: boolean;
  link?: string;
  gallery?: GalleryPhoto[];
}

export const ZENIX_BIO_GALLERY: GalleryPhoto[] = [
  {
    src: "/images/zenix-bio/architecture-pitch.jpg",
    caption:
      "Presenting Agentic AI + RAG Clinical Dossier Architecture at Agilisium",
    focus: "object-[50%_40%]",
  },
  {
    src: "/images/zenix-bio/medals-awards-collage.jpg",
    caption:
      "1st Place Gold Medals & Winner Certificates — Ideas Into Action",
    focus: "object-[50%_48%]",
  },
  {
    src: "/images/zenix-bio/certificates-excellence-participation.jpg",
    caption:
      "Winner Certificate of Excellence & Participation signed by Raj Babu (CEO, Agilisium)",
    focus: "object-[50%_28%]",
  },
  {
    src: "/images/zenix-bio/agilisium-cohort-group.jpg",
    caption:
      "Full cohort, mentors, and judges at Agilisium Chennai Demo Day",
    focus: "object-[50%_58%]",
  },
  {
    src: "/images/zenix-bio/team-podium-pitch.jpg",
    caption: "Team pitch presentation on Demo Day (04 Dec 2026)",
    focus: "object-[50%_38%]",
  },
  {
    src: "/images/zenix-bio/demo-day-gps-collage.jpg",
    caption:
      "Perungudi, Chennai Demo Day pitch highlights & team huddle",
    focus: "object-[50%_38%]",
  },
  {
    src: "/images/zenix-bio/demo-day-wristbands.jpg",
    caption: "Zenix Bio Hackathon 01 · Demo Day team wristbands",
    focus: "object-[50%_50%]",
  },
  {
    src: "/images/zenix-bio/sham-blazer-portrait.jpg",
    caption: "On-site at Agilisium Demo Day, Chennai (04 Dec 2026)",
    focus: "object-[50%_28%]",
  },
];

export const HACKATHONS_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "zenix-bio",
    date: "04 Dec 2026",
    award: "1st Place Winner · ₹17,500 First Prize",
    event: "Zenix Bio Hackathon 01",
    organizer: "Agilisium · Learning Partner: Bversity · Chennai",
    project: "Biomarker Validation Strategy (Agentic AI + RAG Clinical Dossier Engine)",
    detail:
      "Won First Place for architecting a PMID-verified, FDA/EU IVDR/CDSCO-grounded clinical biomarker validation engine with LangGraph, LangSmith, Supabase Vector DB, HITL, and GRADE evidence ranking.",
    hasCertificate: true,
    gallery: ZENIX_BIO_GALLERY,
  },
  {
    id: "agro-360",
    date: "2025",
    award: "Top 5 Finalist",
    event: "AGRO 360 International Hackathon",
    organizer: "Thiagarajar College of Engineering (TCE) & Sathyam Group",
    project: "AquaMind — Strawberry Hydroponic Automated Fertigation System",
    detail:
      "Selected among the Top 5 international finalists for transforming manual greenhouse nutrient tracking into a closed-loop ESP32 + Firebase precision agriculture system.",
  },
  {
    id: "baja-awards",
    date: "Jun 2026",
    award: "3rd Prize in Mathematical Modelling & Chairman Special Award",
    event: "SAE BAJA Chennai 2026",
    organizer: "HCET, Coimbatore · Team Yantramanav",
    project: "All-Terrain Vehicle Dynamics & Endurance Operations",
    detail:
      "Recognized with 3rd Prize in Mathematical Modelling for analytical vehicle dynamics validation and the Chairman Special Award for Hardwork, Perseverance & Dedication.",
  },
  {
    id: "orcid-record",
    date: "Verified",
    award: "ORCID 0009-0002-8689-5994",
    event: "Registered Computational Biology Researcher",
    organizer: "ORCID Open Researcher & Contributor ID",
    project: "Translational Biotechnology & Computational Bio-Systems",
    detail:
      "Persistent digital researcher identifier linking interdisciplinary computational biology and bio-instrumentation work.",
    link: "https://orcid.org/0009-0002-8689-5994",
  },
];

export interface SkillGroup {
  title: string;
  accent: string;
  items: string[];
}

export interface SkillDomainSection {
  id: "biotech" | "computational";
  badge: string;
  title: string;
  subtitle: string;
  accent: string;
  groups: SkillGroup[];
}

export const SKILL_DOMAINS: SkillDomainSection[] = [
  {
    id: "biotech",
    badge: "01 · Domain Track",
    title: "Biotechnology & Bioprocess Skills",
    subtitle:
      "Aseptic wet-lab workflows, upstream & downstream bioprocessing, analytical assays & regulatory QA/QC.",
    accent: "#10B981",
    groups: [
      {
        title: "Upstream & Wet-Lab Operations",
        accent: "#10B981",
        items: [
          "LAF Aseptic Culturing",
          "Animal Cell Culture",
          "Media Formulation",
          "PCR & Gel Electrophoresis",
          "SDS-PAGE",
          "UV-Vis Spectrophotometry",
        ],
      },
      {
        title: "Downstream Bioprocess & QA/QC",
        accent: "#EC4899",
        items: [
          "Downstream Processing",
          "Bioreactor Operations",
          "BMR / SOP",
          "QA / QC",
          "GRADE Framework",
          "FDA / EU IVDR / CDSCO",
        ],
      },
    ],
  },
  {
    id: "computational",
    badge: "02 · Domain Track",
    title: "Computational, AI & Hardware Systems",
    subtitle:
      "Multi-agent orchestration, RAG architectures, statistical ML, vector cloud & embedded prototyping.",
    accent: "#06B6D4",
    groups: [
      {
        title: "Computational Languages",
        accent: "#06B6D4",
        items: ["Python", "R / RStudio", "SQL", "HTML5"],
      },
      {
        title: "Agentic AI & RAG Orchestration",
        accent: "#8B5CF6",
        items: [
          "LangChain",
          "LangGraph",
          "LangSmith",
          "n8n",
          "RAG Pipelines",
          "Human-in-the-Loop (HITL)",
        ],
      },
      {
        title: "Biostatistics & Predictive ML",
        accent: "#EC4899",
        items: [
          "ML Models",
          "EDA & ROC Analysis",
          "Confusion Matrix",
          "Biostatistics",
        ],
      },
      {
        title: "Vector Cloud & Data Science",
        accent: "#3B82F6",
        items: [
          "Supabase Vector DB",
          "Firebase",
          "AWS",
          "Jupyter",
          "Anaconda",
          "Kaggle",
        ],
      },
      {
        title: "Embedded Hardware & CAD Systems",
        accent: "#F59E0B",
        items: ["ESP32", "Arduino", "Raspberry Pi", "3D CAD & ANSYS"],
      },
    ],
  },
];

export const TOOLBOX_GROUPS = SKILL_DOMAINS.flatMap((d) => d.groups);

export const CONTACT_MODES = [
  {
    id: "research",
    label: "Research & Hiring",
    email: "sham8056071949@gmail.com",
    headline:
      "Computational biology internships, R&D collaborations & translational roles",
    description:
      "Best channel for academic labs, biotech R&D teams, clinical informatics roles, and hackathon/publication inquiries.",
    accent: "#06B6D4",
  },
  {
    id: "creative",
    label: "Graphic Design & Creative",
    email: "Lofdesigner05@gmail.com",
    headline:
      "Scientific visualization, product interfaces, Figma & 3D Blender storytelling",
    description:
      "Best channel for brand systems, technical architecture diagrams, UI/UX product design, and 3D hardware visualization.",
    accent: "#8B5CF6",
  },
  {
    id: "general",
    label: "General Connect",
    email: "travelwithsham06@gmail.com",
    headline:
      "Student communities, speaking invitations & open conversations",
    description:
      "Best channel for multidisciplinary collaborations, peer exchanges, workshops, and general introductions.",
    accent: "#F43F5E",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@shamkumar06",
    href: "https://github.com/shamkumar06",
  },
  {
    name: "LinkedIn",
    handle: "in/sham-kumar-g",
    href: "https://www.linkedin.com/in/sham-kumar-g/",
  },
  {
    name: "ORCID",
    handle: "0009-0002-8689-5994",
    href: "https://orcid.org/0009-0002-8689-5994",
  },
];
