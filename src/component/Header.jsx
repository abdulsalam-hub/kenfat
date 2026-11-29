import { Phone } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-linear-to-r from-blue-900 via-indigo-900 to-slate-900 text-white py-2 px-2 md:px-4 text-xs md:text-sm font-medium">
      <div className="max-w-7xl mx-auto md:py-2 w-full flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-1 text-[clamp(0.65rem,2vw,0.9rem)]">
          <span className="bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Admissions Open
          </span>
          <span>
            {new Date().getFullYear()}/{new Date().getFullYear() + 1} Academic Session applications are ongoing.
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <a
            href="tel:+2348063088119"
            className="inline-flex min-h-8 items-center gap-1 text-blue-200 hover:text-amber-300 transition-colors focus-visible:outline-offset-2"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            +234 806 308 8119
          </a>
          <a
            href="tel:+2348139122616"
            className="inline-flex min-h-8 items-center text-blue-200 hover:text-amber-300 transition-colors focus-visible:outline-offset-2"
          >
            +234 813 912 2616
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
