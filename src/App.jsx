import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

import Home from "./pages/home/Home";

import { AnimatePresence } from "framer-motion";

import { LanguageProvider } from "./context/LanguageContext";

const Projects = lazy(() => import("./pages/projects/Projects"));
const Archive = lazy(() => import("./pages/archive/Archive"));
const Information = lazy(() => import("./pages/information/Information"));
const SampleProject = lazy(() => import("./pages/sampleproject/SampleProject"));
const PortfolioAssistant = lazy(() => import("./components/assistant/PortfolioAssistant"));

function App() {
  const location = useLocation();

  const pageTitles = {
    "/": "Home | Tobias Arraiza ",
    "/projects": "Proyectos | Tobias Arraiza",
    "/archive": "Archivo | Tobias Arraiza ",
    "/information": "Informacion | Tobias Arraiza ",
    "/sample-project": "Proyecto | Tobias Arraiza ",
    "/project": "Proyecto | Tobias Arraiza ",
  };

  useEffect(() => {
    let currentTitle = pageTitles[location.pathname];
    if (!currentTitle && location.pathname.startsWith("/project/")) {
        currentTitle = pageTitles["/project"];
    }
    document.title = currentTitle || "Tobias Arraiza";
  }, [location.pathname]);

  return (
    <LanguageProvider>
      <Navbar />
      <AnimatePresence 
        mode="wait" 
        initial={false} 
        onExitComplete={() => {
          if (location.pathname !== "/archive") {
            window.scrollTo(0, 0);
          }
        }}
      >
        <Routes location={location} key={location.pathname}>
          <Route index element={<Home />} />
          <Route path="/projects" element={<Suspense fallback={null}><Projects /></Suspense>} />
          <Route path="/archive" element={<Suspense fallback={null}><Archive /></Suspense>} />
          <Route path="/information" element={<Suspense fallback={null}><Information /></Suspense>} />
          <Route path="/project/:id" element={<Suspense fallback={null}><SampleProject /></Suspense>} />
          <Route path="/sample-project" element={<Suspense fallback={null}><SampleProject /></Suspense>} />
        </Routes>
      </AnimatePresence>
      {location.pathname !== "/projects" ? (
        <Footer
          isStatic={
            location.pathname === "/information" ||
            location.pathname.startsWith("/project/") ||
            location.pathname === "/sample-project"
          }
        />
      ) : null}
      <Suspense fallback={null}>
        <PortfolioAssistant />
      </Suspense>
    </LanguageProvider>
  );
}

export default App;
