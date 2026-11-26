import { Target,Sparkles, LucideFlame } from "lucide-react";
import Reveal from "../modal/Reveal";
import Seo from "../component/Seo";
import {useState} from "react";
const About=() =>
{
 const [show,setshow]= useState(false)
  return (
    <Reveal>
      <Seo
        title={`About `}
        description={`
        About Kenfat Schools.
          Kenfat Schools is a primary and secondary school dedicated to academic excellence, good character, discipline, and the all-round development of every child. We provide a supportive learning environment where pupils and students gain the knowledge, confidence, and skills needed to succeed in school and beyond. At Kenfat Schools, we nurture potential and inspire future leaders.`}
      />
      <section className="py-16 bg-slate-50 space-y-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-linear-to-r from-amber-900 via-amber-600 to-yellow-400 text-white rounded-3xl p-8 md:p-14 shadow-xl">
            <div className="max-w-3xl">
              <span className="px-3 py-1 bg-amber-500 text-slate-950 font-extrabold text-xs rounded-full uppercase">
                About Kenfat
              </span>
              <h1 className="text-4xl md:text-5xl font-black mt-4">
                Nurturing Leaders for Over A Decade
              </h1>
              <h3 className="text-slate-300 mt-4 text-base leading-relaxed">
                Founded with a vision to revolutionize basic and secondary
                education in Nigeria, Kenfat Schools provides holistic,
                future-ready education that blends academic mastery, character
                building, and modern digital literacy.
              </h3>
            </div>
            {show && (
              <p onClick={()=>setshow(false)} className="transition-all duration-100 font-sans font-semibold text-slate-200 leading-6 tracking-normal  grow max-w-5xl">
                Kenfat Schools is a dedicated primary and secondary school
                committed to providing quality education in a safe, supportive,
                and inspiring learning environment. At Kenfat Schools, we believe that every child has the
                potential to achieve greatness. We combine effective teaching
                methods with moral education, discipline, creativity, and
                practical learning to help our pupils and students grow
                academically, socially, and emotionally. Our primary school
                provides a strong foundation in literacy, numeracy,
                communication, and essential life skills, while our secondary
                school builds on this foundation by preparing students for
                higher education, future careers, and responsible citizenship.
                We are committed to working closely with parents and guardians
                to ensure that every child receives the guidance, encouragement,
                and educational support needed to reach their full potential.
                At Kenfat Schools, we don't just educate children; we inspire
                excellence, build character, and prepare tomorrow's leaders.
              </p>
            )}
            <button type="button" title="show more about kenfat" className="text-[1.1rem] cursor-pointer py-2  transition text-slate-800 font-bold " onClick={()=>setshow(!show)}>{show ? " show less" :"show more"}</button>
          </div>

          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-4">
              <div className="w-12 h-12 bg-yellow-100 text-yellow-700 rounded-2xl flex items-center justify-center font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">
                Our Mission
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                To deliver exceptionally high standards of education in a
                secure, nurturing environment that fosters intellectual
                curiosity, moral integrity, innovation, and global
                competitiveness among primary and secondary students.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg space-y-4">
              <div className="w-12 h-12 bg-orange-100 text-amber-700 rounded-2xl flex items-center justify-center font-bold">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                To be a leading center of educational excellence in Nigeria,
                recognized for producing well-rounded, ethical, and inventive
                young minds who excel across National platforms.
              </p>
            </div>
          </div>
          {/* school motto */}
          <div className="my-3 max-w-5xl  w-full min-w-auto border mx-auto border-slate-100 shadow-xl transition hover:translate-2 p-5 rounded-xl  box-decoration-slice">
            <div className="h-12 w-12 rounded-xl bg-blue-100 text-indigo-700 grid place-items-center">
              <LucideFlame className="size-7" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 font-[arial] my-3">
              {" "}
              Our Motto
            </h2>
            <p className="text-sm capitalize font-semibold ">
              educational leverage to success & intergrity...
            </p>
          </div>
          {/* Core Values */}
          <div className="mt-16 bg-white hover:translate-y-1 transition-all rounded-3xl p-8 md:p-12 border border-slate-200 shadow-md">
            <h3 className="text-2xl font-black text-slate-900 text-center mb-8">
              Our Core Pillars (I-L-E-A-D)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                {
                  title: "Integrity",
                  desc: "Uncompromising honesty & ethical leadership"
                },
                {
                  title: "Leadership",
                  desc: "Empowering students to take initiative"
                },
                {
                  title: "Excellence",
                  desc: "Striving for distinction in academics & sports"
                },
                {
                  title: "Adaptability",
                  desc: "Mastering modern technology & STEM"
                },
                {
                  title: "Discipline",
                  desc: "Fostering responsibility and self-respect"
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border hover:scale-105 transition hover:bg-amber-50 border-slate-200 text-center"
                >
                  <div className="text-3xl font-black text-indigo-600 mb-2">
                    {item.title[0]}
                  </div>
                  <div className="font-extrabold text-slate-900 text-base">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default About