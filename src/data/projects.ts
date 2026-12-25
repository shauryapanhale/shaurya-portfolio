import type { FeaturedProject, OtherProject } from "./types";

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "shipwise",
    title: "ShipWise",
    pitch:
      "An AI-powered maritime freight-procurement platform that combines freight forecasting, port congestion prediction, and vessel feasibility to recommend the most cost-effective decision: fix now, wait, or optimise contract mix.",
    role: ["ML Engineer", "Backend Developer"],
    stack: [
      "Python", "FastAPI", "Next.js", "React", "TypeScript", "LightGBM",
      "Scikit-learn", "SHAP", "PuLP/CBC", "PostgreSQL", "Redis", "Pandas",
      "Docker", "Railway", "Leaflet",
    ],
    image: "/images/projects/shipwise.jpg",
    width: 1600,
    height: 726,
  },
  {
    slug: "krishisat-ai",
    title: "KrishiSat AI",
    pitch:
      "A satellite-powered agricultural intelligence platform that uses AI, Sentinel-1/2 imagery, and crop-water physics to identify crops, detect moisture stress, and generate irrigation recommendations across Maharashtra.",
    role: ["ML Engineer", "Backend Developer", "DevOps / Deployment Engineer"],
    stack: [
      "Python", "FastAPI", "Google Earth Engine", "Sentinel-1", "Sentinel-2",
      "XGBoost", "Scikit-learn", "K-Means", "FAO-56", "ERA5", "Pandas",
      "Streamlit", "HTML", "CSS", "JavaScript",
    ],
    image: "/images/projects/krishisat.jpg",
    width: 1600,
    height: 726,
  },
  {
    slug: "stroll",
    title: "Stroll",
    pitch:
      "An AI-powered community accessibility platform that analyses Pune Metro entrances, scores walkability, and helps commuters, especially people with disabilities, navigate safer routes through real-time reports and Gemini-powered visual assistance.",
    role: ["Idea Generation", "Backend Development"],
    stack: [
      "Google Gemini API", "Firebase", "JavaScript", "HTML", "CSS",
      "Computer Vision", "Video Analysis", "Geolocation", "Camera API",
      "Email Integration",
    ],
    image: "/images/projects/stroll-wide.jpg",
    width: 1600,
    height: 726,
    badge: "1st place - Build with Gemini, GDG Pune",
  },
];

export const otherProjects: OtherProject[] = [
  {
    slug: "cramwise",
    title: "CramWise",
    pitch:
      "An AI mock-exam platform: upload your notes and a sample paper, get exam questions generated from them, take a webcam-proctored exam, and get answers graded by meaning, not keywords. AI runs locally through Ollama, so inference costs nothing.",
    stack: ["Next.js", "TypeScript", "Node.js", "FastAPI", "Supabase", "Ollama (Phi-3)", "OpenCV"],
  },
  {
    slug: "eva",
    title: "EVA",
    pitch:
      "Combines Whisper speech recognition, OmniParser computer vision, and custom ML models for desktop automation, with 95%+ accuracy and under 600ms latency.",
    stack: ["Whisper", "Gemini", "Computer Vision", "Python"],
  },
  {
    slug: "nexcell",
    title: "Nexcell",
    pitch:
      "Predicts EV battery state of health from current, voltage, temperature, and impedance, using an XGBoost model served through a FastAPI backend on AWS EC2.",
    stack: ["XGBoost", "Python", "FastAPI", "AWS EC2"],
  },
  {
    slug: "kisaan-setu",
    title: "Kisaan Setu",
    pitch:
      "An ML-powered platform that predicts optimal crops from soil and environmental parameters, helping reduce farmer debt and crop failures across India.",
    stack: ["Python", "ML", "FastAPI", "React"],
  },
  {
    slug: "blue-carbon-credits-wallet",
    title: "Blue Carbon Credits Wallet",
    pitch:
      "A blockchain wallet for trading and verifying Blue Carbon Credits, built for ADCET Hackathon 2025 to bring transparent, tamper-proof infrastructure to a market hit by fraud and double-counting.",
    stack: ["Solidity", "Ethereum", "Web3.js", "Smart Contracts"],
  },
  {
    slug: "study-buddy",
    title: "Study Buddy",
    pitch:
      "An educational web app with a 3D avatar that explains any topic with voice synchronization, combining AI, Three.js animation, and text-to-speech.",
    stack: ["React", "Three.js", "TTS", "AI"],
  },
  {
    slug: "esra",
    title: "ESRA",
    pitch:
      "Emergency Situation Rescue Assistance: one-tap SOS that forwards your location to nearby agencies, with an offline cached database for zero-connectivity access and real-time ETA updates.",
    stack: ["React Native", "Geolocation", "Offline DB"],
  },
  {
    slug: "fitz-ai",
    title: "Fitz.ai",
    pitch:
      "Personalized outfit recommendations and virtual try-on using AI, reducing decision fatigue and promoting sustainable wardrobe use.",
    stack: ["Python", "AI", "React", "Computer Vision"],
  },
  {
    slug: "splitbuddy",
    title: "SplitBuddy",
    pitch:
      "Groups split bills and pay via UPI directly in the app, built with React Native and Supabase for real-time sync and authentication.",
    stack: ["React Native", "Supabase", "UPI"],
  },
  {
    slug: "english-to-sql",
    title: "English to SQL Converter",
    pitch:
      "Translates plain English questions into SQL using the Gemini 1.0 API, making database access easy for non-technical users.",
    stack: ["Gemini API", "Python", "SQL", "NLP"],
  },
  {
    slug: "capstone-registration-portal",
    title: "Capstone Registration Portal",
    pitch:
      "A web portal for MIT-WPU capstone registrations with AI-powered duplicate idea detection and multi-role access for students, faculty, and admins.",
    stack: ["React", "Node.js", "MongoDB"],
  },
];