import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import "@fontsource-variable/familjen-grotesk";
import "./index.css";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import CertificationDetail from "./pages/CertificationDetail.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import Hire from "./pages/Hire.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "projects", element: <Projects /> },
      { path: "projects/:slug", element: <ProjectDetail /> },
      { path: "certifications/:slug", element: <CertificationDetail /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      // Old address, kept so existing links still work.
      { path: "servicesPage", element: <Navigate to="/services" replace /> },
      { path: "contact", element: <Contact /> },
      { path: "hire", element: <Hire /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
