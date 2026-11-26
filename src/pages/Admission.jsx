import  {ArrowRight} from "lucide-react"
import  {academics} from "../Data/Data"
import {memo} from "react";
import Reveal from "../modal/Reveal";
import Seo from "../component/Seo";
  const Admission =memo (function Admission({setIsApplyModalOpen})  {
  return (
    <Reveal>
      <Seo
        title={`Admissions`}
        description="We welcome admissions applications throughout the academic session into Primary and Secondary classes"
      />
      <div className="py-16 bg-slate-50 space-y-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest block mb-2">
              Join Kenfat Family
            </span>
            <h1 className="text-4xl font-black text-slate-900">
              Simple Step-by-Step Admissions
            </h1>
            <p className="text-slate-600 mt-2 text-base">
              We welcome applications throughout the academic year into Primary
              and Secondary classes.
            </p>
          </div>

          {/* Admissions Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {academics.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md relative transition hover:scale-102 focus-within:translate-y-2"
              >
                <div className="text-4xl font-black text-indigo-100 mb-2">
                  {item.step}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Application Callout */}
          <div className="mt-12 text-center ">
            <button
              onClick={setIsApplyModalOpen}
              className="px-8 py-4 cursor-pointer bg-linear-to-r from-indigo-600 to-blue-700 hover:from-yellow-300 hover:to-amber-900 transition text-white font-extrabold text-base rounded-2xl shadow-xl hover:scale-105 duration-500 inline-flex items-center gap-2"
            >
              Open Online Application Form <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
})
export default  Admission