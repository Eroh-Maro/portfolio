import { MIN_CONSULTATION, PROJECT_TYPES, naira } from "./pricing";

const base = (id) => naira(PROJECT_TYPES.find((t) => t.id === id).base);

const services = [
  {
    id: "web",
    title: "Websites",
    text: "Landing pages, portfolios and business sites that load fast and work on every phone.",
    price: `From ${base("landing")}`,
    type: "landing",
  },
  {
    id: "apps",
    title: "Web apps and APIs",
    text: "Logins, user roles, dashboards, file uploads and automated email, built with Node.js, Express, MongoDB and React. This is what I do most.",
    price: `Usually from ${base("webapp")}`,
    type: "webapp",
  },
  {
    id: "design",
    title: "UI design",
    text: "Screens designed in Figma before any code is written, so you can change your mind cheaply.",
    price: `Usually from ${base("design")}`,
    type: "design",
  },
  {
    id: "consultation",
    title: "Consultation",
    text: "Help choosing a stack, planning the build, or getting a project that is stuck moving again.",
    price: `From ${naira(MIN_CONSULTATION)} a month`,
    type: "consultation",
  },
];

export default services;
