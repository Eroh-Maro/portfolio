import techcrushCert from "../assets/techcrush-cert.webp";
import techcrushRank from "../assets/techcrush-rank.webp";
import presloadedCert from "../assets/presloaded-cert.webp";
import presloadedGrad from "../assets/presloaded-graduation.webp";
import hamplusCert from "../assets/hamplus-cert.webp";
import hamplusGroup from "../assets/hamplus-group.webp";

const certifications = [
  {
    slug: "techcrush-backend",
    title: "Backend Development",
    issuer: "TechCrush",
    date: "June 2026",
    duration: "15 weeks",
    image: techcrushCert,
    size: [1500, 1069],
    fact: "90/100 overall, and lead of the winning project",
    description:
      "A 15-week scholarship bootcamp on building secure server-side applications. I scored 90/100 overall and led the backend team for Group 11, whose capstone, Apex Legal, was the winning project.",
    role: "Lead backend developer, Group 11",
    highlights: [
      "Led the architecture and build of Apex Legal, the winning capstone",
      "Scored 90/100 overall",
      "Reached first place on the student leaderboard",
    ],
    skills: ["Node.js", "Express", "MongoDB", "JWT authentication", "REST APIs"],
    credentialId: "TEC-E5F11ED5",
    project: { label: "See Apex Legal", to: "/projects/apex-legal" },
    photos: [
      { src: techcrushRank, w: 508, h: 452, alt: "TechCrush leaderboard card showing Eroh Oghenemaro Divine in first place", caption: "First on the TechCrush leaderboard" },
    ],
  },
  {
    slug: "presloaded-academy",
    title: "Web Development",
    issuer: "Presloaded Academy",
    date: "June 2026",
    duration: "6 months",
    image: presloadedCert,
    size: [1500, 1061],
    fact: "Captained the team that won the hackathon",
    description:
      "A 6-month program that went from the fundamentals to working web applications. I was captain of Tech Titans. We won the Humans vs AI debate, then won the hackathon with Connect Abraka, a platform that helps tech professionals in Abraka find each other.",
    role: "Team captain, Tech Titans",
    highlights: [
      "Won the hackathon with Connect Abraka",
      "Won the Humans vs AI debate",
    ],
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB"],
    photos: [
      { src: presloadedGrad, w: 1080, h: 720, alt: "Seven people standing together at the Presloaded Academy graduation", caption: "Graduation at Presloaded Academy" },
    ],
  },
  {
    slug: "hamplus-frontend",
    title: "Front-end Development",
    issuer: "Hamplus Hub",
    date: "December 2025",
    duration: "3 months",
    image: hamplusCert,
    size: [1500, 1159],
    fact: "One of 5 picked from my department",
    description:
      "A front-end scholarship run with NACOS DELSU, the computing students' association at my university. I was one of 5 students selected from my department.",
    highlights: ["Selected as one of 5 from my department"],
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "Font Awesome"],
    credentialId: "HH-ND/WB_FE/2025/001",
    photos: [
      { src: hamplusGroup, w: 720, h: 515, alt: "Seven people standing in front of a banner of tech community logos", caption: "With the Hamplus Hub group" },
    ],
  },
];

export default certifications;
