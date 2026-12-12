const newsItems = [
  {
    title: "Cathal Seoighe leads AIM2ACT, a new MSCA COFUND doctoral programme at the University of Galway",
    date: "2026-12-12",
    summary: "AIM2ACT (AI and Modelling to Accelerate Cellular Therapeutics), led by Prof. Cathal Seoighe at the University of Galway, was selected in the Horizon Europe 2026 MSCA COFUND call. It will train 30 doctoral candidates in AI and computational modelling for advanced cellular therapies, from September 2027.",
    image: "/assets/images/aim2act-galway-2026.webp",
    link: "/news/aim2act-galway-msca-cofund/"
  },
  {
    title: "Maria Doyle co-leads BITS, a new project making Bioconductor training easier to find",
    date: "2026-12-12",
    summary: "BITS (Bioconductor into TeSS and Beyond), led by Phil Reed (ELIXIR-UK), will automate how Bioconductor training is collected into TeSS. ELIXIR Ireland's Maria Doyle (UL) is International Project Co-Lead. The kick-off is online on Monday 14 December.",
    image: "/assets/images/bits-bioconductor-tess.svg",
    link: "/news/bits-bioconductor-tess/"
  },
  {
    title: "Mapping bioinformatics software development expertise in Ireland",
    date: "2026-12-09",
    summary: "Launched at VIBE 2026, a new ELIXIR Ireland survey maps who builds and maintains reusable bioinformatics software, packages, pipelines and workflows across Ireland. It takes 3 to 5 minutes and closes Friday 22 January 2027.",
    image: "/assets/images/bioinformatics-software-expertise-survey.svg",
    link: "/news/bioinformatics-software-expertise-survey/"
  },
  {
    title: "FE-EOSC.IE advances Ireland's journey towards the EOSC Federation",
    date: "2026-11-30",
    summary: "The EOSC Gravity funded FE-EOSC.IE project has delivered a Project Charter for a candidate Irish EOSC Node, with ELIXIR Ireland leading the charter use cases. Story by Gavin Farrell (ELIXIR Ireland, UL), published by the EOSC Association.",
    image: "/assets/images/fe-eosc-ie-federation-2026.webp",
    link: "/news/fe-eosc-ie-eosc-federation/"
  },
  {
    title: "DCU hosts VIBE 2026, the all-island bioinformatics meeting",
    date: "2026-12-05",
    summary: "Dublin City University hosted VIBE 2026 on 3 December, organised by new ELIXIR Ireland Management Board member Daniel Murphy. ELIXIR Ireland sponsored the keynote by Prof. Mary J. O'Connell.",
    image: "/assets/images/vibe-2026-dcu-banner.webp",
    link: "/news/vibe-2026-dcu/"
  },
  {
    title: "Watch: ELIXIR Ireland onboarding session, welcoming five new member institutes",
    date: "2026-10-25",
    summary: "The recording of our 22 October onboarding session is online: an introduction to VIBE, ELIXIR Europe and ELIXIR Ireland. It also welcomes Dublin City University (DCU), Munster Technological University (MTU), South East Technological University (SETU), Trinity College Dublin (TCD) and Technological University Dublin (TU Dublin), as ELIXIR Ireland grows to ten member institutes. Meet the new Management Board members.",
    image: "/assets/images/new-member-institutes-2026.webp",
    link: "/news/new-member-institutes-management-board-2026/"
  },
  {
    title: "Abstract submissions open for the 2027 All-Island Cancer Data Forum",
    date: "2026-10-22",
    summary: "Abstract submissions are open for oral and poster presentations at the 3rd All-Island Cancer Data Forum, 18–19 January 2027 at the University of Limerick (UL). Researchers, clinicians, data scientists, policymakers and patient advocates are invited to submit on health data and interoperability, EHDS/OMOP readiness, precision oncology, AI and real-world evidence, clinical research and patient-centred cancer care. Deadline: 2 December 2026.",
    image: "/assets/images/all-island-cancer-data-forum-2027.webp",
    link: "https://app.oxfordabstracts.com/stages/77261/submitter"
  },
  {
    title: "ELIXIR Federated Human Data Community meets in Dublin",
    date: "2026-10-13",
    summary: "Trinity College Dublin hosted the 2026 ELIXIR Federated Human Data Community meeting on 8–9 October, with Máire Ní Leathlobhair (TCD) as local host and support from ELIXIR Ireland colleagues at the University of Limerick (UL) and the ELIXIR Hub. It took place in the same week as the final GDI General Assembly in Dublin.",
    image: "/assets/images/fhd-community-meeting-dublin-2026.jpg",
    link: "/news/fhd-community-meeting-dublin-2026/"
  },
  {
    title: "Watch: a new introduction to ELIXIR",
    date: "2026-10-12",
    summary: "ELIXIR Europe has released a new short video introducing Europe's life science data infrastructure. People from across ELIXIR explain how it connects data, resources and expertise to accelerate research and cross-border collaboration.",
    image: "/assets/images/elixir-intro-video-2026.jpg",
    link: "/news/elixir-introduction-video-2026/"
  },
  {
    title: "Final GDI General Assembly held in Dublin",
    date: "2026-10-12",
    summary: "The European Genomic Data Infrastructure (GDI) project held its final General Assembly in Dublin. Partners reflected on the past year, the 1+ Million Genomes infrastructure deployment pillar demonstrated national deployment and connectivity, and each node country presented its progress and aims to March 2027.",
    image: "/assets/images/gdi-general-assembly-dublin-2026.jpg",
    link: "/news/gdi-final-general-assembly-dublin-2026/"
  },
  {
    title: "Building EOSC Ireland: Lessons from European EOSC Nodes",
    date: "2026-09-07",
    summary: "A new EOSC Ireland report captures lessons from visits to six established European EOSC Nodes: the EOSC EU Node, EOSC Poland, SURF (Netherlands), EOSC Finland, PaNOSC and LS Connect. It covers architecture and AAI, service catalogues, governance, funding and sustainability, sensitive data, and community engagement. ELIXIR Ireland contributed to the report through involved project members.",
    image: "/assets/images/eosc-ie-lessons-european-nodes.svg",
    link: "https://eosc.ie/lessons-from-european-eosc-nodes/"
  },
  {
    title: "EOSC Ireland Service Provider Readiness Survey now open",
    date: "2026-09-08",
    summary: "EOSC Ireland is mapping the national research service landscape. If you run an operational research service in Ireland (data, compute, software, storage or training, in any domain), the ~15-minute survey closes Friday 30 October (deadline extended). ELIXIR Ireland leads WP4 on connecting Irish services to the EOSC Federation.",
    image: "/assets/images/eosc-ie-sp-survey-2026.webp",
    link: "/news/eosc-ireland-service-provider-survey/"
  },
  {
    title: "New ELIXIR onboarding videos developed through the PeoplePulse Commissioned Service",
    date: "2026-08-11",
    summary: "Three new videos introduce ELIXIR Nodes, the ELIXIR-GOBLET Train-the-Trainer programme, and ELIXIR's industry activities as an onboarding resource for newcomers. ELIXIR-IE Training Coordinator Maria Doyle (UL) led production of the Train-the-Trainer video.",
    image: "/assets/images/elixir-onboarding-videos.svg",
    link: "/news/elixir-onboarding-videos-peoplepulse/"
  },
  {
    title: "Queen's University Belfast joins ELIXIR-UK",
    date: "2026-07-28",
    summary: "Queen's University Belfast has joined ELIXIR-UK, extending the Node into Northern Ireland and bringing biodata, imaging and high-performance computing expertise across 11 academic units.",
    image: "/assets/images/qub-joins-elixir-uk.svg",
    link: "https://elixiruknode.org/news/2026/queens-university-belfast-joins-elixir-uk/"
  },
  {
    title: "ISHG 29th Annual Meeting — Abstract Deadline Extended to 19 June",
    date: "2026-06-14",
    summary: "The Irish Society of Human Genetics (ISHG) has extended the abstract submission deadline for its 29th Annual Meeting at RCSI to 11:59pm on Friday 19 June 2026. The meeting takes place on Friday 4 September 2026. Register via Eventbrite; abstracts via Oxford Abstracts.",
    image: "/assets/images/ishg-2026.svg",
    link: "https://www.eventbrite.ie/e/ishg-2026-tickets-1985148094389"
  },
  {
    title: "ELIXIR Ireland's Largest Ever Delegation at ELIXIR Europe AHM 2026",
    date: "2026-06-10",
    summary: "Seven members of the ELIXIR Ireland team attended the ELIXIR Europe All-Hands Meeting 2026, marking the node's biggest ever delegation with contributions spanning RiboSeq services, AI and multi-omics benchmarking, Bioconductor, and federated genomic data.",
    image: "/assets/images/AHM263.jpeg",
    link: "/news/elixir-ireland-ahm-2026/"
  },
  {
    title: "ELIXIR Ireland joins EOSC Gravity grant to write Ireland's EOSC Node Charter",
    date: "2026-05-26",
    summary: "A cascading grant from EOSC Gravity has been awarded to a consortium of UL, ICHEC, and ASIERA to draft the formal EOSC Ireland Node Charter. ELIXIR Ireland contributes through the Culhane lab at UL, bringing life science standards and interoperability expertise to the governance document.",
    image: "/assets/images/eosc-gravity-logo.jpg",
    link: "/news/elixir-ireland-eosc-gravity-node-charter/"
  },
  {
    title: "ELIXIR Ireland contributes to EOSC Ireland",
    date: "2026-05-26",
    summary: "ELIXIR Ireland is participating in EOSC Ireland, the national effort to design an EOSC Node for Ireland, leading WP4 on EOSC Federation interoperability and standards, and contributing to WP5 on sensitive data services.",
    image: "/assets/images/EOSC-IE-kick-off-group-photo.webp",
    link: "/news/elixir-ireland-eosc-ireland/"
  },
  {
    title: "Lars Jermiin featured in Dyslexia Ireland profile",
    date: "2026-05-26",
    summary: "Lars Jermiin, ELIXIR Ireland Research Data Management Coordinator at the University of Galway, is featured in a powerful profile by Dyslexia Ireland — sharing how dyslexia shaped his journey as a scientist and educator.",
    image: "/assets/images/LSJermiin.jpg",
    link: "/news/lars-jermiin-rdm-coordinator/"
  },
  {
    title: "Irish Life Science Data Infrastructure Survey — Q4 2025 Results Published",
    date: "2026-04-21",
    summary: "ELIXIR Ireland and VIBE publish the results of the Q4 2025 national landscape survey, capturing responses from 99 researchers representing ~515 individuals across 8 critical areas of Irish life science data infrastructure capacity.",
    image: "/assets/images/survey-results-2025.svg",
    link: "/news/irish-life-science-data-infrastructure-survey/"
  },
  {
    title: "Bioconductor in Africa: Ethiopia's First In-Person Course",
    date: "2025-11-24",
    summary: "Dr Maria Doyle (University of Limerick) co-organised and taught Ethiopia's inaugural Bioconductor workshop in Addis Ababa, 25–29 August 2025 — 26 participants selected from 170+ applicants, with 100% recommending the course.",
    image: "/assets/images/bioconductor-ethiopia-2025.webp",
    link: "/news/bioconductor-ethiopia-course/"
  },
  {
    title: "ELIXIR Ireland and ELIXIR-UK webinars showcase AI and health data collaboration",
    date: "2026-04-02",
    summary: "Recent ELIXIR-UK webinars featured ELIXIR Ireland speakers Gavin Farrell and Prof. Aedín Culhane, highlighting open and sustainable AI, federated cancer data, and strong cross-Node knowledge exchange.",
    image: "/assets/images/elixir-ie-uk-webinars.svg",
    link: "/news/elixir-ireland-uk-webinars-collaboration/"
  },
  {
    title: "UCD co-authors contribute to Nature Methods paper on Open and Sustainable AI",
    date: "2026-04-02",
    summary: "Denis Shields and Raúl Fernández-Díaz (UCD, ELIXIR Ireland) are co-authors on a new Nature Methods paper offering pan-European guidance on open and sustainable AI, with contributions from more than 10 ELIXIR nodes.",
    image: "/assets/images/nature-methods-badge.svg",
    link: "/news/ucd-open-sustainable-ai-nature-methods/"
  },
  {
    title: "ELIXIR Ireland: VIBE 2025 Event Report",
    date: "2025-12-19",
    summary: "The official report from the VIBE 2025 annual meeting — held at Trinity College Dublin on 8 December 2025 to mark the network's 25th anniversary — is now available on Zenodo. Highlights include a ministerial address from Minister James Lawless, a national strategy workshop on Irish life science data infrastructure, and the launch of the new VIBE webpage hosted by ELIXIR Ireland.",
    image: "/assets/images/vibe25logo.webp",
    link: "https://zenodo.org/records/17982176"
  },
  {
    title: "Survey: Landscaping Irish Life Science Data Research Infrastructure Needs",
    date: "2025-11-18",
    summary: "ELIXIR Ireland and VIBE are conducting a national landscape analysis of Irish life science data needs which will be shared back to DFHERIS. Your input is vital and will help shape the strategic roadmap for Ireland's life science data research infrastructure ecosystem. Deadline by 19th December, 2025",
    image: "/assets/images/survey.jpg",
    link: "https://forms.gle/x4cwk9GjZBb1E1YR6"
  },
  {
    title: "ELIXIR Ireland Welcomes New Deputy Heads of Node",
    date: "2025-11-11",
    summary: "ELIXIR Ireland is pleased to welcome two new Deputy Heads of Node: Laura Whelan (RCSI) and Pilib Ó Broin (University of Galway). We look forward to their contributions in supporting the growth and development of ELIXIR Ireland.",
    image: "/assets/images/deputyhon.webp",
    link: "/news/laura-whelan-pilib-o-broin-deputy-heads/"
  },
  {
    title: "ELIXIR Ireland Welcomes New Head of Node",
    date: "2025-06-01",
    summary: "ELIXIR Ireland welcomes its new Head of Node Aedín Culhane (UL) who will lead the Node after the role handover from Denis Shields (UCD). We thank Denis for his years of stewardship and operationalisation of ELIXIR Ireland.",
    image: "/assets/images/ul.jpeg",
    link: "/news/aedin-culhane-head-of-node/"
  }
];
