import React from 'react'
import {ChevronRight,Video,LogIn, TelescopeIcon} from "lucide-react"
const MobileNav = React.memo(function MobileNav({
  isMobileMenuOpen,
  setActiveTab,
  setIsMobileMenuOpen,
  activeTab,
  setIsPortalModalOpen,
  setIsTourModalOpen,
setTrack})
{
  const handlePortal = () => {
                setIsTourModalOpen(true);
                setIsMobileMenuOpen(false);
              }
  return (
    <>
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          {[
            {id: "home", label: "Home"},
            {id: "about", label: "About Us"},
            {id: "academics", label: "Academics & Curriculum"},
            {id: "admissions", label: "Admissions & Fees"},
            {id: "school-life", label: "School Life & Facilities"},
            {id: "news", label: "Events & Gallery"},
            {id: "contact", label: "Contact Us"}
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full text-left cursor-pointer px-4 py-2.5 rounded-lg text-base font-semibold flex items-center justify-between ${
                activeTab === item.id
                  ? "bg-amber-800 text-white"
                  : "text-slate-700 hover:bg-yellow-200"
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 opacity-70" />
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setTrack(true);
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 cursor-pointer border border-amber-200  bg-yellow-400 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-lg flex items-center justify-center gap-2"
            >
              <TelescopeIcon className="w-4 h-4  text-pink-600" />
              Track application
            </button>

            <button
              onClick={handlePortal}
              className="w-full py-2.5 cursor-pointer border border-indigo-200 text-indigo-700 font-bold text-sm rounded-lg flex items-center justify-center gap-2"
            >
              <Video className="w-4 h-4" /> 360° Virtual Tour
            </button>
            <button
              onClick={() => {
                setIsPortalModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-2.5 cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-lg flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4 text-indigo-600" />
              Admin Portal
            </button>
          </div>
        </div>
      )}
    </>
  );
});

export default MobileNav