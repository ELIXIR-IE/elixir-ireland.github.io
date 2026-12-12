const eventsItems = [
  {
    title: "BITS project kick-off: Bioconductor into TeSS and Beyond",
    date: "2026-12-14",
    location: "Online via Zoom",
    summary: "Kick-off for BITS, a Research Software Maintenance Fund project co-led by ELIXIR Ireland's Maria Doyle (UL) to automate FAIR metadata for Bioconductor training in TeSS. Monday 14 December, 13:00–16:00 UTC, with guest speakers from other training communities. Join for all or part, and register by adding your name to the agenda document.",
    image: "/assets/images/bits-kickoff-2026.webp",
    link: "https://elixirtess.github.io/bits/events",
    registrationLink: "https://docs.google.com/document/d/1ImUAK7o8GzrU3YVix7ofQSEDB33d7ujWai_9H2EK0_E/edit?usp=sharing"
  },
  {
    title: "ELIXIR Ireland Onboarding Session",
    date: "2026-10-22",
    location: "Online via Microsoft Teams",
    summary: "A one-hour introduction to ELIXIR and ELIXIR Ireland for everyone at our 10 member institutes, held online on Thursday 22 October, with a welcome to our five new member institutes. It covered the Node, onboarding support, and opportunities across the ELIXIR network. The recording is now available.",
    image: "/assets/images/elixir-ie-onboarding-2026.webp",
    link: "/events/elixir-ireland-onboarding-session/"
  },
  {
    title: "3rd All-Island Cancer Data Forum",
    date: "2027-01-18",
    location: "Kemmy Business School, University of Limerick, Ireland",
    summary: "The eHealth-Hub for Cancer hosts its third All-Island Cancer Data Forum on 18–19 January 2027, themed Connecting Data, Research and Innovation for Better Cancer Outcomes. Sessions cover cancer data infrastructure, precision oncology, genomics, imaging and AI, national and European data collaboration, and innovation in clinical trials, alongside an OHDSI Ireland session and posters. Registration is open.",
    image: "/assets/images/all-island-cancer-data-forum-2027.webp",
    link: "https://www.eventbrite.com/e/3rd-all-island-cancer-data-forum-tickets-2002052913157",
    registrationLink: "https://www.eventbrite.com/e/3rd-all-island-cancer-data-forum-tickets-2002052913157"
  },
  {
    title: "VIBE 2026",
    date: "2026-12-03",
    location: "DCU Glasnevin Campus, Dublin, Ireland",
    summary: "The annual meeting of the Virtual Institute of Bioinformatics and Evolution, hosted by Dublin City University on Thursday 3 December 2026. Abstracts of up to 250 words are invited for talk and poster presentations, closing 3 November 2026. Registration is open.",
    image: "/assets/images/vibe26logo.webp",
    link: "https://elixir-ie.github.io/vibe-2026/",
    registrationLink: "https://app.oxfordabstracts.com/register/event/77953?preview=false"
  },
  {
    title: "EOSC Ireland Trusted Research Environments (TRE) Workshop",
    date: "2026-11-27",
    location: "Asiera, North Dock 2, 93/94 North Wall Quay, Dublin 1, Ireland",
    summary: "An in-person EOSC Ireland workshop on Friday 27 November 2026, working towards a roadmap for sensitive data infrastructure with a focus on Trusted Research Environments (TREs) and Secure Processing Environments (SPEs). In-person attendance is by invitation due to venue capacity, with best-effort online streaming of the talks. Online registration is open, with an option to request an in-person place. Agenda coming soon.",
    image: "/assets/images/eosc-ie-tre-workshop-2026.webp?v=5",
    link: "/events/eosc-ireland-tre-workshop/",
    registrationLink: "https://forms.cloud.microsoft/e/Wx4L2sQWBw"
  },
  {
    title: "All-Island Biobank Symposium",
    date: "2026-10-23",
    location: "Queen's University Belfast, Belfast, Northern Ireland",
    summary: "Biobank Ireland Trust, with Biobanc na Gaillimhe, Trinity/St James Biobank, and Northern Ireland Biobank, host this annual symposium bringing together researchers, clinicians, policymakers, and patient advocates to discuss how biobanks advance healthcare discoveries in cancer and cardiovascular research, and explore patient perspectives on consent and trust.",
    image: "/assets/images/all-island-biobank-symposium-2026.jpeg",
    link: "https://www.eventbrite.ie/e/all-island-biobank-symposium-tickets-1989458310361"
  },
  {
    title: "EOSC Ireland Service Provider Readiness Workshop",
    date: "2026-10-19",
    location: "Online via Microsoft Teams",
    summary: "A free two-hour online workshop for Irish research service providers, covering EOSC Ireland, service onboarding and federation. Most of the session runs as breakout discussions by service type. No prior EOSC knowledge needed, and you do not need to have completed the survey to attend.",
    image: "/assets/images/eosc-ie-sp-workshop-2026.webp",
    link: "/events/eosc-ireland-service-provider-workshop/",
    registrationLink: "https://forms.gle/pYKEa8oRdTGGkqD49"
  },
  {
    title: "ELIXIR Federated Human Data Community Meeting 2026",
    date: "2026-10-08",
    location: "Dublin, Ireland (Hybrid: F2F & virtual)",
    summary: "The 2026 ELIXIR Federated Human Data (FHD) Community F2F/Hybrid meeting runs 8–9 October 2026 in Dublin. Sessions cover alignment with 1+MG, GDI, Genome of Europe and GA4GH, FEGA node updates, ELIXIR Node readiness for the EHDS, and planning for the ELIXIR Scientific Programme 2029–2033.",
    image: "/assets/images/fhd-community-meeting-2026.svg",
    link: "https://elixir-europe.org/events/fhdc-meeting-2026",
    registrationLink: "https://elixir-europe.org/events/fhdc-meeting-2026"
  },
  {
    title: "ISHG 29th Annual Meeting",
    date: "2026-09-04",
    location: "Royal College of Surgeons in Ireland, Dublin",
    summary: "The 29th Annual Meeting of the Irish Society of Human Genetics (ISHG), hosted at RCSI on Friday 4 September 2026. Abstract submission deadline extended to 19 June 2026.",
    image: "/assets/images/ishg-2026.svg",
    link: "https://www.eventbrite.ie/e/ishg-2026-tickets-1985148094389",
    registrationLink: "https://www.eventbrite.ie/e/ishg-2026-tickets-1985148094389"
  },
  {
    title: "ECCB 2026",
    date: "2026-08-31",
    location: "Geneva, Switzerland",
    summary: "The 25th European Conference on Computational Biology exploring the intersection of Biodiversity, AI and Health through workshops, tutorials, and highlight talks.",
    image: "/assets/images/eccb2026.webp",
    link: "https://eccb2026.org/",
    registrationLink: "https://eccb2026.org/"
  },
  {
    title: "Medical Image Understanding and Analysis (MIUA) 2026",
    date: "2026-07-20",
    location: "University College Dublin, Dublin, Ireland",
    summary: "International conference on medical image analysis and biomedicine at UCD, 20–22 July 2026. Full paper deadline extended to 16 April 2026.",
    image: "/assets/images/UCD_med_image_conference_2026.webp",
    link: "https://www.ucd.ie/medicine/miua2026/",
    registrationLink: "https://www.ucd.ie/medicine/miua2026/attend/registration/#d.en.873179"
  },
  {
    title: "EuroBioC 2026",
    date: "2026-06-03",
    location: "Turku, Finland",
    summary: "The European Bioconductor meeting gathering developers and data scientists to showcase cutting-edge software developments and emerging technologies in computational biology.",
    image: "/assets/images/eurobioc2026.webp",
    link: "https://eurobioc2026.bioconductor.org/",
    registrationLink: "https://eurobioc2026.bioconductor.org/"
  },
  {
    title: "SSI CW26",
    date: "2026-04-28",
    location: "Belfast, United Kingdom",
    summary: "A hybrid unconference dedicated to strengthening the research software community through interactive workshops, dynamic discussions, and a collaborative Hack Day.",
    image: "/assets/images/ssicw26.webp",
    link: "https://www.software.ac.uk/workshop/collaborations-workshop-2026-cw26",
    registrationLink: "https://www.software.ac.uk/workshop/collaborations-workshop-2026-cw26"
  },
  {
    title: "All-Island Forum on Cancer Data 2026",
    date: "2026-01-26",
    location: "Queen's University Belfast",
    summary: "Themed 'From Data to Impact: Roadmap for Cancer Data', this two-day event brings together researchers, clinicians, and data experts to advance collaboration in cancer data innovation.",
    image: "/assets/images/cancer_form.webp",
    link: "https://www.ehealth4cancer.ie/#/forum",
    registrationLink: "https://www.eventbrite.com/e/all-island-forum-on-cancer-data-2026-tickets-1839055778339"
  },
  {
    title: "Launch of the Report: Cancer Research Landscape of the Island of Ireland",
    date: "2025-12-09",
    location: "MoLI – Museum of Literature Ireland, Dublin",
    summary: "Join us for the launch of a landmark report mapping cancer research outputs across Ireland and Northern Ireland between 2019 and 2024.",
    image: "/assets/images/launch_all_island.webp",
    link: "https://www.eventbrite.com/e/launch-of-the-report-cancer-research-landscape-of-the-island-of-ireland-tickets-1915236095719",
    registrationLink: "https://www.eventbrite.com/e/launch-of-the-report-cancer-research-landscape-of-the-island-of-ireland-tickets-1915236095719"
  },
  {
    title: "VIBE 2025",
    date: "2025-12-08",
    location: "Trinity College Dublin, Dublin, Ireland",
    summary: "The annual meeting of the Virtual Institute of Bioinformatics and Evolution, hosted by Trinity College Dublin on Monday 8 December 2025 and organised by Dr. Máire Ní Leathlobhair (TCD). The 25th anniversary edition brought together bioinformatics researchers across Ireland for presentations, poster sessions, networking, and an early career researcher event.",
    image: "/assets/images/vibe25.webp",
    link: "https://www.gen.tcd.ie/vibe/",
    registrationLink: "https://app.oxfordabstracts.com/register/event/76071"
  },
  {
    title: "3rd AICRIStart Symposium",
    date: "2025-11-26",
    location: "Conway Institute, UCD",
    summary: "Join us for the 3rd AICRIstart Symposium, bringing together PhD students and Postdoctoral Fellows advancing cutting-edge cancer research across Ireland",
    image: "/assets/images/aicristart_event.webp",
    link: "https://www.eventbrite.com/e/3rd-aicristart-symposium-tickets-1488626615279",
    registrationLink: "https://www.eventbrite.com/e/3rd-aicristart-symposium-tickets-1488626615279"
  }
];
