import { Shield } from "lucide-react";
import { memo } from "react";
import kenfat from "../assets/kenfat2.jpg";
import { routeForTab } from "../lib/routes";

const Footer = memo(function Footer({
  setActiveTab,
  setIsApplyModalOpen,
  setIsPortalModalOpen,
  setIsTourModalOpen,
}) {
  const navigateFromLink = (event, tab) => {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      setActiveTab(tab);
    }
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-2 space-y-4">
            <a href="/" onClick={(event) => navigateFromLink(event, "home")} aria-label="Kenfat Schools home" className="flex items-center gap-3 w-fit">
              <span className="w-10 h-10 rounded-full aspect-video overflow-hidden font-bold">
                <img
                  src={kenfat}
                  alt="Kenfat Schools logo"
                  width="40"
                  height="40"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full aspect-square object-cover"
                />
              </span>
              <span className="text-xl text-amber-400 font-extrabold tracking-tight">
                KENFAT <span className="text-yellow-300">SCHOOLS</span>
              </span>
            </a>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Providing standard primary and secondary education focused on
              academic excellence, leadership, technology skills, and strong
              moral principles.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-400 pt-2">
              <Shield className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              Government Approved &amp; Accredited
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Quick Navigation
            </h2>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href={routeForTab("about")} onClick={(event) => navigateFromLink(event, "about")} className="hover:text-amber-400">About Our History</a></li>
              <li><a href={routeForTab("academics")} onClick={(event) => navigateFromLink(event, "academics")} className="hover:text-amber-400">Primary Curriculum</a></li>
              <li><a href={routeForTab("academics")} onClick={(event) => navigateFromLink(event, "academics")} className="hover:text-amber-400">Secondary Science &amp; Arts</a></li>
              <li><a href={routeForTab("admissions")} onClick={(event) => navigateFromLink(event, "admissions")} className="hover:text-amber-400">Admissions &amp; Guidelines</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Portals &amp; Tools
            </h2>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><button type="button" onClick={setIsPortalModalOpen} className="hover:text-amber-400">Management Portal</button></li>
              <li><button type="button" onClick={setIsApplyModalOpen} className="hover:text-amber-400">Online Admission Application</button></li>
              <li><a href={routeForTab("home")} onClick={(event) => navigateFromLink(event, "home")} className="hover:text-amber-400">Tuition Fee Estimator</a></li>
              <li><button type="button" onClick={setIsTourModalOpen} className="hover:text-amber-400">Virtual Campus Tour</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
              Contact Info
            </h2>
            <address className="not-italic text-xs text-slate-300 leading-relaxed">
              1 Ahmed Street, off Imam Hamidu Street, via Femi Coker Drive,
              Labora, Ibeju-Lekki, Lagos, Nigeria.
            </address>
            <p className="text-xs text-slate-300">
              <a title="Call Kenfat Schools" href="tel:+2348063088119">Call Us: +234 806 308 8119</a>
            </p>
            <a
              title="Email Kenfat Schools management"
              href="mailto:ahmedkehinde4@gmail.com"
              className="text-xs text-indigo-300 hover:text-amber-300"
            >
              ahmedkehinde4@gmail.com
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Kenfat Primary &amp; Secondary Schools. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Admission</a>
            <a href="#" className="hover:text-slate-300">School Portal Rules</a>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
