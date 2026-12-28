// Prices in naira. Used by the estimate form and the services page.
export const PROJECT_TYPES = [
  { id: "landing", label: "Landing page", base: 250000 },
  { id: "portfolio", label: "Portfolio website", base: 350000 },
  { id: "business", label: "Business website", base: 450000 },
  { id: "webapp", label: "Web application", base: 700000 },
  { id: "mvp", label: "First version of a product (MVP)", base: 900000 },
  { id: "design", label: "UI design only", base: 300000 },
  { id: "consultation", label: "Consultation", base: 0 },
];

export const CONSULTATION = [
  { id: "1m", label: "1 month", price: 100000 },
  { id: "2m", label: "2 months", price: 200000 },
  { id: "3m", label: "3 months", price: 325000 },
];

export const PAGES = [
  { id: "1-3", label: "1 to 3", price: 0 },
  { id: "4-6", label: "4 to 6", price: 80000 },
  { id: "7-10", label: "7 to 10", price: 150000 },
  { id: "10+", label: "More than 10", price: 220000 },
];

export const FEATURES = [
  { id: "contact", label: "Contact form", price: 30000 },
  { id: "blog", label: "Blog", price: 60000 },
  { id: "deployment", label: "Put online for you", price: 60000 },
  { id: "booking", label: "Bookings", price: 100000 },
  { id: "auth", label: "User accounts and login", price: 120000 },
  { id: "api", label: "API", price: 120000 },
  { id: "database", label: "Database", price: 150000 },
  { id: "payments", label: "Payments", price: 180000 },
  { id: "admin", label: "Admin dashboard", price: 220000 },
];

export const TIMELINES = [
  { id: "rush", label: "Less than 2 weeks", multiplier: 1.4 },
  { id: "normal", label: "2 to 4 weeks", multiplier: 1.15 },
  { id: "relaxed", label: "1 to 2 months", multiplier: 1 },
  { id: "flexible", label: "I’m flexible", multiplier: 0.95 },
];

export const MIN_PROJECT = 250000;
export const MIN_CONSULTATION = 100000;

export const naira = (n) => `₦${n.toLocaleString("en-NG")}`;

const find = (list, id) => list.find((x) => x.id === id);

export function estimate({ type, pages, features, timeline, duration }) {
  const consultation = type === "consultation";
  let total;
  if (consultation) {
    total = find(CONSULTATION, duration)?.price ?? 0;
  } else {
    total = find(PROJECT_TYPES, type)?.base ?? 0;
    if (total) {
      total += find(PAGES, pages)?.price ?? 0;
      total += features.reduce((sum, id) => sum + (find(FEATURES, id)?.price ?? 0), 0);
      total *= find(TIMELINES, timeline)?.multiplier ?? 1;
    }
  }
  const exact = Math.round(total);
  const min = consultation ? MIN_CONSULTATION : MIN_PROJECT;
  return {
    exact,
    low: Math.max(Math.round(exact * 0.9), min),
    high: Math.round(exact * 1.1),
  };
}
