import Seo from "../component/Seo";
import Reveal from "../modal/Reveal";
import comp from "../assets/comp.jpg"

const SchLife = () => {
  return (
    <Reveal>
      <Seo
        title={`school life `}
        description="Explore kenfat school,lab facilities. We nurture sports, creative arts, leadership, and social growth.It is so great to be at kenfat."
      />
      <div className="py-16 bg-slate-50 space-y-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest block mb-2">
              Life at Kenfat
            </span>
            <h1 className="text-4xl font-black text-slate-900">
              Co-Curricular & Modern School Facilities
            </h1>
            <p className="text-slate-600 mt-2 text-base">
              Education goes beyond the classroom walls. We nurture sports,
              creative arts, leadership, and social growth.
            </p>
          </div>

          {/* Facilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Ultra-Modern Science Labs",
                desc: "Separate, well-equipped Physics, Chemistry, and Biology laboratories for practical experiments.",
                img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "ICT & E-Library Center",
                desc: "High-speed internet internet hub with hundreds of computer systems and thousands of digital e-books.",
                img: comp
              },
              {
                title: "Multi-Purpose Sports Arena",
                desc: "Standard mini football pitch, sport court, table tennis and athletics for physical fitness.",
                img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800"
              }
            ].map((fac, idx) => (
              <div
                key={idx}
                className="bg-white transition rounded-3xl overflow-hidden border border-slate-200 shadow-lg"
              >
                <img
                  src={fac.img}
                  alt={fac.title}
                  className="w-full h-48 object-cover hover:scale-102"
                />
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {fac.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default SchLife