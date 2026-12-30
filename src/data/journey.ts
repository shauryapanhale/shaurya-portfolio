export type JourneyKind = "education" | "experience" | "honour";

export type JourneyStat = {
  prefix?: string;
  value: number;
  suffix?: string;
  decimals?: number;
};

export type JourneyEntry = {
  id: string;
  kind: JourneyKind;
  chapter: string;
  period: string;
  title: string;
  org: string;
  description?: string;
  meta?: string;
  logo?: string;
  logoInitials?: string;
  photo?: string;
  photoCaption?: string;
  stat?: JourneyStat;
  celebrate?: boolean;
  now?: boolean;
};

export const journey: JourneyEntry[] = [
  {
    id: "school",
    kind: "education",
    chapter: "Foundations",
    period: "Mar 2022 - Feb 2023",
    title: "10th, ICSE Board",
    org: "Gopalan National School",
    description: "Completed ICSE Class 10 with 90%.",
    meta: "Bangalore, Karnataka",
    logo: "/images/journey/gopalan.png",
    logoInitials: "GNS",
    stat: { value: 90, suffix: "%" },
  },
  {
    id: "diploma",
    kind: "education",
    chapter: "Foundations",
    period: "Aug 2023 - May 2026",
    title: "Diploma in Computer Science and Engineering (AI and Data Science)",
    org: "Dr. Vishwanath Karad MIT World Peace University",
    description: "Three years of hands-on computer science, AI and data science.",
    meta: "Pune, Maharashtra",
    logo: "/images/journey/mitwpu.png",
    logoInitials: "MIT",
    stat: { prefix: "CGPA ", value: 9.1, decimals: 2 },
  },
  {
    id: "ignisia",
    kind: "experience",
    chapter: "Building and organising",
    period: "Mar 2026 - Apr 2026",
    title: "Committee Member",
    org: "Ignisia AI Hackathon 2026",
    description:
      "Helped run the hackathon at MIT-WPU, Pune: event planning, team coordination, and on-ground operations so participating teams could work smoothly.",
    meta: "Pune, Maharashtra",
    photo: "/images/journey/ignisia.jpeg",
    photoCaption: "Ignisia AI Hackathon 2026",
  },
  {
    id: "ignisia-club",
    kind: "experience",
    chapter: "Building and organising",
    period: "Aug 2026 - Dec 2026",
    title: "Club Member",
    org: "Ignisia Club",
    meta: "Pune, Maharashtra",
    logo: "/images/issuers/ignisia.png",
    logoInitials: "IG",
  },
  {
    id: "sih",
    kind: "honour",
    chapter: "Building and organising",
    period: "Sep 2026",
    title: "Top 100 teams - SIH 2026 internal selection",
    org: "MIT World Peace University",
    description:
      "As leader of Team ShipWise, cleared two rounds of MIT-WPU's internal selection for Smart India Hackathon 2026. Built together with Rutav Mehta, Sanika Deshmukh, Shriya Sabnis, Gargi Yekhande, and Gayatri Swami.",
    stat: { prefix: "Top ", value: 100, suffix: " of 550 teams" },
    photo: "/images/journey/sih.jpeg",
    photoCaption: "Team ShipWise, SIH 2026",
  },
  {
    id: "incubex",
    kind: "experience",
    chapter: "Building and organising",
    period: "Sep 2026 - Oct 2026",
    title: "Event Coordinator",
    org: "Incubex'26 - From Vision to Venture, by Ignisia Club",
    description:
      "Coordinated a technology and innovation project exhibition at MIT-WPU, Pune: event planning, team management, venue and logistics coordination, participant communication, and on-ground execution.",
    meta: "Pune, Maharashtra",
    photo: "/images/journey/incubex.jpeg",
    photoCaption: "Incubex'26",
  },
  {
    id: "rank",
    kind: "honour",
    chapter: "Recognition",
    period: "Oct 2026",
    title: "4th rank - Integrated B.Tech",
    org: "MIT World Peace University",
    description:
      "Secured 4th rank in the Integrated B.Tech degree programme at MIT World Peace University, Pune, for strong academic performance and consistent dedication.",
    stat: { prefix: "Rank ", value: 4 },
    photo: "/images/journey/convocation.jpeg",
    photoCaption: "Convocation - MIT-WPU",
  },
  {
    id: "gdg",
    kind: "honour",
    chapter: "Recognition",
    period: "Dec 2026",
    title: "1st place - Build with Gemini: Pune Metro Edition",
    org: "GDG Pune",
    description:
      "Won 1st place out of 180+ teams (350+ participants) with Stroll, a Gemini-powered community app that rates the walkability of metro station entrances for wheelchair users, people with low vision, and senior citizens. Built with Sanika Deshmukh and Nakshatra Kakani, and presented at Metro Bhavan.",
    stat: { prefix: "INR ", value: 25000 },
    celebrate: true,
    photo: "/images/journey/gdg.jpeg",
    photoCaption: "GDG Pune - Build with Gemini",
  },
  {
    id: "btech",
    kind: "education",
    chapter: "Now",
    period: "2026 - Present",
    title: "B.Tech, Artificial Intelligence and Data Science",
    org: "Dr. Vishwanath Karad MIT World Peace University",
    description: "Currently studying and building at MIT-WPU, Pune.",
    meta: "Pune, Maharashtra",
    logo: "/images/journey/mitwpu.png",
    logoInitials: "MIT",
    now: true,
  },
];