
import { MapPin,Phone,Mail } from "lucide-react";
const Location = () => {
  return (
    <div className="lg:col-span-5 bg-linear-to-br from-slate-900 via-amber-950 to-slate-900 text-white p-8 md:p-10 rounded-3xl space-y-8 shadow-xl">
      <div>
        <h3 className="text-2xl font-black text-amber-400">
          Kenfat Schools Management
        </h3>
        <p className="text-slate-300 text-sm mt-2">
          Primary & Secondary Section
        </p>
      </div>

      <div className="space-y-6 text-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/10 rounded-xl text-amber-400">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white">School Address</h4>
            <p className="text-slate-300 text-xs mt-1 capitalize">
              1 Ahmed str off imam hamidu str via femi coker
              drive,labora,ibeju-lekki,Lagos,Nigeria.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/10 rounded-xl text-amber-400">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white">Phone Contacts</h4>
            <p className="text-slate-300 text-xs mt-1">
              +234 (0) 8063088119 / +234 (0) 8139122616
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/10 rounded-xl text-amber-400">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white">Email Enquiries</h4>
            <p className="text-slate-300 text-xs mt-1">
              ahmedkehinde4@gmail.com
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-white/10">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Visiting Hours
        </h4>
        <p className="text-xs text-slate-300">
          Monday - Friday: 8:00 AM - 3:00 PM
        </p>
      </div>
    </div>
  );
}

export default Location