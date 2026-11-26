import React, {useState} from 'react';
import kenfat from '../assets/kenfat2.jpg'
import {Video,X,Menu, LogInIcon, TelescopeIcon} from "lucide-react"
const Nav = React.memo(function Nav({
  setActiveTab,
  activeTab,
  setIsTourModalOpen,
  setIsApplyModalOpen,
  setIsMobileMenuOpen,
  isMobileMenuOpen,
  setIsPortalModalOpen,
  setTrack
}) {
  const [portal, setPortal] = useState(false);
  return (
    <div className="max-w-7xl w-full  mx-auto px-3 sm:px-4 lg:px-6 backdrop:blur-md bg-[rgba(255,255,255,10)]">
      <div className="flex justify-between items-center  gap-x-4 h-20">
        {/* School Logo & Title */}
        <div
          className="flex items-center gap-3 cursor-pointer text-sm"
          onClick={() => setActiveTab("home")}
        >
          <div className="w-12 h-12 rounded-xl bg-white inset-0 overflow-hidden   shadow-lg shadow-indigo-200 ring-2 ring-indigo-600/20">
            <img
              src={kenfat}
              alt="kenfat logo"
              className="w-full h-full text-white bg-white"
            />
          </div>
          <div>
            <h1 className="text-sm md:text-xl font-extrabold tracking-tight text-[#e9d926] block leading-none">
              KENFAT <span className="text-[rgb(107,3,3)]">SCHOOLS</span>
            </h1>
            <span className="text-[9px] lg:text-[0.6rem] font-semibold text-slate-700  tracking-wider uppercase block mt-1">
              Primary & Secondary School
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {[
            {id: "home", label: "Home"},
            {id: "about", label: "About Us"},
            {id: "academics", label: "Academics"},
            {id: "admissions", label: "Admissions"},
            {id: "school-life", label: "School Life"},
            {id: "news", label: "News & Events"},
            {id: "contact", label: "Contact"}
          ].map((item) => (
            <button
              title={item.label}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3.5 py-2 cursor-pointer rounded-lg text-sm lg:text-xs font-semibold transition-all ${
                activeTab === item.id
                  ? "bg-yellow-100 text-red-700 shadow-xs"
                  : "text-slate-600 hover:text-yellow-300 hover:bg-amber-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Quick Actions & Apply Button */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => setIsTourModalOpen(true)}
            className="px-3 py-2 cursor-pointer rounded-xl shadow hover:bg-amber-100 text-sm font-semibold text-slate-700 hover:text-indigo-700 flex items-center gap-1 transition"
          >
            <Video className="w-4 h-4 text-indigo-600" />
            VirtualTour
          </button>
          <button
            onClick={setIsApplyModalOpen}
            className="px-5 py-2 bg-linear-to-r from-amber-800 to-yellow-300 hover:from-indigo-700 hover:to-blue-800 text-slate-200 cursor-pointer font-bold text-sm rounded-xl shadow-md shadow-indigo-500/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-2"
          >
            Apply
          </button>
          <div className="relative w-auto max-w-xl z-50">
            <button
              onClick={() => setPortal(!portal)}
              className="px-3 py-2 cursor-pointer rounded-xl shadow hover:bg-yellow-300 text-sm font-semibold text-amber-100 bg-indigo-800 border hover:text-amber-700 flex items-center gap-1 transition-colors"
            >
              Portal
            </button>
          </div>
          {portal && (
            <div className="absolute flex flex-col p-2 align-center justify-items-start capitalize text-start top-20 right-2 transition ease-in-out boder bg-slate-200 rounded-sm shadow-2xs text-xl font-bold font-sans">
              <button
                onClick={() => setTrack(true)}
                className=" flex itrems-center gap-x-3 w-full justify-center border-b p-3 capitalize cursor-pointer  "
              >
                <TelescopeIcon /> track application
              </button>
              <button
                onClick={() => setIsPortalModalOpen(true)}
                className=" p-3 capitalize cursor-pointer flex items-center justify-center-safe gap-x-4 "
              >
                <LogInIcon /> admin
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={setIsApplyModalOpen}
            className="px-3 py-1.5 cursor-pointer bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm"
          >
            Apply
          </button>
          <button
            type="button"
            title="menu button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-700 hover:bg-slate-100 rounded-full cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 md:size-8" />
            ) : (
              <Menu className="w-6 h-6 md:size-8" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
});

export default Nav