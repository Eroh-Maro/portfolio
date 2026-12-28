// The three passes in the hero. Each one changes the answer, the buttons
// and the order of the sections on the home page.
// Share a direct link to one with ?for=hiring, ?for=client or ?for=student.
export const roles = [
  {
    id: "hiring",
    label: "I’m hiring",
    hint: "For a team or company",
    answer:
      "I’m a Computer Science student at Delta State University. I built the backend of a matchmaking platform that is live for a client, and led the backend team on the winning project of our bootcamp. I’m looking for remote internships and junior backend or full-stack roles.",
    primary: { label: "See my work", to: "/#work" },
    secondary: { label: "Contact me", to: "/contact" },
    showCv: true,
    order: ["work", "certificates", "teaching", "services"],
  },
  {
    id: "client",
    label: "I need something built",
    hint: "For a business or idea",
    answer:
      "Tell me what you need and I’ll design it, build it and put it online. Pick your pages and features in the estimate form and you’ll see a price range before you send anything.",
    primary: { label: "Get an estimate", to: "/hire" },
    secondary: { label: "See services", to: "/#services" },
    order: ["services", "work", "certificates", "teaching"],
  },
  {
    id: "student",
    label: "I’m learning to code",
    hint: "For students and beginners",
    answer:
      "I started teaching myself before university, mostly without a mentor. Since then I’ve trained 60+ students in web development. If you’re stuck or just starting, look at the path I took, then send me a message.",
    primary: { label: "See the path I took", to: "/about" },
    secondary: { label: "Ask me something", to: "/contact" },
    order: ["teaching", "certificates", "work", "services"],
  },
];
