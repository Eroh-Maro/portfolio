import { useCallback, useState } from "react";
import { flushSync } from "react-dom";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const root = document.documentElement;

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private browsing can block storage. The choice still works for this visit.
  }
}

export default function App() {
  // index.html has already set both of these before React starts.
  const [theme, setTheme] = useState(root.dataset.theme);
  const [role, setRole] = useState(root.dataset.role);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    save("theme", next);
    setTheme(next);
  };

  const chooseRole = useCallback((next) => {
    const apply = () => {
      root.dataset.role = next;
      flushSync(() => setRole(next));
    };
    save("role", next);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !calm) document.startViewTransition(apply);
    else apply();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Outlet context={{ role, chooseRole }} />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
