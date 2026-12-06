/* =====================================================================
   ✏️ EVERYTHING ON THE SITE COMES FROM THIS FILE.

   Each { ... } block is one project. The ORDER here = the order of tiles.
   id       → used in the project page link (project.html?id=<id>), no spaces
   summary  → short text on the tile
   about    → longer paragraphs on the project's own page
   highlights → bullet points on the project's own page
   image    → the tile photo; gallery → photos on the project page
   (photos live in assets/img/<folder>/; leave image "" for a sketched placeholder)
   links    → buttons, e.g. { label: "GitHub", url: "https://github.com/..." }
              a label containing "GitHub" gets the GitHub icon
   Keep the quotes, commas and brackets!
   ===================================================================== */
window.PORTFOLIO = {
  title: "Vijeta's Build Portfolio",
  intro: "Things I've built at hackathons and challenges, and the research that grew out of them: soft robotics, e-textiles, wearables and civic tech. Click a tile to read more.",
  linkedin: "https://www.linkedin.com/in/vijeta-garg-90991b298/",
  email: "vijetagarg001@gmail.com",
  github: "https://github.com/Vijeta-Garg",
  blog: "https://vijeta-garg.github.io/blog.html#",   // + post name

  projects: [
    {
      id: "soft-actuators",
      title: "Soft Actuators for Breast Cancer Survivors",
      where: "Independent research", when: "2025 – present",
      awards: [
        "1st Place Overall, Sigma Xi Student Research Showcase (1/300)",
        "1st Place, Design & Manufacturing, Sigma Xi (1/300)",
        "Honorable Mention, North Terra Jersey Fair, March 2026"
      ],
      tags: ["Soft robotics", "Textile pneumatic actuators", "Electropneumatics", "Force sensing", "Computer vision (CoTracker)"],
      summary: "Textile pneumatic actuators that mimic four massage motions (effleurage, friction, petrissage, tapotement) for a post-surgical wearable for breast cancer survivors, validated on a custom low-cost test rig. Solo research; preprint on Zenodo.",
      about: [
        "Many breast cancer survivors live with “late effects” such as pain and swelling long after treatment. Massage therapy can ease several of them at once, so a wearable that massages automatically could be an accessible option. Existing massage actuators don't fit this job: they are rigid, only squeeze around a limb, use hard-to-get materials like shape-memory alloys, or cover only one light stroke. <b>All of this research — design, fabrication, testing and analysis — is my own</b>, mentored by Chrissy Glover (MIT Lincoln Lab).",
        "<b>Safe force targets.</b> Massage metrics are mostly anecdotal, so I derived target forces from mechanotherapy literature by scaling pressure pain thresholds for the chest area, for women (28% lower) and for breast-cancer-altered tissue (49% lower). That gave targets of roughly 1.9 N (effleurage) to 4.7 N (petrissage, tapotement).",
        "<b>The actuators.</b> Over 30 iterations, I built textile actuators around TPU pneumatic bladders sandwiched between knit and woven fabrics; the difference in stretch between the layers steers the motion. Sideways Z-folded “touchpoints” held by woven constraints push against each other as they inflate, and a retractive knit pulls each actuator back when deflated. The effleurage actuator strokes linearly, the friction actuator's funnel-shaped folds inflate in sequence for a circular rub, the tapotement actuator uses non-woven and sock-knit layers to tap straight down, and the petrissage actuator kneads with two staggered subunits.",
        "<b>The test rig.</b> Lab-grade 6-axis sensors were out of reach, so I built an accessible rig: a mannequin with a sewn denim “garment” belt of consistent tension and positioning pockets, a calibrated force-sensor array (56 cm²), an electropneumatic circuit (two 6 V pumps, solenoid valves, a Honeywell pressure sensor, flyback diodes) and CoTracker camera tracking to measure motion.",
        "<b>Results.</b> All four actuators performed the required motion. Tapotement was the most reliable at 4.13 N ± 0.29 N, within the safe target range; effleurage moved 14.7 cm laterally and petrissage 9.3 cm. Operating pressures of about 3–4.7 psi (20–30 kPa) are low enough for a wearable. From this I propose a “Touchpoint Constraint Framework” for designing soft actuators. Next: hundreds of test cycles, shear-force sensing, safety cut-offs, review of the force targets by oncology physiotherapists, and integration into a vest."
      ],
      highlights: [
        "Preprint: <a href=\"https://zenodo.org/records/23992032\" target=\"_blank\" rel=\"noopener\"><i>Textile Pneumatic Actuators for Wearable Mechanotherapy in Breast Cancer Survivorship</i></a> (Zenodo, 2026, DOI 10.5281/zenodo.23992032), sole author.",
        "Accepted as a poster presenter at <b>E-Textiles 2026</b>: International Conference on the Challenges, Opportunities, Innovations and Applications in Electronic Textiles (Czech Republic, November 2026), alongside professionals and graduate students in the field.",
        "Conference paper under review for the <b>IEEE proceedings</b>, as sole first author.",
        "Won 1st place overall across the high school, undergraduate and graduate divisions of the Sigma Xi Student Research Showcase, plus the Design and Manufacturing category (2026)."
      ],
      image: "assets/img/soft-actuators/01.jpg",
      gallery: { folder: "assets/img/soft-actuators", count: 16 },
      videos: ["assets/video/soft-actuators.mp4"],
      // side-by-side demo: each actuator next to the hand-massage technique it copies
      demo: {
        title: "Demo: actuators vs. massage hands",
        intro: "Four soft massage actuators, each shown next to the hand-massage technique it copies.",
        pairs: [
          { label: "1. Effleurage", actuator: "assets/video/actuators/effleurage_actuator.mp4", hands: "assets/video/actuators/effleurage_hands.mp4" },
          { label: "2. Friction",   actuator: "assets/video/actuators/friction_actuator.mp4",   hands: "assets/video/actuators/friction_hands.mp4" },
          { label: "3. Petrissage", actuator: "assets/video/actuators/petrissage_actuator.mp4", hands: "assets/video/actuators/petrissage_hands.mp4" },
          { label: "4. Tapotement", actuator: "assets/video/actuators/tapotement_actuator.mp4", hands: "assets/video/actuators/tapotement_hands.mp4" }
        ]
      },
      links: [
        { label: "Demo", url: "https://vijeta-garg.github.io/textile-pneumatic-actuators/" },
        { label: "Preprint", url: "https://zenodo.org/records/23992032" },
        { label: "GitHub", url: "https://github.com/Vijeta-Garg/textile-pneumatic-actuators" }
      ],
      blogPosts: []
    },
    {
      id: "mit-bwsi",
      title: "MIT BWSI: E-Textiles & Wearables",
      where: "Beaver Works Summer Institute, MIT", when: "June 2025",
      awards: ["Bob Berman Award for Disruptive Innovation (one student per course)"],
      tags: ["E-textiles", "Wearables", "Prototyping"],
      summary: "Built Seamless, the first prototype of a soft-actuator undershirt for breast cancer survivors, where my independent soft actuator research began.",
      about: [
        "In the E-Textiles and Wearable Technology course at MIT's Beaver Works Summer Institute, I built the first prototype of a soft-actuator vest to help breast cancer survivors manage late effects. This is where my independent soft actuator research began.",
        "My final project, Seamless, is an undershirt that can imitate massage therapy for breast cancer survivors to mitigate pain and swelling. Textile buttons activate different vibration-motor sequences on the undershirt, and the shirt also connects wirelessly to a laptop to help track occurrences of pain and swelling over time."
      ],
      highlights: [
        "Built the first prototype of a soft-actuator vest for breast cancer survivors.",
        "Received the Bob Berman Award for Disruptive Innovation, given to one student with outstanding contributions in each course.",
        "Learned textile structure, circuits and wiring, and made my own textile sensors and switches."
      ],
      image: "assets/img/bwsi/07.jpg",
      gallery: { folder: "assets/img/bwsi", count: 13 },
      videos: ["assets/video/bwsi.mp4"],
      links: [],
      blogPosts: [
        { label: "Undershirt to mitigate + monitor late effects of breast cancer", slug: "2025-08-08-undershirt-to-mitigate-monitor-late-effects-of-breast-cancer" },
        { label: "BWSI: 0.5 of the way to completion", slug: "2025-07-18-bwsi-0-5-of-the-way-to-completion-pictures-to-be-added" }
      ]
    },
    {
      id: "annotateher",
      title: "AnnotateHER",
      where: "MIT Blueprint Hackathon", when: "March 2026",
      awards: ["3rd Place, Advanced Division, MIT Blueprint 2026"],
      tags: ["Knowledge graphs", "Hybrid GraphRAG", "Database curation"],
      summary: "Annotates textbooks with visual graphs of women in STEM whose contributions connect to the work being discussed, to help combat the “Matilda effect.”",
      about: [
        "AnnotateHER is an app that annotates textbooks with visual graphs of women in STEM whose contributions are connected to the work being discussed, to help combat the well-known “Matilda effect.”"
      ],
      highlights: [
        "Worked on knowledge graphs, hybrid GraphRAG and curating a database of 500 women in STEM fields.",
        "The early prototype won 3rd Place in the Advanced Division at MIT Blueprint Hackathon (March 2026).",
        "Currently redeveloping the app with a hybrid GraphRAG structure, with plans to pilot it in December."
      ],
      image: "", icon: "📚",   // TODO: frame at 0:16 of the demo video (Drive file is private)
      links: [
        { label: "Demo video", url: "https://drive.google.com/file/d/1tLAsKudvbdUFpyscxv6q1c_FOolq5FYs/view" },
        { label: "GitHub (hackathon)", url: "https://github.com/Vijeta-Garg/lostinhistory" },
        { label: "GitHub", url: "https://github.com/Vijeta-Garg/AnnotateHer" }
      ],
      blogPosts: []
    },
    {
      id: "nothole",
      title: "Nothole",
      where: "MIT Blueprint Hackathon", when: "March 2025",
      awards: ["1st Place, Beginner Track, MIT Blueprint 2025"],
      tags: ["Pothole detection", "ESP8266", "Civic tech"],
      summary: "A car-mounted sensor system that detects potholes, their severity and location, and reports them to a central server so officials can prioritize repaving.",
      about: [
        "Nothole is a sensor system on a car that can sense potholes, their severity and their location, and send this back to a central server application. The server consolidates the data for government officials and construction workers so roads can be repaved more efficiently.",
        "Pothole detection has been done before; what was new was consolidating it on a server. We had two parts: an ultrasonic sensor and a server system via an ESP8266. My partners focused on the ultrasonic sensors and the demonstration, and I spent my hours getting the ESP onto an IP address and sending pothole data live to the server.",
        "Our team had to pivot many times, from changing sensors to server architecture, and the Wi-Fi kept dropping. Three hours before submission the project was nearly done for, but I got the server back up and we had a great demo for the judges."
      ],
      highlights: [
        "Won 1st Place in the Beginner Track at MIT Blueprint 2025, my first hackathon.",
        "Built in 7 hours; restructured unfamiliar Arduino code when a needed library didn't exist.",
        "Inspired me to learn ML, code every day, and go to more hackathons."
      ],
      image: "assets/img/nothole/01.jpg",
      gallery: { folder: "assets/img/nothole", count: 3 },
      links: [],
      blogPosts: [
        { label: "NOTHOLE", slug: "2025-03-04-nothole" },
        { label: "Blueprint @ MIT: my first hackathon!!! (win???)", slug: "2025-03-04-blueprint-mit-my-first-hackathon-win" }
      ]
    },
    {
      id: "sleepsprout",
      title: "SleepSprout",
      where: "Hack Club Parthenon", when: "November 2025",
      awards: ["Voted Top 5 (5/60), Hack Club Parthenon"],
      tags: ["E-textiles", "Circuit Playground", "Sleep scoring", "React web app"],
      summary: "A textile sleep-monitoring wearable paired with a web app pet plant, Mr. Sprout, that blossoms when you sleep well and withers when you don't.",
      about: [
        "70–80% of high schoolers are chronically sleep deprived. SleepSprout guilts, cajoles and shames you into sleeping by tying your sleep health to a plant companion, Mr. Sprout, that blossoms if you get enough sleep and withers away if you don't. (Plant > math test next morning.)",
        "A sewn e-textile wearable built on an Adafruit Circuit Playground, with conductive thread (and gum wrappers!), tracks temperature, movement and sound (snoring) through the night.",
        "The sleep score is a weighted sum of duration (hours slept out of 10) and quality: each 30-minute period is classified as REM or non-REM from movement, temperature changes and snores, then compared to an ideal sleep pattern, with quality weighted slightly more. Built with Emma and Arianna."
      ],
      highlights: [
        "Combined sensors and textile buttons in a wearable, with real-time communication to the web app.",
        "Voted Top 5 at Hack Club's Parthenon, the largest global all-girls hackathon."
      ],
      image: "assets/img/sleepsprout/01.jpg",
      gallery: { folder: "assets/img/sleepsprout", count: 3, fit: "contain",
        captions: ["Mr. Sprout, your sleep-powered plant", "Mr. Sprout blossoming at a higher sleep level", "Wearable circuit schematic"] },
      links: [
        { label: "Live web app", url: "https://sleep-sprout.netlify.app" },
        { label: "Hardware demo", url: "https://youtube.com/shorts/LbsjMjQvkws" },
        { label: "GitHub", url: "https://github.com/arianna-rah/sleep-sprout" }
      ],
      blogPosts: []
    },
    {
      id: "e-waste-sorting",
      title: "Autonomous E-Waste Sorting",
      where: "NJ Governor's School of Engineering & Technology, Rutgers", when: "June 2026",
      awards: ["Best Poster Presentation (1/141), MIT URTC 2026"],
      tags: ["Sensor fusion", "YOLO", "Gaussian discriminant analysis", "Load sensing", "Signal filtering", "Mechatronics"],
      summary: "A low-cost autonomous e-waste sorter: a YOLO camera classifies each item, a load sensor validates it, and a voltage sensor checks battery health before a 3D-printed conveyor sorts it. I built the sensor fusion.",
      about: [
        "As 1 of 60 students statewide in a month-long residential program at Rutgers University, I took intensive STEM classes and helped build a low-cost autonomous e-waste sorting system, designed with 3D-printed parts so it could work in low-resource areas.",
        "Items enter one at a time. A webcam running a YOLO-based CNN (trained from scratch on 450 custom images, augmented to 1,350) detects and classifies each item, a load sensor weighs it, and a voltage sensor tests batteries. A conveyor belt driven by encoder-controlled DC motors then carries the item to one of three gates, where linear actuators push it into the battery, PCB-based component, or reuse / manual-review bin.",
        "<b>My part was the sensor fusion.</b> Each sensor has its own job: the camera classifies, the load sensor validates, and the voltage sensor decides whether an item can be reused. I filtered the load cell's creep with a finite-derivative filter, then used Gaussian discriminant analysis to compare each weight with the measured mean and spread of every battery and PCB component. A weighted-sum model combines the camera and load-sensor confidences (56.5% / 43.5%, since the camera was 1.3× as accurate). Anything under 50% confidence goes to manual review, and batteries still above 1.0 V are routed to reuse instead of recycling.",
        "The Python YOLO script talks to the C++ program on the Cytron microcontroller over serial, which reads the sensors and drives the motors."
      ],
      highlights: [
        "Designed the sensor-fusion framework: load-cell noise filtering, Gaussian discriminant analysis, the composite confidence model and the voltage-based reuse check.",
        "Co-authored a paper published in the Governor's School forum, sponsored by Lockheed Martin.",
        "Won Best Poster Presentation (1 of 141) at MIT's 2026 Undergraduate Research Technology Conference."
      ],
      image: "assets/img/e-waste/01.jpg",
      gallery: {
        folder: "assets/img/e-waste", count: 7, fit: "contain",   // contain = show whole diagram, no cropping
        captions: [
          "The sorter: 3D-printed conveyor with sensors and linear actuators",
          "System architecture: webcam, load sensor, voltage sensor, conveyor and bins",
          "CAD skeleton and conveyor belt linkage (Onshape, printed on a Bambu A1 Mini)",
          "YOLO26 detections on the conveyor (trained on ~1,350 images)",
          "Load cell + HX711 amplifier wiring",
          "Voltage sensor circuit for testing batteries under load",
          "Results: the fused system beat either sensor alone (e.g. 90% vs 78% / 60% PCB + battery accuracy)"
        ]
      },
      links: [{ label: "GitHub", url: "https://github.com/zacklet/GSET-Ewaste-Sorter" }],
      blogPosts: []
    },
    {
      id: "soliss",
      title: "Soliss",
      where: "PennApps, University of Pennsylvania", when: "September 2025",
      tags: ["Wearable", "UV sensing", "Arduino"],
      summary: "A wearable that tracks excess UV radiation hitting the skin and reminds you to reapply sunscreen, with a companion app.",
      about: [
        "Soliss is a wearable that tracks excess UV radiation hitting the skin and reminds the wearer to reapply sunscreen. It's helpful for people who spend a lot of time in the sun but have sensitive skin. The wearable also connects to an app so users can track their exposure.",
        "I built it with a team I met at the 36-hour hackathon, applying skills from BWSI. Next time I'd choose a microcontroller that can be stitched into fabric, so the whole thing is truly wearable."
      ],
      highlights: [
        "Built at PennApps 2025, a collegiate hackathon at UPenn, as one of only a handful of hardware projects.",
        "Designed iteratively in my sketchbook, breadboarded twice, then mounted on a shirt."
      ],
      image: "assets/img/soliss/02.jpg",
      gallery: { folder: "assets/img/soliss", count: 4 },
      links: [{ label: "Devpost", url: "https://devpost.com/software/sollis" }],
      blogPosts: [{ label: "PennApps '25 + Sunscreen Reminder Shirt (Soliss)", slug: "2025-09-26-pennapps-25-sunscreen-reminder-shirt-soliss" }]
    },
    {
      id: "orwell",
      title: "Orwell",
      where: "Congressional App Challenge (NJ-06)", when: "October 2025",
      awards: ["3rd Place, NJ-06 Congressional App Challenge"],
      tags: ["Sentiment analysis", "LLM personalization", "NLP", "Firebase", "Node.js", "Gamification"],
      summary: "Breaks down Congressional bills for young people with AI summaries, personalized impact and media sentiment, and gamifies civics to tackle low youth voter turnout. I built the sentiment analysis and personalization.",
      about: [
        "Only 47% of youth voted in the last election cycle. Many young people don't vote because they don't understand policy, don't find it accessible, or don't think it affects them personally.",
        "Orwell breaks down and tracks Congressional bills for American youth: AI summaries of full bills, a “personal impact summary” for each user, how the media is covering each bill, real-time polls, and quizzes, streaks and a leaderboard to make civics as easy as scrolling or playing Wordle.",
        "<b>My parts were the media sentiment analysis and the personalization.</b> The name comes from Animal Farm, where the animals could no longer read the laws on the wall."
      ],
      highlights: [
        "Won 3rd Place in the NJ-06 Congressional App Challenge and was acknowledged by Representative Frank Pallone.",
        "Built the media sentiment pipeline: symbolic-NLP keyword extraction, sentence-transformer ranking, article fetching, and sentiment + recurring-theme analysis.",
        "Built the personalization: a Llama LLM uses each user's demographics to write a personal impact summary of a bill."
      ],
      // technical walkthrough shown on the project page, with the video embedded
      technical: {
        title: "Demo video & technical explanation",
        youtube: "WZnrEQ-w58w", start: 27,
        steps: [
          { at: 5, title: "The problem",
            text: "Two students debate a bill without knowing what's in it. Debates with our peers showed us how low policy awareness is: in a local survey, 62.5% of students said they care about current affairs but don't know what bills Congress is passing." },
          { at: 43, title: "Tech stack",
            text: "Firebase for the database, HTML and CSS for the front end, Node.js for the backend and front-end interactions, and Python / JavaScript for the NLP and LLM work." },
          { at: 62, title: "AI bill summaries & personalization", mine: "personalization was my part!",
            text: "A Legal Longformer model summarizes full bills without losing context, and NER (named entity recognition) plus custom Python logic highlights the key terms. Then a Llama LLM takes the user's demographics and writes a personalized summary of how the bill affects them." },
          { at: 112, title: "Media sentiment pipeline", mine: "my part!",
            text: "To show how outlets are covering a bill: symbolic NLP extracts candidate SEO terms from it, a sentence-transformer LLM ranks them, the top terms are used to fetch news articles through APIs, and the articles go through sentiment and recurring-theme analysis." },
          { at: 148, title: "Polling, gamification & closing",
            text: "Real-time polls store votes in Firebase so policymakers can gauge public opinion. Streaks, quiz points, leaderboards and quizzes (powered by the Sirius API) keep young people coming back, because 48 million young Americans are looking for accessible civic information." }
        ]
      },
      image: "assets/img/orwell/01.jpg",
      gallery: { folder: "assets/img/orwell", count: 6 },
      links: [
        { label: "Demo video & technical explanation", url: "project.html?id=orwell#technical" },
        { label: "GitHub", url: "https://github.com/winstonbedwar/congapp" }
      ],
      blogPosts: [{ label: "Orwell App: 3rd Place Congressional App Challenge", slug: "2025-12-11-orwell-app-3rd-place-congressional-app-challenge-nj06" }]
    },
    {
      id: "date-sensei",
      title: "Date-sensei",
      where: "Hack Club Prototype", when: "December 2025",
      tags: ["LeRobot SO-101", "Robot arms", "Teleoperation", "Computer vision", "AMD ROCm"],
      summary: "A LeRobot SO-101 arm that coaches you through a date: when its cameras catch elbows on the table, phone scrolling or the 6-7 gesture, it throws a red flag at you.",
      about: [
        "Date-sensei is a robot arm that reacts to social cues to coach you through your dates. When the camera sees the person put their elbows on the table, look at their phone, or do the 6-7 hand gesture, the arm throws a paper red flag at them.",
        "We built it on a Hugging Face LeRobot SO-101 arm (leader + follower) with a wrist cam, a webcam, a standing camera and ring lights, all running on an AMD Ryzen AI laptop, and trained the policy on AMD's MI300X GPU with ROCm. Built with Meghana Madiraju and Estella Gu."
      ],
      highlights: [
        "Learned how to train LeRobot arms using teleoperation.",
        "Invited by Hack Club to the Prototype hackathon (with AMD) in San Jose."
      ],
      image: "assets/img/date-sensei/01.jpg",
      gallery: { folder: "assets/img/date-sensei", count: 1 },
      links: [
        { label: "Demo video", url: "https://www.youtube.com/watch?v=6Qo7Gj-W9XU" },
        { label: "GitHub", url: "https://github.com/MeghanaM4/date-sensei" }
      ],
      blogPosts: []
    },
    {
      id: "soup-hands",
      title: "Soup-Hands",
      where: "Hack Club Fallout", when: "July 2026",
      status: "under construction!",
      awards: ["Fallout certificate (recognized by GitHub, MIT & NASA)"],
      tags: ["Robotics", "PCB design", "Hardware"],
      summary: "Dual robotic hands that record and replay hand holds, built for the prompt “What would you build if the world was ending?”",
      about: [
        "Soup-Hands is a pair of artificial hands that simulate long-distance hand holding, built in response to the prompt “What would you build if the world was ending?” (the world ends in 7 days!)",
        "On the sending end, a 3D-printed hand has 4 load sensors that measure the pressure of your hand on different areas. On the receiving end, a glove for another person has 4 motors pulling strings in the same places. Both sides connect to a laptop with WebSerial and talk through a central WebSocket server.",
        "Hardware: 4 load cells with 4 HX711 ADCs, 4 servos, and 2 Seeed Studio XIAO ESP32-C3 boards."
      ],
      highlights: [
        "Learned PCB design and printing.",
        "Earned the Fallout certificate, recognized by GitHub, MIT and NASA, by logging 67 hours of hardware building.",
        "Invited by Hack Club to the free 7-day Fallout hackathon and maker convention in Shenzhen, China."
      ],
      image: "", icon: "🤖",
      links: [{ label: "GitHub", url: "https://github.com/Vijeta-Garg/soup-hands" }],
      blogPosts: []
    },
    {
      id: "shenzhen-metro-nametag",
      title: "Shenzhen Metro nametag PCB",
      where: "Hack Club Fallout", when: "July 2026",
      tags: ["PCB design", "KiCad", "Hardware"],
      summary: "A nametag PCB inspired by the beauty of the Shenzhen Metro, with a metro map, stop lights, music playback and a stop-reminder buzzer.",
      about: [
        "A Fallout PCB inspired by the beauty of the Shenzhen Metro! Do you often take the metro and like to listen to music and sleep in transit? This is a great name tag for you.",
        "I designed the schematic and PCB in KiCad. Firmware is still to be added."
      ],
      highlights: [
        "A map of the Shenzhen Metro on the back.",
        "Lights that light up at different metro stops.",
        "Loads and plays back a song through wired headphones on the metro.",
        "Tracks your stop and buzzes a minute before the doors might open (and lets the people around you know your seat is about to free up)."
      ],
      image: "assets/img/shenzhen-metro/01.jpg",
      gallery: { folder: "assets/img/shenzhen-metro", count: 3 },
      links: [{ label: "GitHub", url: "https://github.com/Vijeta-Garg/shenzhenMetro-nametag" }],
      blogPosts: []
    },
    {
      id: "hikerdeck",
      title: "HikerDeck",
      where: "Personal build", when: "",
      tags: ["Cyberdeck", "Raspberry Pi Pico W", "E-paper", "Cherry MX", "CAD"],
      summary: "A dual-display offline cyberdeck for hiking, housed in a sunglass case: an e-reader for a hiking survival guide plus live pressure and altitude in Chinese lettering.",
      about: [
        "The project is a dual-display cyberdeck optimized for hiking. It is an offline “mini computer” which can scroll through files such as a hiking survival guide. At the same time, on another display it can display the current pressure and altitude a hiker is at in Chinese lettering. The cyberdeck itself is controlled by 3 Cherry MX switches and is housed inside a sunglass case!",
        "I made it as a birthday gift for my sister, who loves hiking, reading and learning Chinese. The firmware builds on existing sensor and display libraries, adds a custom Chinese bitmap font, shares one SPI bus between both displays, and paginates the survival guide so text doesn't break awkwardly or run off the page.",
        "Inside the case: the two displays live on the lid, the 3 Cherry MX switches sit below them, and the perfboard with the Raspberry Pi Pico W, battery and BMP280 environment sensor is on the bottom. The casing is CADed and ready to 3D print (currently cardboard)."
      ],
      highlights: [
        "Large screen displays hiking survival text uploaded by computer.",
        "Small screen displays environmental data in Chinese lettering.",
        "3 Cherry MX keys page back/forward and turn the small display on and off."
      ],
      image: "assets/img/hikerdeck/01.jpg",
      gallery: { folder: "assets/img/hikerdeck", count: 6 },
      links: [
        { label: "Demo video", url: "https://youtu.be/0BxvbPZM9zg" },
        { label: "GitHub", url: "https://github.com/Vijeta-Garg/HikerDeck" }
      ],
      blogPosts: []
    },
    {
      id: "stresslet",
      title: "Stresslet",
      where: "NJ STEAM Tank", when: "May 2024",
      awards: ["Design and Social Good Award, NJ STEAM Tank 2024"],
      tags: ["Wearable", "Heart-rate variability", "CAD", "Circuit design"],
      summary: "A stylish bracelet that both monitors and reacts to stress, using a pulse sensor to trigger calming haptics, cooling and aromatherapy.",
      about: [
        "Stresslet is a bracelet that reacts to stress. Most bracelets like it either monitor stress or react to it; Stresslet does both, and we made it stylish, with personalized response mechanisms for everyday life.",
        "A microprocessor reads heart-rate variability from a pulse sensor and decides which response gets power: an LED that prompts you to open the aromatherapy stick, a haptic actuator that vibrates over your pulse to calm you, and a thermoelectric plate that cools the bracelet. The circuit lives inside the large “mother” bead of our CAD design.",
        "I designed the circuitry prototype, from the schematic to the breadboard version, and got the pulse sensor working."
      ],
      highlights: [
        "Made it to the finals of NJ STEAM Tank and won the Design and Social Good Award (2024).",
        "Next steps: move it onto a PCB, 3D-print the CAD bracelet, add an OLED showing live HRV, and use ML to improve the HRV readings."
      ],
      image: "assets/img/stresslet/01.jpg",
      gallery: { folder: "assets/img/stresslet", count: 4 },
      links: [],
      blogPosts: [{ label: "stresslet", slug: "2024-11-28-stresslet" }]
    },
    {
      id: "heart-health",
      title: "E-Textiles for Heart Health",
      where: "Literature review", when: "2025",
      awards: ["1st Place, Literature Review, 2025 North Terra Jersey Fair (1/12)"],
      tags: ["E-textiles", "Cardiovascular health", "Literature review"],
      summary: "A literature review of how electronic textiles can monitor cardiovascular health, presented as a poster at the regional science fair.",
      about: [
        "A literature review of how electronic textiles can be used to monitor cardiovascular health, presented as a poster at the regional science fair."
      ],
      highlights: [
        "Won 1st place in the Literature Review category (1 of 12) for the poster presentation at the 2025 regional science fair."
      ],
      image: "assets/img/heart-health/01.jpg",
      gallery: { folder: "assets/img/heart-health", count: 1 },
      links: [],
      blogPosts: [{ label: "Topic presentation award @ TNJSF fair", slug: "2025-03-24-topic-presentation-award-tnjsf-fair" }]
    }
  ]
};
