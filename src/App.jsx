import { useEffect, useState } from "react";
import Toast from "./modal/Toast";
import NavBar from "./pages/NavBar";
import About from "./pages/About";
import Header from "./component/Header";
import Home from "./pages/Home";
import Academics from "./pages/Academics";
import Admission from "./pages/Admission";
import SchLife from "./pages/SchLife";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Aplication from "./modal/Aplication";
import Tour from "./modal/Tour";
import Footer from "./pages/Footer";
import Reveal from "./modal/Reveal";
import NotFound from "./pages/NotFound";
import Portal from "./modal/Portal";
import TrackApplication from "./component/TrackApplication";
import { routeForTab, tabFromPath } from "./lib/routes";

export default function App() {
  const [activeTab, setActiveTabState] = useState(() => tabFromPath(window.location.pathname));
  const [campusMode, setCampusMode] = useState("primary");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isPortalModalOpen, setIsPortalModalOpen] = useState(false);
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(false);
  const [calcLevel, setCalcLevel] = useState("nursery");
  const [calcType, setCalcType] = useState("day");
  const [track, setTrack] = useState(false);

  // Keep the existing tab-based interface while giving every public section
  // a real URL that can be opened, bookmarked, shared, and indexed.
  const setActiveTab = (tab) => {
    const nextPath = routeForTab(tab);
    if (nextPath && window.location.pathname !== nextPath) {
      window.history.pushState({ tab }, "", nextPath);
    }
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  useEffect(() => {
    const syncTabWithAddressBar = () => {
      setActiveTabState(tabFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", syncTabWithAddressBar);
    return () => window.removeEventListener("popstate", syncTabWithAddressBar);
  }, []);

  const showToast = () => setToastMessage(false);

  const calculateFees = () => {
    let baseFee;
    let uniformFee;

    if (calcLevel === "nursery") {
      baseFee = 40000;
      uniformFee = 45000;
    } else if (calcLevel === "primary") {
      baseFee = 50000;
      uniformFee = 48000;
    } else if (calcLevel === "junior_sec") {
      baseFee = 60000;
      uniformFee = 50000;
    } else {
      baseFee = 65000;
      uniformFee = 53000;
    }

    const development = 10000;
    const examFee = 2000;

    return {
      tuition: baseFee,
      uniforms: uniformFee,
      development,
      examFee,
      total: baseFee + uniformFee + development + examFee,
    };
  };

  const currentFees = calculateFees();
  const handleApplyModal = () => setIsApplyModalOpen(true);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(false), 5000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-indigo-600 selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-indigo-800 focus:shadow-lg"
      >
        Skip to main content
      </a>

      {toastMessage && (
        <Toast
          Message="Congratulations! Your admission application was submitted successfully."
          setToastMessage={setToastMessage}
          toastMessage={toastMessage}
          handleToast={showToast}
        />
      )}

      <Header setIsPortalModalOpen={() => setIsPortalModalOpen(true)} />

      <NavBar
        setActiveTab={setActiveTab}
        setIsTourModalOpen={setIsTourModalOpen}
        setIsApplyModalOpen={handleApplyModal}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        activeTab={activeTab}
        setIsPortalModalOpen={setIsPortalModalOpen}
        setTrack={setTrack}
      />

      <main id="main-content" className="grow" tabIndex={-1}>
        {activeTab === "home" && (
          <Reveal>
            <Home
              calcType={calcType}
              setActiveTab={setActiveTab}
              setCalcLevel={setCalcLevel}
              setCalcType={setCalcType}
              calcLevel={calcLevel}
              currentFees={currentFees}
            />
          </Reveal>
        )}
        {activeTab === "about" && <About />}
        {activeTab === "academics" && (
          <Academics
            setCampusMode={setCampusMode}
            campusMode={campusMode}
            setIsApplyModal={handleApplyModal}
          />
        )}
        {activeTab === "admissions" && (
          <Admission setIsApplyModalOpen={handleApplyModal} />
        )}
        {activeTab === "school-life" && <SchLife />}
        {activeTab === "news" && <News />}
        {activeTab === "contact" && <Contact setToastMessage={setToastMessage} />}
        {activeTab === "notFound" && <NotFound />}
      </main>

      {isApplyModalOpen && (
        <Aplication
          setIsApplyModalOpen={setIsApplyModalOpen}
          setToastMessage={setToastMessage}
        />
      )}

      {track && <TrackApplication setTrack={setTrack} />}
      {isPortalModalOpen && <Portal setIsPortalModalOpen={setIsPortalModalOpen} />}
      {isTourModalOpen && (
        <Tour setIsTourModalOpen={() => setIsTourModalOpen(false)} />
      )}

      <Footer
        setActiveTab={setActiveTab}
        setIsApplyModalOpen={handleApplyModal}
        setIsPortalModalOpen={() => setIsPortalModalOpen(true)}
        setIsTourModalOpen={() => setIsTourModalOpen(true)}
      />
    </div>
  );
}
