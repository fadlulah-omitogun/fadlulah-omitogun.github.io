/* Everything you'll want to edit lives in this file.
   Save it, refresh the page, done. */

const SITE = {
  links: {
    linkedin: "https://www.linkedin.com/in/fadlulah-omitogun-240063237/",
    github: "https://github.com/fadlulah-omitogun/",
  },

  /* Font pairing: "a" Saira Semi Condensed + Lekton, "b" Lekton everywhere,
     "c" Barlow Semi Condensed + IBM Plex Mono, "d" Chakra Petch + Space Mono.
     Preview them live by opening index.html?font=a */
  font: "d",

  /* PROJECTS
     featured: true  -> big section with an interactive demo or illustration
     featured: false -> smaller card under "More projects"
     video: a file such as "assets/videos/oncall.mp4" (keep it under about 20 MB),
            or a YouTube link. Leave it "" until you have one.
     poster: optional still image shown before a video file plays.
     demo: built-in visual: "oncall", "asl" or "atlas". "forest" and "cpu" are also drawn,
           ready for the AI4ALL and 8-bit CPU projects if you add them later. */
  projects: [
    {
      id: "oncall", featured: true,
      name: "OnCall AI",
      dates: "Nov 2026",
      summary: "An AI agent that gets paged when a payments system breaks, works out why, and asks a person before it fixes anything.",
      details: [
        "The agent picks up a CloudWatch alarm, gathers evidence with read-only tools, and has Gemini diagnose the cause. It then proposes one fix from a short allowed list.",
        "Nothing runs until someone approves it. Even then, the agent can only trigger one pre-written repair document on AWS. It never runs shell commands of its own.",
      ],
      role: "Hackathon team project. I worked on the payment services, the fault injection, the agent and the live dashboard data.",
      tags: ["Python", "FastAPI", "Gemini API", "AWS", "Docker", "PostgreSQL"],
      links: [{ label: "View the code", url: "https://github.com/kitsco/OnCallAI-GullHacks" }],
      video: "https://www.youtube.com/watch?v=jxM9M8B-XJo", poster: "",
      demo: "oncall",
    },
    {
      id: "asl", featured: true,
      name: "ASL on the Edge",
      dates: "Fall 2026",
      summary: "A webcam and a Raspberry Pi that read American Sign Language fingerspelling and say the words out loud.",
      details: [
        "MediaPipe finds 21 points on the hand, a small neural network turns them into a letter, and a letter only counts once it has held steady for several frames.",
        "The hard part is speed. A Raspberry Pi 4 took about 8 times longer per frame than my laptop. Switching to the lite hand model cut that time by about 42%.",
      ],
      role: "Team project, in progress. I work on the Raspberry Pi pipeline: setup, benchmarking, preprocessing and the live demo app.",
      tags: ["Python", "MediaPipe", "OpenCV", "ONNX Runtime", "Raspberry Pi"],
      links: [{ label: "View the code", url: "https://github.com/fadlulah-omitogun/asl-edge" }],
      video: "", poster: "",
      demo: "asl",
    },
    {
      id: "atlas", featured: true,
      name: "AtlasPrep",
      dates: "Dec 2025 – Jan 2026",
      summary: "A full-stack platform for practicing technical and behavioral interviews, managing resumes and tracking progress on a dashboard. Also known as InterviewAI.",
      details: [
        "Sign-in works with a password or with Google or GitHub, using JWTs and OAuth behind protected API routes.",
        "Resumes upload and preview in the app, with their details stored in PostgreSQL through Prisma and served by REST APIs with strict authorization and input validation.",
      ],
      role: "",
      tags: ["Next.js", "FastAPI", "PostgreSQL", "Prisma"],
      links: [],
      video: "https://www.youtube.com/watch?v=SFvH_qcGKZI", poster: "",
      demo: "atlas",
    },
  ],

  /* One card per degree. */
  education: [
    {
      degree: "B.S. in Computer Engineering",
      school: "University of Maryland, Baltimore County (UMBC)",
      dates: "Aug 2023 – Now",
      gpa: "3.7",
      coursework: ["Machine Learning", "Computer Vision", "VLSI", "Analog IC Design", "Electronic Circuits", "Programmable Logic Devices", "Embedded Systems", "Embedded C", "Operating Systems", "Data Structures"],
    },
    {
      degree: "B.S. in Mathematics",
      school: "University of Maryland, Baltimore County (UMBC)",
      dates: "Aug 2023 – Now",
      gpa: "3.7",
      coursework: ["Mathematical Analysis I", "Mathematical Analysis II", "Partial Differential Equations", "Parallel Computing", "Quantum Computing", "Mathematical Modeling"],
    },
  ],

  /* Newest first. kind is a short label: Research, Teaching, Industry... */
  experience: [
    {
      role: "Data Structures Teaching Fellow", place: "UMBC Computer Science and Electrical Engineering",
      dates: "Aug 2026 – Present", kind: "Teaching",
      points: [
        "Run weekly office hours on trees, graphs, hash tables and sorting, helping students debug their own implementations.",
        "Grade programming projects with detailed feedback on code quality and complexity.",
      ],
    },
    {
      role: "Undergraduate Research Intern", place: "Michigan State University, SROP",
      dates: "May – Jul 2026", kind: "Research",
      points: [
        "Designed and fabricated a wearable pulse oximeter PCB in Altium Designer, built around the AFE4400 analog front end and an ESP32 with wireless data transfer.",
        "Extended a personalized pulse-oximetry bias-correction model with skin-pigmentation features and cross-device validation, making its error more even across subgroups.",
      ],
    },
    {
      role: "Undergraduate Researcher", place: "Clemson University, STEM REU",
      dates: "Jun – Jul 2025", kind: "Research",
      points: [
        "Trained a PyTorch regression model that predicts snap-through loads of bistable carbon-fiber laminates with 85% accuracy.",
        "Validated it with lab experiments and presented the work at the 12th Annual Summer Undergraduate Research Symposium.",
      ],
    },
    {
      role: "Undergraduate Teaching Assistant", place: "UMBC College of Natural and Mathematical Sciences",
      dates: "Sep 2024 – Dec 2025", kind: "Teaching",
      points: [
        "Led weekly discussion sections of 20 to 30 students in Multivariable Calculus, Mathematical Reasoning and Mathematical Analysis I.",
        "Ran quizzes and exams, and held regular office hours.",
      ],
    },
    {
      role: "Intern Software Developer", place: "TANTV",
      dates: "Feb – May 2024", kind: "Industry",
      points: [
        "Built a responsive React and Tailwind front end with secure sign-in that cut login errors by 20%.",
        "Wrote automated tests that reduced post-deployment bug reports by 15%.",
      ],
    },
  ],

  /* logo: a file name in assets/logos (without .svg). No logo? Use mono: "XY" for a lettered badge.
     usedIn: the projects or roles where you used it. Leave it [] if you'd rather not say. */
  skills: [
    { group: "Languages", items: [
      { name: "Python", logo: "python", usedIn: ["OnCall AI", "ASL on the Edge", "my AI4ALL Ignite project", "my Clemson research"] },
      { name: "C", logo: "c", usedIn: [] },
      { name: "C++", logo: "cpp", usedIn: [] },
      { name: "JavaScript", logo: "javascript", usedIn: [] },
      { name: "TypeScript", logo: "typescript", usedIn: ["College AI Schedule Advisor"] },
      { name: "SystemVerilog", mono: "SV", usedIn: ["my 8-bit CPU course project"] },
      { name: "Verilog", mono: "V", usedIn: [] },
      { name: "VHDL", mono: "VH", usedIn: [] },
      { name: "AVR Assembly", mono: "ASM", usedIn: [] },
      { name: "x86 Assembly", mono: "x86", usedIn: [] },
    ]},
    { group: "Machine learning and data", items: [
      { name: "PyTorch", logo: "pytorch", usedIn: ["my Clemson research"] },
      { name: "scikit-learn", logo: "sklearn", usedIn: ["my AI4ALL Ignite project"] },
      { name: "TensorFlow", logo: "tensorflow", usedIn: [] },
      { name: "pandas", logo: "pandas", usedIn: ["my AI4ALL Ignite project"] },
      { name: "NumPy", logo: "numpy", usedIn: ["ASL on the Edge"] },
      { name: "Matplotlib", logo: "matplotlib", usedIn: ["my AI4ALL Ignite project"] },
      { name: "OpenCV", logo: "opencv", usedIn: ["ASL on the Edge"] },
      { name: "MediaPipe", logo: "mediapipe", usedIn: ["ASL on the Edge"] },
      { name: "ONNX Runtime", logo: "onnx", usedIn: ["ASL on the Edge"] },
      { name: "Gemini API", logo: "gemini", usedIn: ["OnCall AI"] },
    ]},
    { group: "Embedded and hardware", items: [
      { name: "FPGA", mono: "FPGA", usedIn: ["my 8-bit CPU course project"] },
      { name: "ESP32", logo: "espressif", usedIn: ["my Michigan State research"] },
      { name: "Altium Designer", mono: "AD", usedIn: ["my Michigan State research"] },
      { name: "Raspberry Pi", logo: "raspberrypi", usedIn: ["ASL on the Edge"] },
      { name: "Arduino", logo: "arduino", usedIn: [] },
      { name: "ATmega328P", mono: "AVR", usedIn: [] },
      { name: "FreeRTOS", mono: "RTOS", usedIn: [] },
      { name: "LTspice", mono: "LT", usedIn: [] },
      { name: "Cadence", mono: "Cd", usedIn: [] },
      { name: "MATLAB", logo: "matlab", usedIn: [] },
    ]},
    { group: "Software and web", items: [
      { name: "React", logo: "react", usedIn: ["my TANTV internship", "my AI4ALL Ignite project", "College AI Schedule Advisor"] },
      { name: "Next.js", logo: "nextjs", usedIn: ["AtlasPrep"] },
      { name: "Tailwind CSS", logo: "tailwind", usedIn: ["my TANTV internship", "College AI Schedule Advisor"] },
      { name: "Express.js", logo: "express", usedIn: [] },
      { name: "FastAPI", logo: "fastapi", usedIn: ["OnCall AI", "AtlasPrep", "my AI4ALL Ignite project", "College AI Schedule Advisor"] },
      { name: "Prisma", logo: "prisma", usedIn: ["AtlasPrep"] },
      { name: "PostgreSQL", logo: "postgresql", usedIn: ["OnCall AI", "AtlasPrep"] },
      { name: "Docker", logo: "docker", usedIn: ["OnCall AI"] },
      { name: "AWS", logo: "aws", usedIn: ["OnCall AI"] },
      { name: "Streamlit", logo: "streamlit", usedIn: ["OnCall AI"] },
    ]},
  ],

};
