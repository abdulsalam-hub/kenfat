import React, { useState } from "react";
import kenfat from "../assets/kenfat2.jpg";
import { Video, X, Menu, LogInIcon, TelescopeIcon } from "lucide-react";
import { routeForTab } from "../lib/routes";

const Nav = React.memo(function Nav({
  setActiveTab,
  activeTab,
  setIsTourModalOpen,
  setIsApplyModalOpen,
  setIsMobileMenuOpen,
  isMobileMenuOpen,
  setIsPortalModalOpen,
  setTrack,
}) {
  const [portal, setPortal] = useState(false);

  const navigateFromLink = (event, tab) => {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      setActiveTab(tab);
    }
  };

  const pages = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "academics", label: "Academics" },
    { id: "admissions", label: "Admissions" },
    { id: "school-life", label: "School Life" },
    { id: "news", label: "News & Events" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="max-w-7xl w-full mx-auto px-3 sm:px-4 lg:px-6 backdrop:blur-md bg-[rgba(255,255,255,10)]">
      <div className="flex justify-between items-center gap-x-4 h-20">
        <a
          href="/"
          onClick={(event) => navigateFromLink(event, "home")}
          aria-label="Kenfat Schools home"
          className="flex items-center gap-3 text-sm rounded-lg focus-visible:outline-offset-4"
        >
          <span className="w-12 h-12 rounded-xl bg-white overflow-hidden shadow-lg shadow-indigo-200 ring-2 ring-indigo-600/20">
            <img
              src={kenfat}
              alt="Kenfat Schools logo"
              width="48"
              height="48"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </span>
          <span>
            <span className="text-sm md:text-xl font-extrabold tracking-tight text-[#e9d926] block leading-none">
              KENFAT <span className="text-[rgb(107,3,3)]">SCHOOLS</span>
            </span>
            <span className="text-[9px] lg:text-[0.6rem] font-semibold text-slate-700 tracking-wider uppercase block mt-1">
              Primary & Secondary School
            </span>
          </span>
        </a>

        <nav aria-label="Primary site navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {pages.map((item) => (
            <a
              key={item.id}
              href={routeForTab(item.id)}
              aria-current={activeTab === item.id ? "page" : undefined}
              onClick={(event) => navigateFromLink(event, item.id)}
              className={`px-3.5 py-2 rounded-lg text-sm lg:text-xs font-semibold transition-all ${
                activeTab === item.id
                  ? "bg-yellow-100 text-red-700 shadow-xs"
                  : "text-slate-600 hover:text-yellow-700 hover:bg-amber-50"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsTourModalOpen(true)}
            className="px-3 py-2 rounded-xl shadow hover:bg-amber-100 text-sm font-semibold text-slate-700 hover:text-indigo-700 flex items-center gap-1 transition"
          >
            <Video className="w-4 h-4 text-indigo-600" />
            Virtual Tour
          </button>
          <button
            type="button"
            onClick={setIsApplyModalOpen}
            className="px-5 py-2 bg-linear-to-r from-amber-800 to-yellow-300 hover:from-indigo-700 hover:to-blue-800 text-slate-200 font-bold text-sm rounded-xl shadow-md shadow-indigo-500/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-2"
          >
            Apply
          </button>
          <div className="relative w-auto max-w-xl z-50">
            <button
              type="button"
              onClick={() => setPortal(!portal)}
              aria-expanded={portal}
              aria-controls="desktop-portal-menu"
              className="px-3 py-2 rounded-xl shadow hover:bg-yellow-300 text-sm font-semibold text-amber-100 bg-indigo-800 border hover:text-amber-700 flex items-center gap-1 transition-colors"
            >
              Portal
            </button>
          </div>
          {portal && (
            <div
              id="desktop-portal-menu"
              className="absolute flex flex-col p-2 align-center justify-items-start capitalize text-start top-20 right-2 transition ease-in-out border bg-slate-100 rounded-xl shadow-lg text-sm font-bold font-sans"
            >
              <button
                type="button"
                onClick={() => { setTrack(true); setPortal(false); }}
                className="flex items-center gap-x-3 w-full justify-center border-b p-3 capitalize"
              >
                <TelescopeIcon aria-hidden="true" /> Track application
              </button>
              <button
                type="button"
                onClick={() => { setIsPortalModalOpen(true); setPortal(false); }}
                className="p-3 capitalize flex items-center justify-center gap-x-4"
              >
                <LogInIcon aria-hidden="true" /> Management portal
              </button>
            </div>
          )}
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={setIsApplyModalOpen}
            className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-site-navigation"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="p-2 text-slate-700 hover:bg-slate-100 rounded-full"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 md:size-8" /> : <Menu className="w-6 h-6 md:size-8" />}
          </button>
        </div>
      </div>
    </div>
  );
});

export default Nav;
