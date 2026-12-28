import jwAdvisory from "../assets/jw-advisory.webp";
import jwProfile from "../assets/jw-profile.webp";
import apex from "../assets/apex-legal.webp";
import quizApp from "../assets/quiz-app.webp";
import studentPortal from "../assets/student-portal.webp";
import bookStore from "../assets/book-store.webp";

const projects = [
  {
    slug: "jw-courtship-advisory",
    title: "JW Courtship Advisory",
    tagline: "Matchmaking platform, live for a client",
    image: jwAdvisory,
    gallery: [{ src: jwProfile, alt: "The profile application form with personal, spiritual, preference and contact sections" }],
    summary:
      "A private matchmaking service for Jehovah’s Witnesses. Members apply with a profile, and staff review, assign and match them from an admin dashboard.",
    fact: "52 API operations across 11 modules",
    role: "Backend developer, client project",
    access: ["Super Admin", "Admin", "Coordinator"],
    work: [
      "Designed the backend with JWT authentication and separate access for Super Admin, Admin and Coordinator accounts",
      "Built the full profile workflow in MongoDB, with photo uploads to Cloudinary",
      "Built admin assignment, profile ownership and international matching",
      "Sent automated email through Hostinger SMTP with Nodemailer",
      "Took out the BullMQ and Redis queues and called the services directly, which left less to run in production",
      "Deployed it to Hostinger and traced a production 503 to missing environment variables",
    ],
    stack: ["Node.js", "Express", "MongoDB", "JWT", "Cloudinary", "Multer", "Nodemailer", "Helmet", "Express Validator", "Hostinger"],
    liveUrl: "https://jehovahwitness-advisory.com/",
    code: [{ label: "Code on GitHub", url: "https://github.com/Eroh-Maro/Jehova-witness-courtship-advisory" }],
  },
  {
    slug: "apex-legal",
    title: "Apex Legal",
    tagline: "Case management for law firms",
    image: apex,
    summary:
      "The winning capstone at TechCrush’s backend bootcamp. A law firm uses it to manage clients, cases, hearings and documents, and each of its five kinds of staff gets their own access.",
    fact: "51 REST endpoints across 8 modules",
    role: "Backend team lead",
    access: ["Admin", "Lawyer", "Secretary", "Practice Manager", "Paralegal"],
    work: [
      "Led the backend team from architecture to delivery",
      "Designed JWT authentication with access rules for five roles",
      "Built an audit log that records 10+ types of event for compliance",
      "Handled document uploads with Cloudinary and Multer",
      "Scheduled background jobs with Node Cron and sent email notifications with Nodemailer",
    ],
    stack: ["Node.js", "Express", "MongoDB", "JWT", "Cloudinary", "Multer", "Node Cron", "Nodemailer"],
    liveUrl: "https://apex-legal-frontend.vercel.app/",
    code: [{ label: "Code on GitHub", url: "https://github.com/Eroh-Maro/apex-legal" }],
  },
  {
    slug: "siwes-quiz",
    title: "SIWES Quiz",
    tagline: "The quiz app I tested my students with",
    image: quizApp,
    summary:
      "I taught two sets of students and needed a fair way to test them after class. Each student picks their set, gets the 30 questions in their own order, and is marked automatically.",
    fact: "96 student submissions recorded",
    role: "Full-stack developer",
    access: ["First Set", "Second Set"],
    work: [
      "Shuffled the questions separately for every student, so neighbours don’t see the same order",
      "Showed each set only the quiz prepared for it",
      "Scored every submission automatically and stored it",
      "Used it with my own students during their industrial training",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Vercel"],
    liveUrl: "https://siwes-quiz-app-frontend.vercel.app/",
    code: [
      { label: "Frontend code", url: "https://github.com/Eroh-Maro/siwes-quiz-app-frontend" },
      { label: "Backend code", url: "https://github.com/Eroh-Maro/SIWES-quiz-app-backend" },
    ],
  },
  {
    slug: "student-portal",
    title: "Student Portal",
    tagline: "Course registration and records",
    image: studentPortal,
    summary:
      "A university portal where students register courses and see their records, and admins manage them.",
    fact: "Students and admins see different views",
    role: "Full-stack developer",
    access: ["Student", "Admin"],
    work: [
      "Designed access so students and admins each see their own views",
      "Tuned the MongoDB queries behind result lookups",
      "Built login with a matric number or email, sign-up and password reset",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://student-portal-frontend-maoy.vercel.app/",
    code: [
      { label: "Frontend code", url: "https://github.com/Eroh-Maro/student-portal-frontend" },
      { label: "Backend code", url: "https://github.com/Eroh-Maro/Eroh-Maro-student-portal-backend" },
    ],
  },
  {
    slug: "book-store",
    title: "Book Store",
    tagline: "Online shop for books",
    image: bookStore,
    summary:
      "A shop where readers browse, search and order books. The cart is still there after a refresh or a new login.",
    fact: "Cart survives refreshes and logins",
    role: "Full-stack developer",
    access: ["Reader"],
    work: [
      "Added Firebase Authentication, with sessions held in React Context",
      "Structured state in Redux Toolkit with separate slices for books, cart and orders",
      "Built a responsive product grid with filtering and search",
      "Kept the cart between sessions",
    ],
    stack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Firebase Auth", "Tailwind CSS"],
    liveUrl: "https://book-store-frontend-hgdn.vercel.app",
    code: [
      { label: "Frontend code", url: "https://github.com/Eroh-Maro/book-store-frontend" },
      { label: "Backend code", url: "https://github.com/Eroh-Maro/book-store-backend" },
    ],
  },
];

export default projects;
