/* =====================================================================
   SINGLE SOURCE OF TRUTH — edit this file to update the site AND the CV.
   Sources: portfolio site, LinkedIn and Google Scholar (Dec 2026).
   Photo lives in img/portrait.jpg.
   ===================================================================== */
window.PROFILE = {
  name: "Ifeoluwa Oladeji",
  handle: "ifeoluwa",
  title: "Research Software Engineer · Medical Imaging AI",
  tagline: "// imaging informatics · DICOM/PACS · lightweight medical AI · full-stack web",
  affiliation: "Medical Artificial Intelligence Laboratory (MAI Lab)",
  affiliationUrl: "https://mailab.io",
  location: "Lagos, Nigeria",
  photo: "img/portrait.jpg", // leave empty to show initials
  bio: [
    "I build the software that lets medical imaging AI leave the lab and work in real hospitals. At the Medical Artificial Intelligence Laboratory I work across the whole stack: PACS and DICOM integration, reporting and viewing tools, GPU research infrastructure, and the lightweight deep-learning models that have to run on the hardware African hospitals actually have.",
    "I came to engineering from the life sciences: a B.Tech in Medical Physiology at LAUTECH gave me a grounding in neurophysiology, neuroanatomy and biostatistics that now informs my work in neuroimaging and medical imaging AI. In 2026 I graduated from SIIM's National Imaging Informatics Course.",
    "My focus is shaped by African healthcare realities: constrained hardware, limited connectivity, data sovereignty and the need for strong local capacity. Build locally, integrate thoughtfully, measure what matters. Outside research I design and ship websites, automations and custom web applications for clients."
  ],
  roles: [
    { label: "Research Software Engineer — MAI Lab", url: "https://mailab.io" },
    { label: "Builder — Haske clinical imaging platform", url: "https://www.haske.online/" }
  ],
  links: {
    email: "ifeoladeji619@gmail.com",
    scholar: "https://scholar.google.com/citations?user=GmkM7esAAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/ifeoluwa-oladeji/",
    github: "https://github.com/ifeoluwaoladeji",
    x: "https://x.com/dr_ifskid",
    portfolio: "https://ifeoluwa-oladeji-portfolio.pages.dev/"
  },
  interests: ["Medical imaging AI", "Imaging informatics", "DICOM / PACS", "Brain tumour segmentation", "Low-resource deep learning", "Research software & HPC", "Full-stack web development", "Workflow automation"],

  scholar: {
    citations: 884, hIndex: 12, i10: 15, asOf: "Dec 2026",
    perYear: { 2021: 7, 2022: 33, 2023: 68, 2024: 141, 2025: 274, 2026: 349 }
  },

  news: [
    { date: "Dec 2026", text: "Released <a href='https://github.com/ifeoluwaoladeji/orthanc-mcp'>orthanc-mcp</a>, an open-source MCP server that connects AI assistants to Orthanc PACS, with PHI redaction on by default." },
    { date: "Oct 2026", text: "Speaking at the <a href='https://www.meetup.com/python-users-nigeria-meetup/events/316825700/'>Python Nigeria Lagos Meetup</a> on building medical AI with limited compute." },
    { date: "2026", text: "Co-led a workshop at the <a href='https://www.linkedin.com/posts/ifeoluwa-oladeji_deeplearningindaba-dli2026-healthtech-activity-7495174576113532928-7K3F'>Deep Learning Indaba 2026</a> on lightweight brain tumour segmentation for low-resource systems." },
    { date: "2026", text: "<em>WebMRIQC</em>, a web-based MRI quality assessment tool for resource-constrained settings, released as an arXiv preprint." },
    { date: "2026", text: "<em>Lightweight 3D U-Net for Brain Tumor Segmentation on CPUs</em> published at the MICCAI workshop on Medical Image Computing in Resource Constrained Settings." },
    { date: "2026", text: "Built the platform for <a href='https://africainai.mailab.io/'>Africa in AI 2026</a>: submissions, speakers, schedules and global participation." }
  ],

  /* From LinkedIn (Dec 2026). cvOnly:true = shown on the master CV but not the website. */
  experience: [
    { start: "Oct 2025", end: "Present", role: "Software Engineer / Research Scientist", org: "Medical Artificial Intelligence Laboratory (MAI Lab)", orgUrl: "https://mailab.io", place: "Lagos, Nigeria · Contract",
      bullets: [
        "Develop research software and AI-enabled systems for medical imaging, neuroimaging, digital health and computational healthcare.",
        "Build Python/FastAPI APIs for AI inference, medical-image processing, data services and healthcare workflow integration.",
        "Develop and maintain DICOM/PACS workflows with Orthanc, OHIF and pydicom for image storage, retrieval, visualisation and downstream AI processing.",
        "Work with MRI, CT, PET and X-ray data for preprocessing, quality control, segmentation, prediction and AI-assisted reporting.",
        "Integrate deep-learning models into deployable healthcare applications, including GPU-hosted inference and clinical imaging workflows.",
        "Build and administer Linux research environments (NeurON): JupyterHub workspaces, Docker services, Nginx reverse proxies and secure remote access.",
        "Contribute to brain-age modelling and 3D brain-tumour segmentation research; supported deployments reporting 1,755+ medical images."
      ] },
    { start: "Apr 2025", end: "Present", role: "Research Intern", org: "Medical Artificial Intelligence Laboratory (MAI Lab)", orgUrl: "https://mailab.io", place: "Hybrid",
      bullets: [
        "Researched software engineering, AI, ML and data science applications in the Nigerian healthcare sector.",
        "Collaborated on AI solutions to improve healthcare services in Nigeria.",
        "Analysed and implemented AI algorithms to enhance medical imaging processes and patient care outcomes."
      ] },
    { start: "2023", end: "Present", role: "Freelance Web Developer & Automation Engineer", org: "Independent", orgUrl: "https://ifeoluwa-oladeji-portfolio.pages.dev/", place: "Remote",
      bullets: [
        "Design, build and deploy websites, e-commerce stores and custom web applications end to end (6+ live and in-progress sites).",
        "Deliver automations and integrations: forms, WhatsApp flows, email alerts, bookings, payments, APIs and dashboards."
      ] },
    { start: "Nov 2024", end: "Present", role: "Operations Manager", org: "Computer College Plus", orgUrl: "", place: "Lagos, Nigeria · Hybrid", bullets: [] },
    { start: "Sep 2024", end: "Jan 2025", role: "Data Analyst Tutor", org: "Computer College Plus", orgUrl: "", place: "Ketu, Lagos · Contract", bullets: [] },
    { start: "Feb 2024", end: "Apr 2025", role: "Data Science Intern", org: "CodarHQ", orgUrl: "", place: "Internship", bullets: [] },
    { start: "Jul 2022", end: "Oct 2024", role: "Fitness Professional", org: "Active Body And Mind", orgUrl: "", place: "Ogbomosho, Oyo State · Part-time", bullets: [], cvOnly: true },
    { start: "May 2020", end: "Oct 2020", role: "Student Intern", org: "Active Body And Mind Fitness", orgUrl: "", place: "Ogbomosho, Oyo State", bullets: ["Fitness instruction, massage therapy and ECG."], cvOnly: true }
  ],

  education: [
    { start: "2016", end: "2021", degree: "B.Tech, Medical Physiology", org: "Ladoke Akintola University of Technology (LAUTECH)",
      note: "Coursework: neurophysiology, neuroanatomy, biostatistics, medical physics, clinical physiology, psychophysiology, endocrinology, research methods." }
  ],
  training: [
    { start: "Feb 2024", end: "Mar 2025", degree: "Data Science", org: "CodarHQ" },
    { start: "Jul 2024", end: "Oct 2024", degree: "Data Analysis", org: "Utiva" },
    { start: "Aug 2024", end: "Sep 2024", degree: "Virtual Assistant", org: "ALX Academy" },
    { start: "Jan 2023", end: "Jul 2023", degree: "Data Science (Python, ML, data visualisation, Power BI)", org: "SQI College of ICT" }
  ],

  certifications: [
    { date: "Jul 2026", title: "National Imaging Informatics Course (NIIC) Graduate", org: "Society for Imaging Informatics in Medicine (SIIM)" },
    { date: "Aug 2025", title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", org: "Oracle" },
    { date: "Mar 2025", title: "TCPS 2: Ethical Conduct for Research Involving Humans", org: "Panel on Research Ethics (Canada)" },
    { date: "Mar 2025", title: "Nigerian National Code for Health Research Ethics", org: "CITI Program" },
    { date: "Jun 2023", title: "Frontend Web Development with React JS & JavaScript", org: "DevTown" },
    { date: "Sep 2020", title: "Science of Exercise", org: "University of Colorado Boulder (Coursera)" },
    { date: "Aug 2020", title: "The Addicted Brain", org: "Emory University (Coursera)" },
    { date: "Aug 2020", title: "Understanding Obesity", org: "Coursera" },
    { date: "2020", title: "Psychological First Aid", org: "Coursera" },
    { date: "Oct 2019", title: "Global Leadership Summit, Rochester, NY — Certificate of Participation", org: "Developer Student Club" }
  ],

  projects: [
    { name: "Haske", kind: "Healthcare platform", url: "https://www.haske.online/", desc: "Clinical imaging experience connecting PACS, reporting, viewing and AI-assisted workflows." },
    { name: "NeurON", kind: "Research infrastructure", url: "https://neuron.mailab.io/", desc: "Product interface for GPU-enabled neuroimaging research and collaborative HPC access." },
    { name: "WebMRIQC", kind: "Research software", url: "https://webmriqc.mailab.io/", desc: "MRIQC in the browser: MRI image-quality assessment without a local workstation." },
    { name: "orthanc-mcp", kind: "Open source · agentic AI", url: "https://github.com/ifeoluwaoladeji/orthanc-mcp", desc: "MCP server that lets AI assistants search, inspect and preview studies in an Orthanc PACS. Read-only and PHI-redacted by default." },
    { name: "Lightweight brain tumour segmentation (CPU)", kind: "Research · BraTS-Africa", url: "https://www.linkedin.com/posts/ifeoluwa-oladeji_deeplearningindaba-dli2026-healthtech-activity-7495174576113532928-7K3F", desc: "Lightweight 3D U-Net segmentation of volumetric MRI for low-resource computing; became a Deep Learning Indaba 2026 workshop." },
    { name: "Brain tumour detector (YOLO)", kind: "Research · computer vision", url: "https://github.com/ifeoluwaoladeji", desc: "Deep-learning workflow using YOLO to detect brain tumours in medical images." },
    { name: "Africa in AI 2026", kind: "Event & research", url: "https://africainai.mailab.io/", desc: "Editorial workshop platform for research submissions, speakers, schedules and participation." },
    { name: "The Quiet Social", kind: "Community platform", url: "https://the-quiet-social.pages.dev/", desc: "A calm, people-first social concept." },
    { name: "TopCruz Luxury", kind: "E-commerce · in progress", url: "https://topcruz-luxury.haskemailab.chatgpt.site/", desc: "Premium menswear and footwear storefront." },
    { name: "A Birthday Story", kind: "Celebration experience", url: "https://fakay2026.pages.dev/", desc: "Immersive, photo-led digital keepsake for birthdays, weddings and anniversaries." }
  ],

  talks: [
    { date: "Oct 2026", title: "Building medical AI with limited compute", venue: "Python Nigeria Lagos Meetup", role: "Speaker (with Juwon Adegite)", url: "https://www.meetup.com/python-users-nigeria-meetup/events/316825700/" },
    { date: "2026", title: "Lightweight brain tumor segmentation on low-resource systems", venue: "Deep Learning Indaba 2026", role: "Workshop co-lead (with Aondona Iorumbur)", url: "https://www.linkedin.com/posts/ifeoluwa-oladeji_deeplearningindaba-dli2026-healthtech-activity-7495174576113532928-7K3F" }
  ],

  skills: {
    "Medical imaging": ["DICOM", "PACS", "Orthanc", "OHIF", "pydicom", "FHIR", "Imaging informatics", "MRIQC", "MRI / CT / PET / X-ray", "Neuroimaging"],
    "AI / ML": ["Python", "Deep learning", "Agentic AI & MCP", "CNNs", "3D U-Net segmentation", "YOLO detection", "GPU-hosted inference", "Data science"],
    "Web & backend": ["FastAPI", "API development", "React", "JavaScript", "HTML5", "Tailwind CSS", "Bootstrap", "PostgreSQL"],
    "Infrastructure": ["Linux", "Docker", "Nginx", "JupyterHub", "GPU / HPC platforms", "Workflow automation"],
    "Science": ["Medical physiology", "Computational neuroscience", "Biostatistics", "Research ethics"]
  },

  awards: [
    // TODO add awards, grants, fellowships, e.g. { year: "2025", title: "...", org: "..." }
  ]
};

/* Publications as listed on Google Scholar (Dec 2026).
   mine:true  = "I Oladeji" is visible in the author list Scholar shows.
   mine:false = Scholar truncates the author list ("…"), so authorship could
                not be confirmed automatically — PLEASE CHECK each one and
                delete any you are not an author on.
   Exact duplicates and mis-parsed Scholar entries were removed. */
window.PUBS = [
  { t: "WebMRIQC: A Web-Based Implementation of MRIQC for Accessible MRI Image Quality Assessment in Resource-Constrained Settings", a: "P Nkwam, I Oladeji, S Zurakat-Aderibigbe, J Cakmak, H Aduluwa, …", v: "arXiv preprint arXiv:2609.24014", y: 2026, c: 0, type: "preprint", mine: true },
  { t: "Lightweight 3D U-Net for Brain Tumor Segmentation on CPUs: Enabling Deep Learning in Low-Resource Environments", a: "AB Oladele, R Confidence, D Zhang, C Umoren, AM Iorumbur, I Oladeji, …", v: "MICCAI Workshop on Medical Image Computing in Resource Constrained Settings", y: 2026, c: 1, type: "conference", mine: true },
  { t: "Translating Imaging-based Brain Age Models for Predicting Accelerated Brain Ageing in African Populations: A Pilot Study on a Nigerian Cohort", a: "T Olusuyi, J Cakmak, O Soula, C Raymond, R Rajabli, C Umoren, …", v: "", y: 2026, c: 0, type: "journal", mine: false },
  { t: "HDDPM: Heteroscedastic Denoising Diffusion Probabilistic Model for Quantitative Low-Count Brain PET Recovery", a: "R Confidence, UC Anazodo", v: "arXiv preprint arXiv:2606.28513", y: 2026, c: 0, type: "preprint", mine: false },
  { t: "Brain tumor segmentation in Sub-Saharan Africa patient population: The BraTS-Africa challenge", a: "M Adewole, JD Rudie, A Gbadamosi, D Zhang, C Raymond, O Toyobo, …", v: "Neuro-Oncology Advances 8 (1), vdag082", y: 2026, c: 10, type: "journal", mine: false },
  { t: "Deep ensemble approach for enhancing brain tumor segmentation in resource-limited settings", a: "J Fadugba, I Lieberman, O Ajayi, M Osman, SO Akinola, T Mutsvangwa, …", v: "MICCAI Workshop on Medical Image Computing in Resource Constrained Settings", y: 2026, c: 9, type: "conference", mine: false },
  { t: "Resource-Efficient Glioma Segmentation on Sub-Saharan MRI", a: "F Sidume, O Soula, JM Wacira, YF Zhu, AR Muhammad, A Zeraii, …", v: "MICCAI Workshop on Medical Image Computing in Resource Constrained Settings", y: 2026, c: 4, type: "conference", mine: false },
  { t: "Empowering Medical Equipment Sustainability in Low-Resource Settings: An AI-Powered Diagnostic and Support Platform for Biomedical Technicians", a: "BL Atabonfack, AT Issah, MHA Baaki, C Ingabire, T Olusuyi, M Adewole, …", v: "MICCAI Workshop on Medical Image Computing in Resource Constrained Settings", y: 2026, c: 3, type: "conference", mine: false },
  { t: "SharpXR: Structure-Aware Denoising for Pediatric Chest X-Rays", a: "I Abolade, E Idoko, S Odelola, P Omoigui, A Adebanwo, A Iorumbur, …", v: "MICCAI Workshop on Medical Image Computing in Resource Constrained Settings", y: 2026, c: 1, type: "conference", mine: false },
  { t: "The BraTS-Africa dataset: expanding the brain tumor segmentation data to capture African populations", a: "M Adewole, JD Rudie, A Gbadamosi, D Zhang, C Raymond, …", v: "Radiology: Artificial Intelligence 7 (4), e240528", y: 2025, c: 65, type: "journal", mine: false },
  { t: "How We Won BraTS-SSA 2025: Brain Tumor Segmentation in the Sub-Saharan African Population Using Segmentation-Aware Data Augmentation and Model Ensembling", a: "CT Ankomah, LE Ayivor, I Nyame, L Wambo, PY Bonsu, AM Iorumbur, …", v: "MICCAI 2025 (BraTS-SSA)", y: 2025, c: 6, type: "conference", mine: false },
  { t: "Bridging the Gap: A Community Driven and AI-Enabled Approach to Early Breast Cancer Detection in Black African Women", a: "A Emegoakor, C Raymond, Y Gbadamosi, R Malumba, C Umoren, …", v: "Deep Breast Workshop on AI and Imaging for Diagnostic and Treatment", y: 2025, c: 5, type: "conference", mine: false },
  { t: "Mapping Neuroimaging Capacity in Africa", a: "C Umoren, M Adewole, A Oladele, O Oyeniran, U Anazodo", v: "Alzheimer's & Dementia 21, e108454", y: 2025, c: 1, type: "abstract", mine: false },
  { t: "Training Beyond Convergence: Grokking nnU-Net for Glioma Segmentation in Sub-Saharan MRI", a: "M Barakat, O Salah, A Yasser, M Ahmed, Z Arief, W Khan, D Zhang, …", v: "MICCAI 2025", y: 2025, c: 1, type: "conference", mine: false },
  { t: "Towards Reproducible and Resource-Efficient Perfusion Imaging Analysis for African Dementia Imaging Research", a: "C Tham, H Aduluwa, E Draper, J Cakmak, A Fajardo, O Akinwale, …", v: "Alzheimer's & Dementia 21 (Suppl 2), e104135", y: 2025, c: 0, type: "abstract", mine: false },
  { t: "Reproducible Neuroimaging Analysis Pipelines for Dementia Research in Resource-Limited Settings: Experience with fMRI Processing and Analysis", a: "P Nkwam, E Draper, J Cakmak, A Fajardo, K Kanagasabai, C Tham, …", v: "Alzheimer's & Dementia 21, e104116", y: 2025, c: 0, type: "abstract", mine: false },
  { t: "Domain-Adaptive Transformer for Data-Efficient Glioma Segmentation in Sub-Saharan MRI", a: "I Abolade, A Udo, A Ojo, A Oyetunji, H Ajigbotosho, A Iorumbur, …", v: "arXiv preprint arXiv:2511.02928", y: 2025, c: 0, type: "preprint", mine: false },
  { t: "SenTumorNet: A Lightweight 3D U-Net Model for Brain Tumor Segmentation in Sub-Saharan African MRI Data", a: "PS Wane, A Balde, G Mbatchou, DD Okalas Ossami, M Dione, D Khoule, …", v: "MICCAI 2025", y: 2025, c: 0, type: "conference", mine: false },
  { t: "Reassessing Glioma Segmentation Strategies: nnU-Net as a Strong Baseline on Limited Sub-Saharan MRI Data", a: "U Lowami, AB Stephen, C Raymond, D Zhang, M Adewole, UC Anazodo, …", v: "MICCAI 2025", y: 2025, c: 0, type: "conference", mine: false },
  { t: "MAPS-Glioma: Modality-Specific Augmentation and Tissue-Adaptive Postprocessing for Robust Glioma Segmentation in Resource-Limited Settings", a: "AB Oladele, H Machibya, M Kaoneka, F Lyimo, D Hoza, I Kafumu, …", v: "MICCAI 2025", y: 2025, c: 0, type: "conference", mine: false },
  { t: "BRAIN-CATS: Brain Tumour Reliability-Aware Imaging with Neural Networks Using Calibration-Aware Training and Segmentation", a: "A Mohammed, ZM Aminu, U Ibrahim, AS Damo, T Barfoot, A Hammers, …", v: "MICCAI 2025", y: 2025, c: 0, type: "conference", mine: false },
  { t: "TerangaNet: An Optimized 3D U-Net for Brain Tumor Segmentation in Sub-Saharan African MRI Volumes", a: "K Faye, A Balde, RB Diatta, AW Soumare, P Ka, M Dia, K Sow, DM Gaye, …", v: "MICCAI 2025", y: 2025, c: 0, type: "conference", mine: false },
  { t: "Deep generative adversarial reinforcement learning for semi-supervised segmentation of low-contrast and small objects in medical images", a: "C Xu, T Zhang, D Zhang, D Zhang, J Han", v: "IEEE Transactions on Medical Imaging 43 (9), 3072–3084", y: 2024, c: 57, type: "journal", mine: false },
  { t: "Parameter-efficient fine-tuning for improved convolutional baseline for brain tumor segmentation in Sub-Saharan Africa adult glioma dataset", a: "B Adhikari, P Kulung, J Bohaju, LK Poudel, C Raymond, D Zhang, …", v: "MICCAI 2024", y: 2024, c: 10, type: "conference", mine: false },
  { t: "Self-supervised anatomical continuity enhancement network for 7T SWI synthesis from 3T SWI", a: "D Zhang, C Duan, U Anazodo, ZJ Wang, X Lou", v: "Medical Image Analysis 95, 103184", y: 2024, c: 10, type: "journal", mine: false },
  { t: "SMART-PET: a self-similarity-aware generative adversarial framework for reconstructing low-count [18F]-FDG-PET brain imaging", a: "C Raymond, D Zhang, J Cabello, L Liu, P Moyaert, JG Burneo, MO Dada, …", v: "Frontiers in Nuclear Medicine 4, 1469490", y: 2024, c: 7, type: "journal", mine: false },
  { t: "Generative Style Transfer for MR Image Segmentation: A Case of Glioma Segmentation in Sub-Saharan Africa", a: "R Chepchirchir, J Sunday, R Confidence, D Zhang, T Chaudhry, …", v: "MICCAI Meets Africa Workshop, 110–123", y: 2024, c: 4, type: "conference", mine: false },
  { t: "Optimized brain tumor segmentation for resource constrained settings: VGG-infused U-net approach", a: "MZ Degu, C Raymond, D Zhang, A Saleh, UC Anazodo, GL Simegn", v: "MICCAI Meets Africa Workshop, 14–23", y: 2024, c: 2, type: "conference", mine: false },
  { t: "Self-Similarity Awareness in PET Image Denoising: A Quantitative Evaluation of SMART-PET Framework for [18F]-FDG-PET Image Denoising", a: "C Raymond, D Zhang, L Liu, P Moyaert, J Burneo, M Dada, J Hicks, …", v: "Journal of Nuclear Medicine 65 (suppl. 2), 242096", y: 2024, c: 1, type: "abstract", mine: false },
  { t: "The brain tumor segmentation (BraTS) challenge 2023: Glioma segmentation in sub-Saharan Africa patient population (BraTS-Africa)", a: "M Adewole, JD Rudie, A Gbadamosi, O Toyobo, C Raymond, D Zhang, …", v: "arXiv:2305.19369", y: 2023, c: 242, type: "preprint", mine: false },
  { t: "Generative adversarial network–based noncontrast CT angiography for aorta and carotid arteries", a: "J Lyu, Y Fu, M Yang, Y Xiong, Q Duan, C Duan, X Wang, X Xing, D Zhang, …", v: "Radiology 309 (2), e230681", y: 2023, c: 108, type: "journal", mine: false },
  { t: "Dual uncertainty-guided mixing consistency for semi-supervised 3D medical image segmentation", a: "C Xu, Y Yang, Z Xia, B Wang, D Zhang, Y Zhang, S Zhao", v: "IEEE Transactions on Big Data 9 (4), 1156–1170", y: 2023, c: 51, type: "journal", mine: false },
  { t: "Spatiotemporal knowledge teacher–student reinforcement learning to detect liver tumors without contrast agents", a: "C Xu, Y Song, D Zhang, LK Bittencourt, SH Tirumani, S Li", v: "Medical Image Analysis 90, 102980", y: 2023, c: 18, type: "journal", mine: false },
  { t: "Towards SAMBA: segment anything model for brain tumor segmentation in sub-Saharan African populations", a: "M Barakat, N Magdy, JG William, E Phiri, R Confidence, D Zhang, …", v: "BrainLes / CrossMoDA, MICCAI 2023", y: 2023, c: 15, type: "conference", mine: false },
  { t: "Heuristic multi-modal integration framework for liver tumor detection from multi-modal non-enhanced MRIs", a: "D Zhang, C Xu, S Li", v: "Expert Systems with Applications 221, 119782", y: 2023, c: 13, type: "journal", mine: false },
  { t: "Bridging the gap: generalising state-of-the-art U-Net models to sub-Saharan African populations", a: "AR Amod, A Smith, P Joubert, C Raymond, D Zhang, UC Anazodo, …", v: "BrainLes / CrossMoDA, MICCAI 2023", y: 2023, c: 9, type: "conference", mine: false },
  { t: "BMAnet: Boundary mining with adversarial learning for semi-supervised 2D myocardial infarction segmentation", a: "C Xu, Y Wang, D Zhang, L Han, Y Zhang, J Chen, S Li", v: "IEEE Journal of Biomedical and Health Informatics 27 (1), 87–96", y: 2022, c: 50, type: "journal", mine: false },
  { t: "Stroke lesion segmentation from low-quality and few-shot MRIs via similarity-weighted self-ensembling framework", a: "D Zhang, R Confidence, U Anazodo", v: "MICCAI 2022", y: 2022, c: 36, type: "conference", mine: false },
  { t: "Weakly-supervised teacher-student network for liver tumor segmentation from non-enhanced images", a: "D Zhang, B Chen, J Chong, S Li", v: "Medical Image Analysis 70, 102005", y: 2021, c: 74, type: "journal", mine: false },
  { t: "Synthesis of gadolinium-enhanced liver tumors on nonenhanced liver MR images using pixel-level graph reinforcement learning", a: "C Xu, D Zhang, J Chong, B Chen, S Li", v: "Medical Image Analysis 69, 101976", y: 2021, c: 62, type: "journal", mine: false }
];
