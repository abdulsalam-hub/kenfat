import { Gallery } from "../component/Gallery";
import Event from "../component/Events"
import Reveal from "../modal/Reveal";
import Seo from "../component/Seo";

const News = () => {
  return (
    <Reveal>
      <Seo
        title={`school events`}
        description={`know our school events and how we engage our students into curricullum activities.`}
      />
      <div className="py-16 bg-slate-50">
      
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest block mb-2">
              Calendar & Gallery
            </span>
            <h1 className="text-4xl font-black text-slate-900">
              Upcoming Events & School Gallery
            </h1>
          </div>

          <Event />

          {/* Photo Gallery Grid */}
          <Gallery />
        </div>
      </div>
    </Reveal>
  );
}

export default News