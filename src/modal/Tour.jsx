
import { X,Video } from "lucide-react";
const Tour = ({setIsTourModalOpen}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 text-white rounded-3xl max-w-3xl w-full p-6 shadow-2xl relative border border-slate-700">
        <button
          onClick={setIsTourModalOpen}
          className="absolute top-5 cursor-pointer right-5 p-2 text-slate-400 hover:text-white rounded-full bg-white/10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
            <Video className="w-4 h-4" /> 360° Interactive Campus Experience
          </div>
          <h3 className="text-2xl font-black">
            Explore Kenfat Schools Facilities
          </h3>

          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 group">
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1000"
              alt="Virtual Campus"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
              <div className="w-16 h-16 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform">
                <Video className="w-8 h-8 fill-slate-950" />
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 text-center">
            Click play above to launch the full 3D interactive walk-through of
            Primary classrooms, Science Laboratories, Boarding Hostels, and
            Sports Pitch.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Tour