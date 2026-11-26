import { Quote, Star } from "lucide-react";
import { TESTIMONIALS} from "../Data/Data";
const Testimonial = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest block mb-2">
            Testimonials
          </span>
          <h2 className="text-3xl font-black text-slate-900">
            What Our Community Says
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 relative rounded-2xl border border-slate-200 shadow-md flex flex-col justify-between"
            >
              <div className="space-y-4">

<Quote className="absolute size-12 text-yellow-100  z-10 opacity-80 right-8   top-6" />

                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-300 backdrop-blur-xs text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {item.name}
                  </div>
                  <div className="text-xs text-indigo-600 font-semibold">
                    {item.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonial