import React from 'react'
import  {CURRICULUM_DATA} from "../Data/Data.js"
import Stem from "../component/Stem.jsx";
import Reveal from "../modal/Reveal.jsx";
import Seo from "../component/Seo.jsx";

const Academics =React.memo( function Academics({ setCampusMode,campusMode,setIsApplyModal}) {
  return (
    <Reveal>
      <Seo
        title={`Academics`}
        description="We offer a balanced curriculum that combines the Nigerian National Curriculum with international best practices. "
      />
      <div className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest block mb-2">
              Curriculum Overview
            </span>
            <h1 className="text-4xl font-black text-slate-900">
              Academic Programs & Learning Pathways
            </h1>
            <p className="text-slate-600 mt-3 text-base">
              We offer a balanced curriculum that combines the Nigerian National
              Curriculum with international best practices.
            </p>

            {/* Campus selector buttons inside Academics */}
            <div className="flex justify-center mt-6 gap-2">
              <button
                onClick={() => setCampusMode("primary")}
                className={`px-5 py-2.5 cursor-pointer rounded-xl font-bold text-sm transition-all ${
                  campusMode === "primary"
                    ? "bg-amber-700 text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200"
                }`}
              >
                Primary School Pathway
              </button>
              <button
                onClick={() => setCampusMode("secondary")}
                className={`px-5 py-2.5 cursor-pointer rounded-xl font-bold text-sm transition-all ${
                  campusMode === "secondary"
                    ? "bg-yellow-300  text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200"
                }`}
              >
                Secondary School Pathway
              </button>
            </div>
          </div>

          {/* Display Primary or Secondary curriculum list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(campusMode === "secondary"
              ? CURRICULUM_DATA.secondary
              : CURRICULUM_DATA.primary
            ).map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white hover:scale-102 transition-all duration-200 in-hover:translate-y-1 p-8 rounded-3xl border border-slate-200 shadow-md space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-indigo-50 text-indigo-700 rounded-2xl">
                      <IconComp className="w-7 h-7" />
                    </div>
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 font-extrabold text-xs rounded-full">
                      {item.grades}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* STEM & Tech Spotlight */}
          <Stem  setIsApplyModal={setIsApplyModal}/>
        </div>
       
      </div>
    </Reveal>
  );
})

export default Academics