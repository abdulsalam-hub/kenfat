
import { CheckCircle2 ,ChevronRight} from "lucide-react";
const SchSpeech = ({setActiveTab}) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <img
                src="https://plus.unsplash.com/premium_photo-1683121523671-9617aba661d7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGElMjBibGFjayUyMG1hbiUyMHN0YW5kaW5nfGVufDB8fDB8fHww"
                alt="School Leadership"
                className="rounded-3xl shadow-2xl object-cover w-full h-112.5"
              />
              <div className="absolute -bottom-8 right-10 sm:-bottom-6 sm:-right-6 bg-indigo-900 text-white p-6 rounded-2xl shadow-xl max-w-xs border border-indigo-700  sm:block">
                <p className="text-xs font-mono italic font-semibold text-indigo-200">
                  "Education is not merely preparing for life; education is life
                  itself."
                </p>
                <p className="text-xs font-bold text-amber-400 mt-2">
                  — Mr. D.Bamboh (School principal)
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-800 rounded-lg text-xs font-bold uppercase tracking-wider">
              Welcome Message
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Building a Solid Foundation for Academic & Moral Success
            </h2>
            <p className="text-slate-600 leading-relaxed">
              At <strong>Kenfat Schools</strong>, we take immense pride in
              creating an inspiring learning environment where both primary and
              secondary school pupils are encouraged to reach their highest
              potential.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We integrate the Nigerian National Curriculum with modern British
              standards, enhanced by cutting-edge Sport training, ICT literacy,
              and strong ethical values. Whether your child is stepping into our
              Nursery classroom or preparing for Senior Secondary school
              examinations, we ensure personalized attention every step of the
              way.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    Primary Campus
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Focus on foundational literacy, STEM kids, and creative
                    arts.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    Secondary Campus
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Rigorous Science, Commercial & Arts prep for WASSCE/BECE.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={setActiveTab}
                className="px-6 py-3 bg-indigo-900 cursor-pointer hover:bg-indigo-800 text-white font-bold rounded-xl text-sm transition-colors flex items-center gap-2"
              >
                Read Full Story <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SchSpeech