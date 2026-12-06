/* =====================================================================
   ✏️ EVERYTHING ON THE PAGE COMES FROM THIS FILE.

   Each { ... } block is one tile. The ORDER here = the order on the page.
   image  → a photo in assets/img/ (leave "" to show a sketched placeholder)
   icon   → the doodle shown when there is no photo
   github → the GitHub repo link, e.g. "https://github.com/Vijeta-Garg/orwell"
   demo   → a live demo / video / Devpost link
   (leave github / demo as "" and the tile just says "links coming soon")
   Keep the quotes, commas and brackets!
   ===================================================================== */
window.PORTFOLIO = {
  title: "Vijeta's Build Portfolio",
  intro: "Things I've built at hackathons and challenges, plus the research that grew out of them: soft robotics, e-textiles, wearables and civic tech.",
  mainSite: "https://vijeta-garg.github.io",
  github: "https://github.com/Vijeta-Garg",
  linkedin: "https://www.linkedin.com/in/vijeta-garg-90991b298/",

  builds: [
    {
      title: "AnnotateHER",
      where: "MIT Blueprint Hackathon", when: "March 2026",
      award: "3rd Place, Advanced Division",
      tags: ["Knowledge graphs", "Hybrid GraphRAG"],
      summary: "Annotates textbooks with visual graphs of women in STEM whose contributions connect to the work being discussed, to help combat the “Matilda effect.” Built on a curated database of 500 women in STEM.",
      image: "", icon: "📚",
      github: "", demo: ""
    },
    {
      title: "Soup-Hands",
      where: "Hack Club Fallout", when: "July 2026",
      status: "under construction!",
      award: "Fallout certificate (GitHub, MIT & NASA)",
      tags: ["Robotics", "PCB design"],
      summary: "Dual robotic hands that record and replay hand holds, built for the prompt “What would you build if the world was ending?” Taught me PCB design; 67 hours of hardware building.",
      image: "", icon: "🤖",
      github: "", demo: ""
    },
    {
      title: "Date-sensei",
      where: "Hack Club Prototype", when: "December 2025",
      tags: ["LeRobot", "Teleoperation"],
      summary: "A robot that reacts to social cues to support human interaction. Trained LeRobot arms with teleoperation at Hack Club's Prototype hackathon in San Jose.",
      image: "", icon: "🦾",
      github: "", demo: ""
    },
    {
      title: "SleepSprout",
      where: "Hack Club Parthenon", when: "November 2025",
      award: "Top 5 of 60",
      tags: ["E-textiles", "Bluetooth"],
      summary: "A textile sleep monitor glove (speaker, accelerometer, textile buttons) that talks over Bluetooth to a virtual “pet plant” reflecting a teen's sleep health.",
      image: "", icon: "🌱",
      github: "", demo: ""
    },
    {
      title: "Orwell",
      where: "Congressional App Challenge (NJ-06)", when: "October 2025",
      award: "3rd Place, NJ-06",
      tags: ["Sentiment analysis", "UX design"],
      summary: "Breaks down long Congressional legislation for young people and gamifies learning how laws work, to tackle low youth voter turnout. Acknowledged by Rep. Frank Pallone.",
      image: "assets/img/orwell.jpg", icon: "🏛️",
      github: "", demo: ""
    },
    {
      title: "Soliss",
      where: "PennApps, UPenn", when: "September 2025",
      tags: ["Wearable", "UV sensing"],
      summary: "A wearable that detects UV rays and reminds you to reapply sunscreen, for people who spend lots of time in the sun but have sensitive skin.",
      image: "", icon: "☀️",
      github: "", demo: ""
    },
    {
      title: "Nothole",
      where: "MIT Blueprint Hackathon", when: "March 2025",
      award: "1st Place, Beginner Track",
      tags: ["Pothole detection", "Civic tech"],
      summary: "Detects potholes and reports them to a central system that municipal officials can use to prioritize repaving.",
      image: "", icon: "🕳️",
      github: "", demo: ""
    }
  ],

  research: [
    {
      title: "Soft Actuators for Breast Cancer Survivors",
      where: "Independent research", when: "2025 – present",
      award: "1st Place Overall, Sigma Xi (1/300)",
      tags: ["Soft robotics", "Electropneumatics", "Computer vision"],
      summary: "Soft actuators that imitate the massage motions used to manage late effects of breast cancer treatment, with an electropneumatic control circuit and an original low-cost test rig. Poster at E-Textiles 2026; paper under IEEE review.",
      image: "assets/img/soft-actuators.jpg", icon: "🫁",
      github: "", demo: ""
    },
    {
      title: "Autonomous E-Waste Sorting",
      where: "NJ Governor's School, Rutgers", when: "June 2026",
      award: "Best Poster (1/141), MIT URTC 2026",
      tags: ["Sensor fusion", "YOLO", "Load sensing"],
      summary: "A low-cost e-waste sorter fusing YOLO camera vision with a voltage-sensing circuit and load sensor. I worked on signal filtering and Gaussian discriminant analysis; co-authored a published paper.",
      image: "assets/img/e-waste-sorting.jpg", icon: "♻️",
      github: "", demo: ""
    },
    {
      title: "MIT BWSI: E-Textiles & Wearables",
      where: "Beaver Works Summer Institute, MIT", when: "June 2025",
      award: "Bob Berman Award for Disruptive Innovation",
      tags: ["E-textiles", "Prototyping"],
      summary: "Built the first prototype of a soft-actuator vest for breast cancer survivors, where my independent soft actuator research began.",
      image: "assets/img/bwsi-etextiles.jpg", icon: "🧵",
      github: "", demo: ""
    },
    {
      title: "E-Textiles for Heart Health",
      where: "Literature review", when: "2025",
      award: "1st Place, Lit Review, North Terra Jersey Fair",
      tags: ["E-textiles", "Cardiovascular health"],
      summary: "A literature review of how electronic textiles can monitor cardiovascular health, presented as a poster at the regional science fair.",
      image: "assets/img/etextile-cardio.jpg", icon: "❤️",
      github: "", demo: ""
    }
  ]
};
