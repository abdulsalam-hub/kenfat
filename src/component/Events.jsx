import { Calendar,Clock,MapPin } from "lucide-react";
import { EVENTS_DATA } from "../Data/Data";
const Events = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {EVENTS_DATA.map((event) => (
        <div
          key={event.id}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex items-start gap-4"
        >
          <div className="bg-indigo-900 text-white p-4 rounded-2xl text-center min-w-22.5">
            <Calendar className="w-6 h-6 mx-auto mb-1 text-amber-400" />
            <div className="text-xs font-bold uppercase">
              {event.date.split(" ")[0]}
            </div>
            <div className="text-lg font-black">
              {event.date.split(" ")[1].replace(",", "")}
            </div>
          </div>
          <div className="space-y-2">
            <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-full uppercase">
              {event.category}
            </span>
            <h3 className="text-lg font-extrabold text-slate-900">
              {event.title}
            </h3>
            <div className="text-xs text-slate-500 space-y-1">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {event.time}
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {event.location}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Events