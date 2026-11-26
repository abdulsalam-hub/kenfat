
import { GALLERY_IMAGES } from "../Data/Data";
export const Gallery = () => {
  return (
    <div className="pt-8">
      <h2 className="text-2xl font-black text-slate-900 mb-6">
        School Photo Gallery
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {GALLERY_IMAGES.map((img) => (
          <div
            key={img.id}
            className="relative  cursor-pointer rounded-2xl overflow-hidden group aspect-video bg-slate-900"
          >
            <img
              src={img.img}
              alt={img.category}
              className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-300 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-500 text-slate-950 rounded-md uppercase">
                {img.campus}
              </span>
              <p className="text-xs font-bold mt-1">{img.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
