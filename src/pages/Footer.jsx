import {Shield } from "lucide-react";
import {memo} from "react";
import kenfat from "../assets/kenfat2.jpg"
const Footer =memo (function Footer({setActiveTab,setIsApplyModalOpen,setIsPortalModalOpen,setIsTourModalOpen})  {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full aspect-video overflow-hidden font-bold">
                <img
                  src={kenfat}
                  alt="kenfat footer logo"
                  className="w-full h-full aspect-square"
                />
              </div>
              <span className="text-xl text-amber-900 font-extrabold tracking-tight">
                KENFAT <span className="text-yellow-300">SCHOOLS</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Providing standard primary and secondary education focused on
              academic excellence, leadership, technology skills, and strong
              moral principles.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-400 pt-2">
              <Shield className="w-4 h-4 text-emerald-400" /> Government
              Approved & Accredited
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button
                  onClick={() => setActiveTab("about")}
                  className="hover:text-amber-400"
                >
                  About Our History
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("academics")}
                  className="hover:text-amber-400"
                >
                  Primary Curriculum
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("academics")}
                  className="hover:text-amber-400"
                >
                  Secondary Science & Arts
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("admissions")}
                  className="hover:text-amber-400"
                >
                  Admissions & Guidelines
                </button>
              </li>
            </ul>
          </div>

          {/* Portals & Resources */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Portals & Tools
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button
                  onClick={setIsPortalModalOpen}
                  className="hover:text-amber-400"
                >
                  Student & Parent Portal
                </button>
              </li>
              <li>
                <button
                  onClick={setIsApplyModalOpen}
                  className="hover:text-amber-400"
                >
                  Online Entrance Application
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("home")}
                  className="hover:text-amber-400"
                >
                  Tuition Fee Estimator
                </button>
              </li>
              <li>
                <button
                  onClick={setIsTourModalOpen}
                  className="hover:text-amber-400"
                >
                  Virtual Campus Tour
                </button>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Contact Info
            </h4>
            <p className="text-xs text-slate-300">
              1 Ahmed str off imam hamidu str via femi coker
              drive,labora,ibeju-lekki,Lagos,Nigeria.
            </p>
            <p className="text-xs text-slate-300">
              <a title="call the school" href="tel:+234 (0) 8063088118">Call Us:</a> 081 39122616
            </p>
            <a
              title="mail the management"
              href="mailto:ahmedkehinde4@gmail.com"
              className="text-xs text-indigo-300"
            >
              ahmedkehinde4@gmail.com
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} Kenfat Primary & Secondary Schools. All
            rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-300">
              Terms of Admission
            </a>
            <a href="#" className="hover:text-slate-300">
              School Portal Rules
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
})

export default Footer