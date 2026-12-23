export const STUDIO = {
  name: "Veridian Dental & Implant Studio",
  shortName: "Veridian",
  tagline: "Surgical Implantology & Prosthodontic Reconstruction",
  addressLine1: "3801 Bee Cave Road, Suite 210",
  addressLine2: "Westlake Hills, Austin, TX 78746",
  fullAddress: "3801 Bee Cave Road, Suite 210, Westlake Hills, Austin, TX 78746",
  hours: "Mon–Fri, 8:30 AM – 5:00 PM CT",
  phone: "(512) 555-0194",
  phoneHref: "tel:+15125550194",
  email: "care@veridiandental.example",
  consultationFee: 275,
  coordinates: {
    lat: 30.2896,
    lng: -97.8108,
  },
} as const;

export type TreatmentCategory =
  | "All"
  | "Implants"
  | "Rehabilitation"
  | "Surgical"
  | "Revision";

export interface Treatment {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<TreatmentCategory, "All">;
  feeSummary: string;
  feeNote: string;
  image: string;
  imageAlt: string;
  lead: string;
  clinicalSummary: string;
  visits: string;
  chairTime: string;
  longevity: string;
  anesthesia: string;
  indications: string[];
  protocolSteps: { phase: string; detail: string }[];
  aftercare: string[];
  referringNotes: string;
}

export const TREATMENTS: Treatment[] = [
  {
    slug: "single-implants",
    index: "01",
    title: "Single-Tooth Dental Implants",
    shortTitle: "Single Implants",
    category: "Implants",
    feeSummary: "From $4,200",
    feeNote: "Includes 3D surgical guide, titanium or zirconia fixture, custom abutment, and layered ceramic crown.",
    image: "/images/veridian/09-treat-single-implants.webp",
    imageAlt: "Macro study of a titanium dental implant and custom ceramic restoration",
    lead: "Anatomical root replacement planned via 3D CBCT imaging to preserve adjacent tooth structure and alveolar bone.",
    clinicalSummary:
      "When a single tooth is lost to fracture, endodontic failure, or congenital absence, a digitally guided implant restores independent function without preparing neighboring enamel. Dr. Caldwell places the fixture in harmony with Dr. Marchetti's prosthetic emergence blueprint so the final crown meets the gingiva with natural contour.",
    visits: "3–4 visits over 14–18 weeks",
    chairTime: "60–90 min surgical · 45 min restorative",
    longevity: "15–25+ years with routine periodontal maintenance",
    anesthesia: "Local anesthesia, oral sedation, or IV sedation",
    indications: [
      "Non-restorable fractured or endodontically compromised single tooth",
      "Congenitally missing lateral incisors or premolars in skeletally mature adults",
      "Replacement of an aging three-unit bridge where abutment teeth remain sound",
    ],
    protocolSteps: [
      {
        phase: "CBCT & Prosthetic Blueprint",
        detail: "Low-dose 3D tomography merged with intraoral optical scanning to verify bone volume and ideal crown axis.",
      },
      {
        phase: "Guided Fixture Placement",
        detail: "Static surgical guide placement of a grade-4 titanium or two-piece zirconia fixture with immediate provisionalization in esthetic zones when primary stability permits.",
      },
      {
        phase: "Osseointegration",
        detail: "10–14 weeks of undisturbed biological integration monitored at a brief tissue check.",
      },
      {
        phase: "Custom Abutment & Crown",
        detail: "Screw-retained lithium disilicate or layered zirconia crown calibrated for balanced protrusive and lateral occlusion.",
      },
    ],
    aftercare: [
      "Soft diet on the surgical side for 10 days; avoid chewing hard nuts or ice on provisional restorations.",
      "Warm saline rinses beginning 24 hours post-op; resume gentle brushing around healing abutments at day 3.",
      "Twice-yearly periodontal and radiographic checks to monitor crestal bone stability.",
    ],
    referringNotes:
      "We coordinate either complete surgical-prosthetic delivery or surgical placement only with return to your practice for the definitive restoration. Digital STL/DICOM scans and implant passport records are transmitted within 48 hours of placement.",
  },
  {
    slug: "full-arch",
    index: "02",
    title: "Full-Arch Implant Bridges",
    shortTitle: "Full-Arch Bridges",
    category: "Implants",
    feeSummary: "From $24,500 / arch",
    feeNote: "Comprehensive fee covering surgical placement, same-day fixed provisional, and monolithic zirconia definitive arch.",
    image: "/images/veridian/10-treat-full-arch.webp",
    imageAlt: "Precision milled monolithic zirconia full-arch implant bridge",
    lead: "Fixed, screw-retained full-arch zirconia rehabilitation anchored by four to six implants with balanced occlusion.",
    clinicalSummary:
      "Designed for patients with terminal dentition or failing multi-unit bridgework, our full-arch protocol unites oral surgery and prosthodontics in a single suite. Rather than rushing straight to final prosthetics on healing tissue, patients wear a milled PMMA prototype to verify phonetics, vertical dimension, and lip support before the definitive zirconia bridge is fabricated.",
    visits: "5–6 visits over 4–6 months",
    chairTime: "3–4 hrs surgical day · 60 min try-ins",
    longevity: "15–20+ years for milled zirconia; periodic hygiene servicing",
    anesthesia: "IV conscious sedation or general anesthesia with board-certified anesthesiologist",
    indications: [
      "Advanced periodontal loss or generalized non-restorable dentition",
      "Patients seeking a fixed, palate-free alternative to removable complete dentures",
      "Failed extensive bridgework requiring coordinated surgical-prosthodontic reconstruction",
    ],
    protocolSteps: [
      {
        phase: "Facial & Occlusal Diagnostics",
        detail: "CBCT analysis, mounted study records, and digital smile architecture to establish vertical dimension of occlusion.",
      },
      {
        phase: "Surgical Placement & Fixed Provisional",
        detail: "Atraumatic extractions, alveolar leveling where indicated, placement of 4–6 implants, and delivery of a screw-retained provisional bridge.",
      },
      {
        phase: "Functional Prototype Verification",
        detail: "After 12–16 weeks of healing, tissue contours are rescanned and phonetics, chewing balance, and esthetics are refined in a printed trial.",
      },
      {
        phase: "Definitive Zirconia Delivery",
        detail: "Passive-fit monolithic zirconia arch on titanium bases, torqued to manufacturer specification with occlusal guard fabrication.",
      },
    ],
    aftercare: [
      "Strictly soft, fork-tender diet during the 12-week osseointegration phase to protect implants from micromotion.",
      "Daily water flosser use beneath the intaglio surface and superfloss maintenance.",
      "Annual prosthodontic review with radiographic bone check and occlusal equilibration.",
    ],
    referringNotes:
      "Co-treatment welcome for patients returning to your practice for ongoing maintenance. Complete surgical reports, torque logs, multi-unit abutment specifications, and prosthetic driver keys are shared with the referring office.",
  },
  {
    slug: "grafting",
    index: "03",
    title: "Bone Grafting & Sinus Augmentation",
    shortTitle: "Bone & Sinus Grafting",
    category: "Surgical",
    feeSummary: "From $950",
    feeNote: "Socket preservation from $950; lateral or crestal sinus augmentation from $2,400.",
    image: "/images/veridian/11-treat-grafting.webp",
    imageAlt: "Architectural clinical study representing alveolar bone regeneration and sinus augmentation",
    lead: "Site-specific alveolar ridge preservation and sinus floor elevation to establish durable bone volume for implants.",
    clinicalSummary:
      "Long-term implant stability depends on adequate bone width, height, and keratinized soft tissue. Dr. Caldwell performs minimally invasive socket preservation, guided bone regeneration (GBR), and piezo-assisted sinus lifts using biocompatible allografts, xenografts, and autologous platelet-rich fibrin (PRF).",
    visits: "2–3 visits over 4–6 months maturation",
    chairTime: "45–90 min surgical",
    longevity: "Establishes permanent osseous foundation for implant placement",
    anesthesia: "Local anesthesia with optional oral or IV sedation",
    indications: [
      "Post-extraction ridge preservation to prevent labial plate collapse",
      "Pneumatized maxillary sinuses with less than 6 mm of residual sub-antral bone",
      "Horizontal ridge deficiencies from long-standing tooth loss or prior trauma",
    ],
    protocolSteps: [
      {
        phase: "Volumetric CBCT Mapping",
        detail: "Precise cross-sectional measurement of sinus membrane thickness, septa, arterial paths, and ridge width.",
      },
      {
        phase: "Microsurgical Augmentation",
        detail: "Piezoelectric instrumentation and collagen membrane stabilization with L-PRF matrices to accelerate vascular ingrowth.",
      },
      {
        phase: "Maturation & Re-Imaging",
        detail: "4 to 6 months of graft consolidation confirmed via follow-up CBCT prior to fixture placement.",
      },
    ],
    aftercare: [
      "For sinus lifts: avoid nose blowing, straws, and forceful sneezing for 14 days; follow prescribed decongestant protocol.",
      "Keep surgical site undisturbed; refrain from smoking or vaping throughout healing.",
      "Attend 2-week suture removal and 16-week radiographic verification.",
    ],
    referringNotes:
      "Referring doctors may refer exclusively for ridge preservation or sinus augmentation prior to implant placement in their own office, or for staged surgical-implant care.",
  },
  {
    slug: "crowns-and-onlays",
    index: "04",
    title: "Ceramic Crowns & Onlays",
    shortTitle: "Crowns & Onlays",
    category: "Rehabilitation",
    feeSummary: "From $1,650",
    feeNote: "Per unit for bonded lithium disilicate onlays or custom-shaded ceramic crowns.",
    image: "/images/veridian/12-treat-crowns-onlays.webp",
    imageAlt: "Close-up of translucent hand-layered lithium disilicate ceramic restorations",
    lead: "Conservative adhesive ceramics engineered to reinforce structurally compromised teeth while preserving healthy enamel.",
    clinicalSummary:
      "Whenever intact enamel permits, Dr. Marchetti favors biomimetic ceramic onlays and partial-coverage restorations over aggressive full-crown preparations. Each restoration is optically scanned, milled or hand-layered by master ceramists, and bonded under rubber-dam isolation for long-term marginal integrity.",
    visits: "2 visits over 2–3 weeks",
    chairTime: "75 min preparation · 60 min adhesive delivery",
    longevity: "12–20+ years with sound hygiene and occlusal protection",
    anesthesia: "Local anesthesia",
    indications: [
      "Cracked posterior teeth with cuspal flexure or failing large amalgam/composite fillings",
      "Endodontically treated molars and premolars requiring cuspal coverage",
      "Replacement of discolored or open-margin crowns in the esthetic zone",
    ],
    protocolSteps: [
      {
        phase: "Structural Assessment & Shade Mapping",
        detail: "Cross-polarized photography and optical shade calibration with adjacent natural dentition.",
      },
      {
        phase: "Conservative Preparation & Digital Scan",
        detail: "Microscope-guided removal of decay and defective restorations, immediate dentin sealing, and intraoral scanning.",
      },
      {
        phase: "Isolated Adhesive Delivery",
        detail: "Try-in for marginal accuracy and proximal contact, followed by moisture-controlled resin cementation and occlusal refinement.",
      },
    ],
    aftercare: [
      "Normal diet after anesthesia wears off; avoid biting hard foreign objects.",
      "Use a custom nocturnal occlusal guard if nocturnal bruxism is present.",
      "Standard daily flossing and low-abrasion toothpaste to preserve ceramic glaze.",
    ],
    referringNotes:
      "Ideal for complex shade-matching anterior units, deep subgingival margins, or teeth requiring prosthodontic integration within a broader occlusal scheme.",
  },
  {
    slug: "worn-teeth",
    index: "05",
    title: "Worn & Eroded Dentition Rehabilitation",
    shortTitle: "Worn Teeth Rehab",
    category: "Rehabilitation",
    feeSummary: "Quoted after exam",
    feeNote: "Itemized phased fee schedule presented after mounted diagnostic models and occlusal analysis.",
    image: "/images/veridian/13-treat-worn-teeth.webp",
    imageAlt: "Diagnostic occlusal study model and ceramic rehabilitation planning for worn dentition",
    lead: "Additive prosthodontic reconstruction to restore lost vertical dimension, chewing comfort, and enamel proportions.",
    clinicalSummary:
      "Severe attrition from bruxism or acid erosion gradually shortens teeth, alters facial support, and strains the temporomandibular joints. Rather than treating teeth in isolation, we evaluate joint stability, airway factors, and neuromuscular balance before rebuilding the bite—first reversibly in trial mock-ups, then in durable layered ceramics.",
    visits: "4–7 visits over 2–4 months",
    chairTime: "60–120 min per restorative phase",
    longevity: "15–20+ years paired with protective nightguard therapy",
    anesthesia: "Local anesthesia; optional oral sedation for longer restorative sessions",
    indications: [
      "Flattened, chipped, or shortened anterior and posterior teeth from chronic grinding",
      "Acid erosion exposing dentin with thermal sensitivity",
      "Collapsed bite height causing jaw fatigue or frequent restoration fractures",
    ],
    protocolSteps: [
      {
        phase: "Mounted Diagnostic Records",
        detail: "Facebow transfer, centric relation bite records, full photographic series, and joint evaluation.",
      },
      {
        phase: "Additive Wax-Up & Intraoral Trial",
        detail: "Non-invasive mock-up placed directly over existing teeth so you can evaluate speech, comfort, and proportion.",
      },
      {
        phase: "Staged Ceramic Delivery",
        detail: "Conservative bonded onlays, palatal veneers, and crowns delivered in coordinated arch segments.",
      },
      {
        phase: "Occlusal Equilibration & Guard",
        detail: "Fine-tuned bite calibration and rigid acrylic nightguard fabrication to protect the rehabilitation.",
      },
    ],
    aftercare: [
      "Consistent nightly wear of the custom equilibrated occlusal splint.",
      "Coordination with medical providers if gastroesophageal reflux or sleep-disordered breathing contributes to wear.",
      "Annual bite check and polish at prosthodontic recall.",
    ],
    referringNotes:
      "We welcome referrals for generalized wear and vertical dimension loss. Referring dentists receive full diagnostic mounting summaries and are invited to remain involved in maintenance care.",
  },
  {
    slug: "implant-dentures",
    index: "06",
    title: "Implant-Retained Overdentures",
    shortTitle: "Implant Overdentures",
    category: "Implants",
    feeSummary: "From $9,800 / arch",
    feeNote: "Includes 2–4 implants, precision locator attachments, and custom-characterized acrylic or titanium-reinforced overdenture.",
    image: "/images/veridian/14-treat-implant-dentures.webp",
    imageAlt: "Precision titanium-reinforced implant overdenture with locator housings",
    lead: "Removable prostheses stabilized by two to four implants for confident mastication and straightforward hygiene.",
    clinicalSummary:
      "For patients who prefer a removable prosthesis that snaps securely into place—without denture adhesives or palate movement—implant-retained overdentures offer a dependable, cost-conscious alternative to fixed zirconia bridges. They are especially effective in the lower arch, where conventional dentures frequently lack stability.",
    visits: "4–5 visits over 3–4 months",
    chairTime: "60–90 min surgical · 45 min prosthetic visits",
    longevity: "Implants 15–25+ years; nylon retentive inserts refreshed every 12–18 months",
    anesthesia: "Local anesthesia or IV sedation",
    indications: [
      "Loose lower or upper complete dentures causing sore spots or speech difficulty",
      "Patients desiring simplified out-of-mouth cleaning access",
      "Anatomical lip-support needs best addressed by a flange-supported prosthesis",
    ],
    protocolSteps: [
      {
        phase: "CBCT & Denture Evaluation",
        detail: "Assessment of existing prosthesis esthetics, vertical dimension, and anterior bone volume.",
      },
      {
        phase: "Guided Implant Placement",
        detail: "Placement of 2–4 parallel implants; existing denture is relieved and soft-lined during healing.",
      },
      {
        phase: "Prosthetic Try-In & Attachment Pick-Up",
        detail: "Custom tooth arrangement verified for speech and facial balance, followed by precision locator housing integration.",
      },
    ],
    aftercare: [
      "Remove overdenture nightly to rest oral mucosa and clean both prosthesis and implant abutments.",
      "Brush titanium locator abutments gently twice daily with a soft nylon brush.",
      "Annual check to replace worn retention inserts and inspect tissue fit.",
    ],
    referringNotes:
      "We can place implants and attachments for your office to retrofit or fabricate the overdenture, or manage the complete surgical and prosthodontic sequence.",
  },
  {
    slug: "failing-implants",
    index: "07",
    title: "Failing Implant & Peri-Implantitis Care",
    shortTitle: "Failing Implants",
    category: "Revision",
    feeSummary: "Assessment $275",
    feeNote: "Comprehensive diagnostic exam and CBCT review; credited toward surgical or restorative revision care.",
    image: "/images/veridian/15-treat-failing-implants.webp",
    imageAlt: "Diagnostic inspection of implant fixture threads and peri-implant crestal architecture",
    lead: "Evidence-based diagnosis, decontamination, and revision surgery for bleeding, loose, or malpositioned implants.",
    clinicalSummary:
      "Implants placed years ago can develop peri-implant mucositis, crestal bone loss, fractured screws, or esthetic recession. Our dual-specialist team evaluates both biological and biomechanical causes—determining objectively whether an implant can be rescued through surface decontamination and regeneration, or safely explanted and replaced.",
    visits: "Diagnostic visit + staged revision as indicated",
    chairTime: "45 min diagnostic · 60–90 min intervention",
    longevity: "Dependent on defect morphology, occlusion, and maintenance adherence",
    anesthesia: "Local anesthesia with optional sedation",
    indications: [
      "Bleeding, suppuration, or swelling around an existing dental implant",
      "Loosening implant crowns, fractured abutment screws, or chipping porcelain",
      "Visible dark titanium threads or progressive radiographic bone loss",
    ],
    protocolSteps: [
      {
        phase: "Forensic Clinical & CBCT Audit",
        detail: "Identification of legacy implant system, assessment of cement remnants, occlusal overload, and 3D bone defect anatomy.",
      },
      {
        phase: "Biological Stabilization or Explantation",
        detail: "Non-surgical or surgical titanium surface decontamination and regenerative grafting—or reverse-torque atraumatic removal when prognosis is poor.",
      },
      {
        phase: "Biomechanical Correction",
        detail: "Screw-retained prosthetic redesign with cleanable emergence profiles to prevent recurrence.",
      },
    ],
    aftercare: [
      "3-to-4-month periodontal maintenance intervals during the first year post-stabilization.",
      "Targeted interdental hygiene tools calibrated to the revised abutment contour.",
      "Radiographic baseline at 6 and 12 months to verify crestal bone arrest.",
    ],
    referringNotes:
      "We accept second-opinion and complication referrals without judgment, providing a written prognostic report and clear options for both you and your patient.",
  },
];

export interface ClinicalCase {
  id: string;
  code: string;
  title: string;
  category: string;
  fee: string;
  duration: string;
  clinicians: string;
  diagnosticImage: string;
  definitiveImage: string;
  diagnosticLabel: string;
  definitiveLabel: string;
  presenting: string;
  protocol: string;
  outcome: string;
  metrics: { label: string; value: string }[];
}

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: "case-01",
    code: "Case 01",
    title: "Maxillary Full-Arch Zirconia Bridge",
    category: "Full-Arch Implantology",
    fee: "$26,800",
    duration: "5 months · 6 visits",
    clinicians: "Dr. Caldwell & Dr. Marchetti",
    diagnosticImage: "/images/veridian/16a-case01-full-arch-diagnostic.webp",
    definitiveImage: "/images/veridian/16b-case01-full-arch-definitive.webp",
    diagnosticLabel: "Diagnostic Plan",
    definitiveLabel: "Definitive Ceramic",
    presenting:
      "Failing upper multi-unit bridgework with secondary caries beneath abutment crowns and progressive posterior bone loss.",
    protocol:
      "Guided placement of six maxillary titanium implants with immediate screw-retained PMMA provisional, followed by a milled monolithic zirconia arch with subtle cervical characterization.",
    outcome:
      "Restored palate-free phonetics, stable bilateral chewing contacts, and cleanable convex tissue contours verified at 12-month follow-up.",
    metrics: [
      { label: "Implants", value: "6 Maxillary" },
      { label: "Material", value: "Monolithic Zirconia" },
      { label: "Illustrative Fee", value: "$26,800" },
    ],
  },
  {
    id: "case-02",
    code: "Case 02",
    title: "Single Anterior Central Incisor Implant",
    category: "Esthetic Implantology",
    fee: "$5,150",
    duration: "4.5 months · 4 visits",
    clinicians: "Dr. Caldwell & Dr. Marchetti",
    diagnosticImage: "/images/veridian/17a-case02-single-anterior-diagnostic.webp",
    definitiveImage: "/images/veridian/17b-case02-single-anterior-definitive.webp",
    diagnosticLabel: "Diagnostic Plan",
    definitiveLabel: "Definitive Ceramic",
    presenting:
      "Horizontal root fracture of tooth #9 following prior endodontic therapy, requiring atraumatic extraction and labial tissue preservation.",
    protocol:
      "Flapless extraction, immediate guided implant placement with connective tissue grafting, custom emergence provisionalization to sculpt the papilla, and screw-retained layered lithium disilicate crown.",
    outcome:
      "Symmetrical gingival zenith matching tooth #8 with natural incisal translucency and zero involvement of adjacent unrestored incisors.",
    metrics: [
      { label: "Site", value: "Tooth #9" },
      { label: "Material", value: "Layered Ceramic" },
      { label: "Illustrative Fee", value: "$5,150" },
    ],
  },
  {
    id: "case-03",
    code: "Case 03",
    title: "Worn Dentition Occlusal Rehabilitation",
    category: "Prosthodontics",
    fee: "$18,400",
    duration: "3.5 months · 5 visits",
    clinicians: "Dr. Elena Marchetti",
    diagnosticImage: "/images/veridian/18a-case03-worn-rehab-diagnostic.webp",
    definitiveImage: "/images/veridian/18b-case03-worn-rehab-definitive.webp",
    diagnosticLabel: "Diagnostic Plan",
    definitiveLabel: "Definitive Ceramic",
    presenting:
      "Generalized anterior and posterior attrition from nocturnal bruxism and dietary erosion, resulting in 3 mm loss of vertical dimension.",
    protocol:
      "Mounted diagnostic wax-up tested via reversible intraoral mock-up, followed by conservative bonded lithium disilicate onlays posteriorly and palatal/facial veneers anteriorly.",
    outcome:
      "Re-established canine guidance, eliminated dentin sensitivity, and preserved over 75% of remaining natural tooth structure.",
    metrics: [
      { label: "Units", value: "12 Bonded Ceramics" },
      { label: "Approach", value: "Additive Biomimetic" },
      { label: "Illustrative Fee", value: "$18,400" },
    ],
  },
  {
    id: "case-04",
    code: "Case 04",
    title: "Mandibular Two-Implant Overdenture",
    category: "Implant Overdentures",
    fee: "$9,800",
    duration: "3.5 months · 4 visits",
    clinicians: "Dr. Caldwell & Dr. Marchetti",
    diagnosticImage: "/images/veridian/19a-case04-overdenture-diagnostic.webp",
    definitiveImage: "/images/veridian/19b-case04-overdenture-definitive.webp",
    diagnosticLabel: "Diagnostic Plan",
    definitiveLabel: "Definitive Ceramic",
    presenting:
      "Long-standing unstable lower complete denture causing recurrent mucosal ulceration and difficulty chewing fibrous foods.",
    protocol:
      "Guided placement of two parallel anterior mandibular implants in dense symphyseal bone, paired with a titanium-reinforced overdenture on low-profile locator attachments.",
    outcome:
      "Immediate mechanical stability during mastication and speech while preserving effortless out-of-mouth daily hygiene.",
    metrics: [
      { label: "Implants", value: "2 Mandibular" },
      { label: "Retention", value: "Titanium Bar + Locator" },
      { label: "Illustrative Fee", value: "$9,800" },
    ],
  },
];

export interface Clinician {
  id: string;
  name: string;
  credentials: string;
  role: string;
  schedule: string;
  scheduleDays: number[]; // 1 = Mon ... 5 = Fri
  languages: string[];
  portrait: string;
  portraitAlt: string;
  shortBio: string;
  fullBio: string[];
  education: string[];
  boardAndAffiliations: string[];
  clinicalFocus: string[];
}

export const CLINICIANS: Clinician[] = [
  {
    id: "dr-caldwell",
    name: "Dr. Nathan Caldwell",
    credentials: "DDS, MD",
    role: "Oral & Maxillofacial Surgeon",
    schedule: "Monday, Tuesday, Thursday",
    scheduleDays: [1, 2, 4],
    languages: ["English", "Spanish"],
    portrait: "/images/veridian/06-dr-caldwell.webp",
    portraitAlt: "Portrait of Dr. Nathan Caldwell, DDS, MD, Oral & Maxillofacial Surgeon",
    shortBio:
      "Dual-degreed oral and maxillofacial surgeon specializing in 3D-guided implantology, alveolar reconstruction, and office-based IV sedation.",
    fullBio: [
      "Dr. Nathan Caldwell earned both his Doctor of Dental Surgery and Doctor of Medicine degrees before completing a six-year hospital residency in Oral and Maxillofacial Surgery. His surgical practice centers on prosthetically driven implant placement, complex bone and sinus grafting, and the careful management of compromised or failing implants.",
      "Working directly alongside Dr. Marchetti under one roof, Dr. Caldwell plans every fixture position from the final crown inward—minimizing surgical invasiveness while optimizing long-term crestal bone stability.",
    ],
    education: [
      "DDS — University of Texas Health Science Center at San Antonio",
      "MD — University of Texas Southwestern Medical Center",
      "Residency in Oral & Maxillofacial Surgery — Parkland Memorial Hospital",
    ],
    boardAndAffiliations: [
      "Diplomate, American Board of Oral and Maxillofacial Surgery",
      "Fellow, American Association of Oral and Maxillofacial Surgeons",
      "Academy of Osseointegration",
    ],
    clinicalFocus: [
      "3D CBCT-guided single & full-arch implant surgery",
      "Piezo-assisted sinus augmentation & ridge reconstruction",
      "Peri-implantitis revision & atraumatic explantation",
      "Office-based IV conscious sedation",
    ],
  },
  {
    id: "dr-marchetti",
    name: "Dr. Elena Marchetti",
    credentials: "DDS, MS",
    role: "Specialist Prosthodontist",
    schedule: "Tuesday, Wednesday, Friday",
    scheduleDays: [2, 3, 5],
    languages: ["English", "Italian"],
    portrait: "/images/veridian/07-dr-marchetti.webp",
    portraitAlt: "Portrait of Dr. Elena Marchetti, DDS, MS, Specialist Prosthodontist",
    shortBio:
      "Board-certified prosthodontist focused on full-arch zirconia bridges, worn dentition rehabilitation, and conservative adhesive ceramics.",
    fullBio: [
      "Dr. Elena Marchetti completed her prosthodontic specialty training and Master of Science in Biomaterials following dental school, with research centered on ceramic fracture mechanics and implant occlusion. She leads the diagnostic, restorative, and laboratory design phases at Veridian.",
      "Her approach emphasizes reversible trial phases—allowing patients to test speech, chewing comfort, and natural tooth proportions before any definitive ceramic is milled.",
    ],
    education: [
      "DDS — Columbia University College of Dental Medicine",
      "MS & Certificate in Prosthodontics — University of North Carolina at Chapel Hill",
      "Visiting Clinical Fellow — University of Bologna Department of Prosthodontics",
    ],
    boardAndAffiliations: [
      "Diplomate, American Board of Prosthodontics",
      "Fellow, American College of Prosthodontists",
      "International Team for Implantology (ITI)",
    ],
    clinicalFocus: [
      "Full-arch monolithic zirconia & titanium-ceramic bridges",
      "Additive rehabilitation of worn & eroded dentitions",
      "Anterior implant emergence & custom-shaded ceramics",
      "Occlusal equilibration & TMJ-conscious bite design",
    ],
  },
  {
    id: "claire-bennett",
    name: "Claire Bennett",
    credentials: "Treatment Coordinator",
    role: "Patient & Referring Practice Liaison",
    schedule: "Monday – Friday",
    scheduleDays: [1, 2, 3, 4, 5],
    languages: ["English"],
    portrait: "/images/veridian/08-claire-bennett.webp",
    portraitAlt: "Portrait of Claire Bennett, Treatment Coordinator at Veridian Dental & Implant Studio",
    shortBio:
      "Guides every patient through phased scheduling, itemized written fee plans, insurance documentation, and referring-dentist coordination.",
    fullBio: [
      "With twelve years in surgical and prosthodontic specialty practices, Claire serves as each patient's single point of continuity from first inquiry through definitive delivery. She prepares clear, itemized written fee schedules before any procedure is scheduled—ensuring there are no financial surprises.",
      "For referring general dentists and periodontists across Austin and Central Texas, Claire coordinates DICOM transfers, surgical timelines, and post-operative prosthetic reports.",
    ],
    education: [
      "B.S. Healthcare Administration — University of Texas at Austin",
      "Certified Dental Practice Management Specialist",
    ],
    boardAndAffiliations: [
      "American Association of Dental Office Management",
      "Texas Dental Practice Coordinators Network",
    ],
    clinicalFocus: [
      "Itemized USD fee schedules & 30 / 40 / 30 milestone planning",
      "Out-of-network PPO & HSA/FSA claim documentation",
      "Referring clinician case intake & DICOM transfer",
      "Sedation & post-operative recovery coordination",
    ],
  },
];

export const PATHWAY_COMPARISONS = [
  {
    id: "single-implant",
    label: "Single Implant",
    summary: "Ideal for replacing one missing or non-restorable tooth without altering adjacent enamel.",
    timeline: "14–18 weeks total",
    visits: "3–4 appointments",
    feeRange: "$4,200 – $5,600",
    material: "Grade-4 Titanium or Zirconia + Custom Ceramic Crown",
    sedation: "Local anesthesia (oral or IV optional)",
    maintenance: "Brush & floss like a natural tooth; routine hygiene",
    slug: "single-implants",
  },
  {
    id: "full-arch",
    label: "Full-Arch Bridge",
    summary: "Fixed, palate-free arch replacement anchored by 4–6 implants with a same-day fixed provisional.",
    timeline: "4–6 months total",
    visits: "5–6 appointments",
    feeRange: "$24,500 – $28,500 / arch",
    material: "Milled Monolithic Zirconia on Titanium Bases",
    sedation: "IV conscious sedation or general anesthesia",
    maintenance: "Water flosser daily; annual prosthodontic review",
    slug: "full-arch",
  },
  {
    id: "complex-restorative",
    label: "Complex Restorative",
    summary: "Additive rehabilitation for worn, eroded, or collapsed bites using bonded ceramics.",
    timeline: "2–4 months total",
    visits: "4–7 appointments",
    feeRange: "$12,000 – $24,000+ (case-specific)",
    material: "Hand-Layered Lithium Disilicate & Bonded Onlays",
    sedation: "Local anesthesia (oral sedation optional)",
    maintenance: "Custom nocturnal occlusal guard + annual bite check",
    slug: "worn-teeth",
  },
] as const;

export const PHASED_TIMELINE = [
  {
    step: "01",
    title: "Diagnostic Architecture",
    duration: "Visit 1 · 45–60 min",
    description:
      "Unhurried clinical examination, low-dose 3D CBCT scan, intraoral optical impressions, and an itemized written USD treatment plan before you leave.",
  },
  {
    step: "02",
    title: "Guided Surgical Foundation",
    duration: "Visit 2 · Precision Guided",
    description:
      "Prosthetically driven implant placement or site regeneration performed under your preferred comfort protocol, with immediate provisionalization where indicated.",
  },
  {
    step: "03",
    title: "Biological Integration & Prototype",
    duration: "Weeks 6–14 · Verification",
    description:
      "Undisturbed osseointegration paired with tissue-sculpting provisionals or trial mock-ups so phonetics, bite height, and esthetics are verified prior to milling.",
  },
  {
    step: "04",
    title: "Definitive Ceramic Delivery",
    duration: "Final Visit · Long-Term Care",
    description:
      "Custom-shaded ceramic or zirconia delivery torqued to specification, occlusal equilibration, and a documented maintenance schedule shared with your general dentist.",
  },
] as const;

export interface FeeScheduleRow {
  category: string;
  procedure: string;
  code: string;
  fee: string;
  notes: string;
}

export const FEE_SCHEDULE: FeeScheduleRow[] = [
  {
    category: "Diagnostics",
    procedure: "Specialist Consultation & Comprehensive Exam",
    code: "D0150 / D9310",
    fee: "$275",
    notes: "45–60 min with Dr. Caldwell or Dr. Marchetti; credited toward surgical care.",
  },
  {
    category: "Diagnostics",
    procedure: "3D Cone-Beam CT (CBCT) Scan & Volumetric Report",
    code: "D0367",
    fee: "$350",
    notes: "Low-dose dual-arch scan with surgical nerve and sinus mapping.",
  },
  {
    category: "Implantology",
    procedure: "Single Dental Implant (Fixture + Abutment + Crown)",
    code: "D6010 / D6057 / D6058",
    fee: "From $4,200",
    notes: "Complete restorative package including 3D surgical guide.",
  },
  {
    category: "Implantology",
    procedure: "Full-Arch Fixed Zirconia Implant Bridge",
    code: "D6114 / D6115",
    fee: "From $24,500 / arch",
    notes: "4–6 implants, fixed same-day provisional, and monolithic zirconia arch.",
  },
  {
    category: "Implantology",
    procedure: "Implant-Retained Overdenture (2–4 Implants)",
    code: "D6110 / D6111",
    fee: "From $9,800 / arch",
    notes: "Implants, locator attachments, and titanium-reinforced removable prosthesis.",
  },
  {
    category: "Surgical",
    procedure: "Alveolar Socket Preservation / Particulate Bone Graft",
    code: "D7953",
    fee: "From $950",
    notes: "Biocompatible graft matrix with resorbable collagen membrane.",
  },
  {
    category: "Surgical",
    procedure: "Sinus Floor Augmentation (Crestal or Lateral)",
    code: "D7951 / D7952",
    fee: "From $2,400",
    notes: "Piezo-assisted elevation with L-PRF biological membrane.",
  },
  {
    category: "Prosthodontics",
    procedure: "Bonded Ceramic Crown or Onlay",
    code: "D2740 / D2644",
    fee: "From $1,650",
    notes: "Custom-shaded lithium disilicate or layered zirconia under isolation.",
  },
  {
    category: "Comfort",
    procedure: "Oral Conscious Sedation / IV Sedation",
    code: "D9248 / D9222",
    fee: "$800 / $1,600",
    notes: "Continuous pulse oximetry, capnography, and dedicated recovery suite.",
  },
];

export const FEE_FAQS = [
  {
    question: "How is the $275 consultation fee handled if I proceed with treatment?",
    answer:
      "The $275 specialist consultation covers an unhurried 45-to-60-minute examination, clinical photography, and an itemized written treatment plan. If you proceed with surgical or implant care within 90 days, the full $275 is credited directly toward your Phase 1 milestone.",
  },
  {
    question: "How does the 30% / 40% / 30% phased payment structure work?",
    answer:
      "Rather than requesting full payment upfront, complex implant and restorative plans are divided across clinical milestones: 30% upon diagnostic approval and surgical scheduling, 40% on the day of surgical placement or restorative preparation, and the final 30% at definitive ceramic delivery.",
  },
  {
    question: "Do you accept dental insurance or HSA/FSA accounts?",
    answer:
      "Veridian operates as an unrestricted fee-for-service specialty studio so clinical decisions are never dictated by plan limitations. We gladly submit out-of-network PPO claims electronically on your behalf so reimbursements go directly to you, and we accept all HSA and FSA cards.",
  },
  {
    question: "Are laboratory fees and surgical guides included in quoted ranges?",
    answer:
      "Yes. Every written plan itemizes the surgical guide, implant fixture, custom abutment, master ceramist laboratory fee, and provisional restoration so you see the complete investment before any clinical step begins.",
  },
  {
    question: "Can my general dentist place the final crown if I come here for surgery?",
    answer:
      "Absolutely. Roughly half of our surgical patients are referred by Austin-area general dentists for implant placement or grafting alone. In those cases, you only pay Veridian for the surgical phase, and your general dentist bills separately for the final crown.",
  },
] as const;

export const ESTIMATOR_CONFIG = {
  perImplantFee: 2200,
  restorations: [
    {
      id: "single-crown",
      label: "Single Crown",
      price: 1650,
      detail: "Custom-shaded ceramic crown on titanium or zirconia abutment",
    },
    {
      id: "implant-bridge",
      label: "Implant Bridge",
      price: 4200,
      detail: "Multi-unit screw-retained ceramic bridge spanning adjacent sites",
    },
    {
      id: "full-arch-zirconia",
      label: "Full-Arch Zirconia",
      price: 14500,
      detail: "Milled monolithic zirconia arch with fixed provisional phase",
    },
  ],
  comfortOptions: [
    {
      id: "cbct-only",
      label: "3D CBCT",
      price: 350,
      detail: "Low-dose 3D volumetric scan + local anesthesia",
    },
    {
      id: "oral-sedation",
      label: "+ Oral Sedation",
      price: 800,
      detail: "3D CBCT + prescribed oral anxiolysis with monitoring",
    },
    {
      id: "iv-sedation",
      label: "+ IV Sedation",
      price: 1600,
      detail: "3D CBCT + titrated IV conscious sedation and recovery suite",
    },
  ],
} as const;
