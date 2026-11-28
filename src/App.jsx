import {useState,} from 'react';
import Toast from "./modal/Toast";
import NavBar from "./pages/NavBar"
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
import {useEffect} from "react";
import NotFound from "./pages/NotFound";
import Portal from "./modal/Portal";
import TrackApplication from "./component/TrackApplication";
// Mock Data for Kenfat Schools
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [campusMode, setCampusMode] = useState('primary'); // 'all', 'primary', 'secondary'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Modals state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isPortalModalOpen, setIsPortalModalOpen] = useState(false);
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(false);

  // Fee Calculator State
  const [calcLevel, setCalcLevel] = useState("nursery");
  const [calcType, setCalcType] = useState('day');


  // Application Form Wizard State
  

  // Portal Login Simulation

const [track,setTrack]=useState(false)
  // Toast Notification helper
  const showToast = () => {
    setToastMessage(false);
  };

  // Calculate estimated fees
  
  const calculateFees = () => {
    let baseFee;
    let uniformFee;
    if(calcLevel==='nursery') {
      baseFee = 40000;
           uniformFee = 45000;
    }
    else if(calcLevel==='primary') {
      baseFee=50000
        uniformFee = 48000;
    }else if(calcLevel==='junior_sec') {
    baseFee=60000
      uniformFee = 50000;
    }else {
    baseFee=65000
      uniformFee = 53000;
    }; // senior secondary

   
 
    let devFee = 10000;
let examFee=2000

    return {
      tuition: baseFee,
uniforms: uniformFee,
      development: devFee,
      examFee:examFee,
      total: baseFee + uniformFee + devFee +examFee
    };
  };
 
  const currentFees = calculateFees();
  function handleApplyModal()
  {
     return setIsApplyModalOpen(true);
  }
    useEffect(() => {
      const timer = setTimeout(() => setToastMessage(false), 5000);
      if (toastMessage) {
        timer;
      }
      return () => clearTimeout(timer);
    },[toastMessage,setToastMessage]);
  
  
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-indigo-600 selection:text-white">
      {/* Toast Floating Alert */}
      {toastMessage && (
        <Toast
          Message={`
                      CONGRATULATION !
        request request sent successfuly.`}
          setToastMessage={setToastMessage}
          toastMessage={toastMessage}
          handleToast={showToast}
        />
      )}

      {/* Top Banner Notice */}

      <Header setIsPortalModalOpen={() => setIsPortalModalOpen(true)} />
      {/* Primary Navigation Header */}

      <NavBar
        setActiveTab={setActiveTab}
        setIsTourModalOpen={setIsTourModalOpen}
        setIsApplyModalOpen={handleApplyModal}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        activeTab={activeTab}
        setIsPortalModalOpen={setIsPortalModalOpen}
    setTrack={setTrack}  />

      {/* Main Dynamic View Content */}
      <main className="grow">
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
        {activeTab === "contact" && (
          <Contact setToastMessage={setToastMessage} />
        )}
        {activeTab === "notFound" && <NotFound />}
      </main>

      {isApplyModalOpen && (
        <Aplication
          setIsApplyModalOpen={setIsApplyModalOpen}
          setToastMessage={setToastMessage}
        />
      )}
{track && <TrackApplication setTrack={setTrack}/>}
      {isPortalModalOpen && <Portal  setIsPortalModalOpen={setIsPortalModalOpen}/>}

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