export type Category = "Hackathon" | "Project Expo" | "Course" | "Appreciation" | "Degree";

export type IssuerVisual =
  | { kind: "logo"; src: string; initials: string }
  | { kind: "brand"; slug: string; hex: string; fallback: string }
  | { kind: "text"; text: string; color: string };

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  category: Category;
  issued: string;
  image: string;
  skills: string[];
  visual: IssuerVisual;
  link?: string;
  credentialId?: string;
  extra?: IssuerVisual[];
};

export const CATEGORY_COLOR: Record<Category, string> = {
  Hackathon: "#a78bfa",
  "Project Expo": "#34d399",
  Course: "#60a5fa",
  Appreciation: "#fbbf24",
  Degree: "#fb7185",
};

const MIT: IssuerVisual = { kind: "logo", src: "/images/journey/mitwpu.png", initials: "MIT" };
const AVINYA: IssuerVisual = { kind: "logo", src: "/images/issuers/avinya.png", initials: "AV" };
const IGNISIA: IssuerVisual = { kind: "logo", src: "/images/issuers/ignisia.png", initials: "IG" };
const LI = "https://www.linkedin.com/in/shaurya-panhale/overlay/Certifications/";
const PID = "/treasury/?profileId=ACoAAFdLYlUBR9F-Mi1EfONpF6GTCTOkX4uAZ9Y";

export const certificates: Certificate[] = [
  {
    id: "degree",
    title: "Integrated B.Tech Degree",
    issuer: "MIT World Peace University",
    category: "Degree",
    issued: "Aug 2023 - May 2026",
    image: "/images/certificates/degree.jpeg",
    skills: [],
    visual: MIT,
    link: LI + "1371904551" + PID,
  },
  {
    id: "sih",
    title: "Smart India Hackathon",
    issuer: "Government of India",
    category: "Hackathon",
    issued: "Sep 2026",
    image: "/images/certificates/sih.jpeg",
    skills: ["Back-End Web Development"],
    visual: { kind: "logo", src: "/images/issuers/sih.png", initials: "SIH" },
    link: LI + "1371152443" + PID,
  },
  {
    id: "isro-hackathon",
    title: "Bhartiya Antarashtriya Hackathon",
    issuer: "ISRO - Indian Space Research Organisation",
    category: "Hackathon",
    issued: "Jul 2026",
    image: "/images/certificates/isro-hackathon.jpeg",
    skills: ["Back-End Web Development", "Satellite Imagery"],
    visual: { kind: "logo", src: "/images/issuers/isro.png", initials: "ISRO" },
    link: LI + "1370721362" + PID,
  },
  {
    id: "vishwanova",
    title: "Vishwanova Project Expo",
    issuer: "MIT World Peace University",
    category: "Project Expo",
    issued: "Apr 2026",
    image: "/images/certificates/vishwanova.jpeg",
    skills: ["Back-End Web Development", "Machine Learning"],
    visual: MIT,
    extra: [AVINYA],
    link: LI + "1369556897" + PID,
  },
  {
    id: "ignisia",
    title: "Certificate of Appreciation - Ignisia AI Hackathon",
    issuer: "MIT World Peace University",
    category: "Appreciation",
    issued: "Apr 2026",
    image: "/images/certificates/ignisia.jpeg",
    extra: [IGNISIA],
    skills: [],
    visual: MIT,
  },
  {
    id: "innovasion",
    title: "Innovasion Project Expo",
    issuer: "MIT World Peace University",
    category: "Project Expo",
    issued: "Feb 2026",
    image: "/images/certificates/innovasion.jpeg",
    skills: ["Back-End Web Development"],
    visual: MIT,
    link: LI + "1369451971" + PID,
  },
  {
    id: "java-scalar",
    title: "Java Course - Mastering the Fundamentals",
    issuer: "Scalar Topics",
    category: "Course",
    issued: "Oct 2025",
    image: "/images/certificates/java-scalar.jpeg",
    skills: ["Java"],
    visual: { kind: "brand", slug: "openjdk", hex: "#ED8B00", fallback: "J" },
    link: LI + "1368575650" + PID,
  },
  {
    id: "powerbi-simplilearn",
    title: "Power BI for Beginners",
    issuer: "Simplilearn",
    category: "Course",
    issued: "Sep 2025",
    image: "/images/certificates/powerbi-simplilearn.jpeg",
    skills: [],
    visual: { kind: "brand", slug: "powerbi", hex: "#E8B600", fallback: "BI" },
    link: LI + "1368126643" + PID,
  },
  {
    id: "udemy-js-fullstack",
    title: "Complete JavaScript Full Stack Course 2025 From A to Z",
    issuer: "Udemy",
    category: "Course",
    issued: "Jun 2025",
    image: "/images/certificates/udemy-js-fullstack.jpeg",
    skills: ["Node.js", "React.js"],
    visual: { kind: "brand", slug: "udemy", hex: "#A435F0", fallback: "U" },
    link: "https://ude.my/UC-2c6f5d01-3333-43dd-a90d-68dc4935626b",
    credentialId: "UC-2c6f5d01-3333-43dd-a90d-68dc4935626b",
  },
  {
    id: "hackmit-workathon",
    title: "HackMIT Workathon 2025",
    issuer: "MIT World Peace University",
    category: "Hackathon",
    issued: "Mar 2024",
    image: "/images/certificates/hackmit-workathon.jpeg",
    skills: ["Python", "Back-End Web Development"],
    visual: MIT,
    link: LI + "1369332859" + PID,
  },
];