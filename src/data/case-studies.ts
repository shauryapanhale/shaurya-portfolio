import { STROLL_PHONE } from "@/data/image-dims";

export type Shot = { src: string; width: number; height: number; alt: string };
export type Point = { title: string; text: string };
export type CaseStudy = {
  slug: string;
  kind: "wide" | "phone";
  tagline: string;
  overview: string;
  problems: Point[];
  solutions: Point[];
  facts: { label: string; value: string }[];
  builtWith: string[];
  shots: Shot[];
};

export const CASES: Record<string, CaseStudy> = {
  shipwise: {
    slug: "shipwise",
    kind: "wide",
    tagline: "One clear freight decision: fix now, wait, or mix.",
    overview:
      "ShipWise is an AI-powered decision-support platform that helps shipping companies decide whether to fix freight now, wait for a better rate, or choose the right mix of spot and forward contracts. It brings freight rates, port delays and vessel feasibility together into one explainable recommendation.",
    problems: [
      { title: "Markets move after you decide", text: "Freight rates can rise or fall the moment a decision is made, so timing feels like a gamble." },
      { title: "Waiting has a hidden cost", text: "A lower rate is worth nothing if the vessel then sits in port congestion and pays for the delay." },
      { title: "Not every vessel fits every port", text: "Physical limits mean some attractive options are simply impossible to operate." },
      { title: "Black boxes do not get approved", text: "Chartering teams need a reason they can defend, not just a number from a model." },
    ],
    solutions: [
      { title: "One recommendation", text: "Rate outlook, port delay and vessel feasibility are combined into a single cost-based answer: fix now, wait, or best contract mix." },
      { title: "Honest uncertainty", text: "Every outlook comes as a range with a probability that waiting actually pays off, not a single confident number." },
      { title: "Delay risk built in", text: "Expected waiting time and demurrage exposure are weighed against the possible saving before anything is advised." },
      { title: "Feasibility first", text: "Options a vessel cannot physically use are removed before a recommendation is made." },
      { title: "Explained and traceable", text: "Each recommendation shows what drove it, and every decision is logged for audit." },
    ],
    facts: [
      { label: "Role", value: "ML Engineer, Backend Developer" },
      { label: "Recognition", value: "Top 100 of 550 teams, SIH 2026 internal selection (team lead)" },
      { label: "Domain", value: "Maritime freight procurement" },
    ],
    builtWith: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "PostgreSQL"],
    shots: [{ src: "/images/projects/shipwise.jpg", width: 1600, height: 726, alt: "ShipWise dashboard" }],
  },
  "krishisat-ai": {
    slug: "krishisat-ai",
    kind: "wide",
    tagline: "Satellites that show what is growing, what is thirsty, and how much to irrigate.",
    overview:
      "KrishiSat AI is a satellite-powered agricultural decision-support platform for Maharashtra. It turns freely available satellite imagery, weather and soil context into three practical answers for farmland: what is growing, whether it is stressed, and how much water it needs.",
    problems: [
      { title: "Nobody knows what is growing where", text: "Crop maps are slow, manual and already out of date by the time they arrive." },
      { title: "Stress is seen too late", text: "By the time dryness is visible from the ground, yield has already been lost." },
      { title: "Irrigation is guesswork", text: "Water is over- or under-applied because the real shortfall is never measured." },
      { title: "Clouds hide the fields", text: "In the monsoon, ordinary satellite imagery is blind exactly when decisions matter most." },
    ],
    solutions: [
      { title: "Crop identification", text: "Recognises the major crops of Maharashtra from how they change through the season." },
      { title: "Moisture-stress detection", text: "Flags farmland from no stress through to severe stress, early enough to act." },
      { title: "Irrigation advice", text: "Turns crop, weather and water shortfall into a clear requirement: none, low, moderate or high." },
      { title: "Sees through the monsoon", text: "Combines optical and radar satellite data so cloud cover does not blind the system." },
      { title: "Map-first dashboard", text: "Analytics, operations view and downloadable reports in one place." },
    ],
    facts: [
      { label: "Role", value: "ML Engineer, Backend Developer, DevOps / Deployment Engineer" },
      { label: "Context", value: "Built for the ISRO PS6 hackathon" },
      { label: "Region", value: "Maharashtra, India" },
      { label: "Stage", value: "Working prototype" },
    ],
    builtWith: ["Python", "FastAPI", "Google Earth Engine", "Sentinel-1 and 2", "Machine Learning"],
    shots: [{ src: "/images/projects/krishisat.jpg", width: 1600, height: 726, alt: "KrishiSat AI operations map" }],
  },
  stroll: {
    slug: "stroll",
    kind: "phone",
    tagline: "Know which metro entrance is safe before you get there.",
    overview:
      "Stroll is a community-driven app that makes Pune Metro station entrances safer and more accessible. Anyone can film an entrance, get an AI walkability score, and share it so people who need a safe way in can choose the right station and the right exit.",
    problems: [
      { title: "Clean stations, hard entrances", text: "Pune's new metro stations are well kept inside, but potholes, loose stones, mud and parked scooters make the way in difficult." },
      { title: "It hurts some people the most", text: "Wheelchair users who need a ramp, people with low vision and senior citizens feel it first and hardest." },
      { title: "Complaints go nowhere", text: "Issues are reported one by one, with no evidence and no shared picture, so authorities have little to act on." },
    ],
    solutions: [
      { title: "Walkability score", text: "Film a 30-second video of an entrance and AI rates how walkable it is." },
      { title: "Community data", text: "Everyone can see the scores, so a person with a mobility need can pick the safest station and entrance." },
      { title: "One-tap complaints", text: "A ready-made email to the authorities with real frames from the video attached. You only press send." },
      { title: "Live status reports", text: "Commuters report broken lifts, escalators or stairs and others confirm if the problem is still there." },
      { title: "AI Assist", text: "Point the phone ahead and a voice guides you like a caretaker, for example warning of a pothole and telling you to go left." },
    ],
    facts: [
      { label: "Role", value: "Idea Generation, Backend Development" },
      { label: "Recognition", value: "1st place - Build with Gemini, GDG Pune" },
      { label: "Team", value: "With Sanika Deshmukh and Nakshatra Kakani" },
      { label: "Where", value: "Pune Metro" },
    ],
    builtWith: ["Google Gemini API", "Firebase", "JavaScript", "Computer Vision"],
    shots: [{ src: "/images/projects/stroll-phone.png", width: STROLL_PHONE.width, height: STROLL_PHONE.height, alt: "Stroll app home screen" }],
  },
};