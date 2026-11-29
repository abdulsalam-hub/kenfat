import React from 'react'
import {campusSwitcher,SCHOOL_STATS} from "../Data/Data";
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  Shield,
  Trophy,
  CheckCircle2,

} from "lucide-react";
import SchStats from "../component/SchStats";
import SchSpeech from "../component/SchSpeech";
import SchWing from "../component/SchWing";
import Testimonial from "../component/Testimonial";
import Reveal from "../modal/Reveal";
import Seo from "../component/Seo";
const Home = React.memo(function Home({

  //setIsApplyModalOpen,
  setActiveTab,
  setCalcLevel,
  calcLevel,
  setCalcType,
  calcType,


  currentFees,
})
{
     const [campusMode, setCampusMode] = React.useState('all'); // 'all', 'primary', 'secondary'
  return (
    <div>
      <Seo
        title={`home`}
        type="kenfat website"
        description={`
        Kenfat Schools.
        
        Kenfat Schools is a primary and secondary school dedicated to academic excellence, good character, discipline, and the all-round development of every child. We provide a supportive learning environment where pupils and students gain the knowledge, confidence, and skills needed to succeed in school and beyond. At Kenfat Schools, we nurture potential and inspire future leaders.
        
                                          At Kenfat Schools, we don't just educate children; we inspire excellence, build character, and prepare tomorrow's leaders.`}
      />
      <Reveal>
        <section className="relative bg-linear-to-b from-slate-900 via-indigo-950 to-slate-900 text-white overflow-hidden py-16 md:py-24">
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full filter blur-3xl"></div>
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-700 rounded-full filter blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Campus View Switcher Pills */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 flex gap-1">
                {campusSwitcher.map((campus) => (
                  <button
                    key={campus.id}
                    onClick={() => setCampusMode(campus.id)}
                    className={`px-4 py-1.5 cursor-pointer rounded-xl text-xs md:text-sm font-semibold transition-all ${
                      campusMode === campus.id
                        ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {campus.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-amber-300 text-xs md:text-sm font-medium">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>
                    Empowering Tomorrow's Leaders with Integrity & Moral
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-300 tracking-tight leading-tight">
                  Welcome to <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-300 via-red-300 to-amber-800">
                    Kenfat Schools
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  {campusMode === "primary" &&
                    "Our Primary School fosters curiosity, critical thinking, foundational literacy, and creative discovery in a warm, child-centered environment."}
                  {campusMode === "secondary" &&
                    "Our Secondary School equips students with academic rigor, WASSCE/NECO excellence, innovations, and strong character leadership."}
                  {campusMode === "all" &&
                    "A premiere institution offering holistic, values-driven education from Nursery through Secondary. We nurture academic excellence, moral leadership, and modern technological skills."}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                  <button
                    onClick={() => setActiveTab("admissions")}
                    className="px-8 py-4 cursor-pointer bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base rounded-xl shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  >
                    Start Admission Process <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveTab("academics")}
                    className="px-8 py-4 cursor-pointer bg-white/10 hover:bg-white/20 text-white font-bold text-base rounded-xl border border-white/20 backdrop-blur-sm transition-all flex items-center justify-center gap-2"
                  >
                    <BookOpen className="w-5 h-5 text-amber-400" /> Explore
                    Curriculum{" "}
                  </button>
                </div>

                {/* Quick highlights */}
                <div className="pt-6 border-t border-slate-800 grid grid-cols-3 gap-4 text-center lg:text-left">
                  <div>
                    <div className="text-2xl font-black text-amber-400">
                      100%
                    </div>
                    <div className="text-xs text-slate-400">
                      BECE / Common Entrance Pass
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-indigo-300">
                      1:20
                    </div>
                    <div className="text-xs text-slate-400">
                      Teacher to Student Ratio
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-emerald-400">
                      sports
                    </div>
                    <div className="text-xs text-slate-400">
                      training fields
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero Showcase Card / Image Stack */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="relative rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl bg-slate-800 aspect-4/3">
                    <img
                      src={
                        campusMode === "primary"
                          ? "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800"
                          : campusMode === "secondary"
                            ? "https://plus.unsplash.com/premium_photo-1764688021978-818a9be9f4de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fGElMjBzZWNvbmRhcnklMjBzY2hvb2wlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D"
                            : "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800"
                      }
                      alt={campusMode === "primary" ? "Primary school pupils learning together" : campusMode === "secondary" ? "Secondary school students in a classroom" : "School pupils and students learning at Kenfat Schools"}
                      width="800"
                      height="600"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                    <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white">
                      <p className="font-bold text-sm flex items-center gap-2">
                        <Shield className="w-4 h-4 text-amber-400" /> Ministry
                        of Education Accredited
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        State-of-the-art facilities & day facilities available.
                      </p>
                    </div>
                  </div>

                  {/* Floating Badge */}
                  <div className="absolute sm:-top-6 sm:-right-6 right-4 -top-8 bg-amber-500 text-slate-950 px-4 py-3 rounded-2xl shadow-xl md:flex items-center gap-3  font-extrabold text-sm border-2 border-amber-600  flex">
                    <Trophy className="w-6 h-6 text-slate-950" />
                    <div>
                      <div>Top Rated School</div>
                      <div className="text-[10px] uppercase tracking-wider font-semibold opacity-80">
                        ibeju-lekki / Labora Zone
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SchStats SCHOOL_STATS={SCHOOL_STATS} />
        {/* school welcome speech */}
        <SchSpeech setActiveTab={() => setActiveTab("about")} />
        {/* school wings */}
        <SchWing setCampusMode={setCampusMode} setActiveTab={setActiveTab} />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl border border-indigo-800">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 rounded-lg text-xs font-bold uppercase">
                    Transparent Pricing
                  </div>
                  <h2 className="text-3xl md:text-4xl font-extrabold">
                    Tuition & Fee Calculator
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Estimate the total cost for your child's education per term.
                    Select the class level and optional services to see an
                    instant breakdown.
                  </p>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs text-slate-300 space-y-2">
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />{" "}
                      Flexible installment payment plans available
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 10%
                      Sibling discount for 3rd child onwards
                    </p>
                  </div>
                </div>

                {/* Calculator Controls */}
                <div className="lg:col-span-7 bg-white text-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
                  <div className="space-y-6">
                    {/* Grade Level Selection */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-2">
                        Class Level
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          {id: "nursery", label: "Nursery"},
                          {id: "primary", label: "Primary (1-6)"},
                          {id: "junior_sec", label: "JSS (1-3)"},
                          {id: "senior_sec", label: "SSS (1-3)"}
                        ].map((lvl) => (
                          <button
                            key={lvl.id}
                            onClick={() => setCalcLevel(lvl.id)}
                            className={`py-2.5 px-3 rounded-xl cursor-pointer text-xs font-bold transition-all border ${
                              calcLevel === lvl.id
                                ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                            }`}
                          >
                            {lvl.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Day or Boarding */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setCalcType("day")}
                            className={`flex-1 py-2.5 rounded-xl text-xs font-bold font-mono capitalize border transition-all ${
                              calcType === "day"
                                ? "bg-indigo-600 text-white border-indigo-600"
                                : "bg-slate-50 text-slate-700 border-slate-200"
                            }`}
                          >
                            for only Day Student
                          </button>
                        </div>
                      </div>

                      {/* Bus Service Toggle */}
                    </div>

                    {/* Fee Breakdown Summary */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between text-slate-600">
                        <span>Tuition & Academics</span>
                        <span className="font-semibold">
                          ₦{currentFees.tuition.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between text-slate-600">
                        <span>books (first term)</span>
                        <span className="font-semibold">₦{0}</span>
                      </div>

                      <div className="flex justify-between text-slate-600">
                        <span> All Uniforms (first entry)</span>
                        <span className="font-semibold">
                          ₦{currentFees.uniforms.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>ICT & Development Fee</span>
                        <span className="font-semibold">
                          ₦{currentFees.development.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Exam Fee</span>
                        <span className="font-semibold">
                          ₦{currentFees.examFee.toLocaleString()}
                        </span>
                      </div>
                      <div className="border-t border-slate-300 pt-3 flex justify-between items-center text-slate-900 font-black text-sm md:text-lg">
                        <span className="">Estimated Total:</span>
                        <span className="text-indigo-700">
                          ₦{currentFees.total.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActiveTab("admissions");
                      }}
                      className="w-full cursor-pointer py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-md"
                    >
                      Proceed to Application Form{" "}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Testimonial />
      </Reveal>
    </div>
  );
});

export default Home