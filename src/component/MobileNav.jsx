import React from "react";
import { ChevronRight, Video, LogIn, TelescopeIcon } from "lucide-react";
import { routeForTab } from "../lib/routes";

const MobileNav = React.memo(function MobileNav({
  isMobileMenuOpen,
  setActiveTab,
  setIsMobileMenuOpen,
  activeTab,
  setIsPortalModalOpen,
  setIsTourModalOpen,
  setTrack,
}) {
  const pages = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "academics", label: "Academics & Curriculum" },
    { id: "admissions", label: "Admissions & Fees" },
    { id: "school-life", label: "School Life & Facilities" },
    { id: "news", label: "Events & Gallery" },
    { id: "contact", label: "Contact Us" },
  ];

  const navigateFromLink = (event, tab) => {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      setActiveTab(tab);
      setIsMobileMenuOpen(false);
    }
  };

  const handleTour = () => {
    setIsTourModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  if (!isMobileMenuOpen) return null;

  return (
    <nav
      id="mobile-site-navigation"
      aria-label="Mobile site navigation"
      className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200"
    >
      <div className="space-y-2">
        {pages.map((item) => (
          <a
            key={item.id}
            href={routeForTab(item.id)}
            aria-current={activeTab === item.id ? "page" : undefined}
            onClick={(event) => navigateFromLink(event, item.id)}
            className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold flex items-center justify-between ${
              activeTab === item.id
                ? "bg-amber-800 text-white"
                : "text-slate-700 hover:bg-yellow-100"
            }`}
          >
            <span>{item.label}</span>
            <ChevronRight className="w-4 h-4 opacity-70" aria-hidden="true" />
          </a>
        ))}
      </div>

      <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => { setTrack(true); setIsMobileMenuOpen(false); }}
          className="w-full py-3 border border-amber-200 bg-yellow-400 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-lg flex items-center justify-center gap-2"
        >
          <TelescopeIcon className="w-4 h-4 text-pink-600" aria-hidden="true" />
          Track application
        </button>

        <button
          type="button"
          onClick={handleTour}
          className="w-full py-3 border border-indigo-200 text-indigo-700 font-bold text-sm rounded-lg flex items-center justify-center gap-2"
        >
          <Video className="w-4 h-4" aria-hidden="true" /> 360° Virtual Tour
        </button>

        <button
          type="button"
          onClick={() => { setIsPortalModalOpen(true); setIsMobileMenuOpen(false); }}
          className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-lg flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4 text-indigo-600" aria-hidden="true" />
          Management Portal
        </button>
      </div>
    </nav>
  );
});

export default MobileNav;
