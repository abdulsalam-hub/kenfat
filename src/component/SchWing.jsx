
import {Check,ArrowRight,GraduationCap,BookOpen} from "lucide-react"
const SchWing = ({setCampusMode, setActiveTab}) => {
  return (
    <section className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest block mb-2">
            Our Educational Wings
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">
            Comprehensive Learning Experience
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Tailored educational pathways designed specifically for each child's
            developmental stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Primary School Card */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group">
            <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mb-6 font-bold group-hover:scale-110 transition-transform">
              <BookOpen className="w-8 h-8" />
            </div>
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block mb-1">
              Ages 2 - 11 Years
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
              Kenfat Nursery & Primary School
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              A vibrant, safe and stimulating environment where young learners
              discover their passions. We combine Montessori methods with modern
              primary curriculum.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 mb-8">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> Early Years
                Phonics & Language Immersion
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> Interactive
                Board Classrooms
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> National Common
                Entrance Exam Prep
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" /> Junior technical &
                Creative Clubs
              </li>
            </ul>
            <button
              onClick={() => {
                setCampusMode("primary");
                setActiveTab("academics");
              }}
              className="w-full py-3 cursor-pointer bg-amber-900 hover:bg-indigo-900 text-white font-bold rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
            >
              Explore Primary Campus <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Secondary School Card */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group">
            <div className="w-14 h-14 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center mb-6 font-bold group-hover:scale-110 transition-transform">
              <GraduationCap className="w-8 h-8" />
            </div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-1">
              Ages 11 - 18 Years
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
              Kenfat College (Secondary Division)
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Preparing confident, academically distinguished and tech-savvy
              students for university entry and future leadership across
              science, business, and arts.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 mb-8">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500" /> WASSCE & NECO
              Outstanding Track Record
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500" /> Ultra-Modern
                Physics, Chemistry & Biology Labs
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500" /> better library,
                health & sport Hub
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-500" /> Modern ClassRoom
                Facilities & Mentorship
              </li>
            </ul>
            <button
              onClick={() => {
                setCampusMode("secondary");
                setActiveTab("academics");
              }}
              className="w-full py-3 cursor-pointer bg-yellow-300 hover:bg-indigo-800 text-white font-bold rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
            >
              Explore Secondary Campus <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchWing