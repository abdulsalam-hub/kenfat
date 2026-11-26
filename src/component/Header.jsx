
import {Phone} from "lucide-react"
const Header = () => {
  return (
    <header className="bg-linear-to-r from-blue-900 via-indigo-900 to-slate-900 text-white py-2 px-2 md:px-4 text-xs md:text-sm font-medium">
      <div className="max-w-7xl mx-auto md:py-2 w-full flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-1 text-[clamp(0.6rem,2vw,0.9rem)]">
          <span className="bg-amber-500 text-slate-150 font-bold px-2 py-0.5 rounded-full  uppercase tracking-wider">
            Admissions Open
          </span>
          <span>
            {`${new Date().getFullYear()}/${new Date().getFullYear() + 1} `}{" "}
            Academic Session Application is now ongoing!
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="tel:+234 08063088118"
            className="flex items-center gap-1 text-blue-400 hover:text-amber-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" /> +234 (0) 8063088118
          </a>
          {/* <button
            onClick={() => setIsPortalModalOpen(true)}
            className="flex items-center gap-1 text-amber-300 hover:text-amber-200 transition-colors underline decoration-amber-400 font-semibold"
          >
            <LogIn className="w-3.5 h-3.5" /> Student/Parent Portal
          </button> */}
        </div>
      </div>
    </header>
  );
};

export default Header