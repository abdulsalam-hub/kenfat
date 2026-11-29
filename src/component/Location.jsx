import { MapPin, Phone, Mail } from "lucide-react";

const Location = () => {
  return (
    <section className="lg:col-span-5 bg-linear-to-br from-slate-900 via-amber-950 to-slate-900 text-white p-8 md:p-10 rounded-3xl space-y-8 shadow-xl" aria-labelledby="school-contact-heading">
      <div>
        <h2 id="school-contact-heading" className="text-2xl font-black text-amber-400">
          Kenfat Schools Management
        </h2>
        <p className="text-slate-300 text-sm mt-2">Primary &amp; Secondary Section</p>
      </div>

      <div className="space-y-6 text-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/10 rounded-xl text-amber-400">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-bold text-white">School Address</h3>
            <address className="not-italic text-slate-300 text-xs mt-1 leading-relaxed">
              1 Ahmed Street, off Imam Hamidu Street, via Femi Coker Drive,
              Labora, Ibeju-Lekki, Lagos, Nigeria.
            </address>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/10 rounded-xl text-amber-400">
            <Phone className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-bold text-white">Phone Contacts</h3>
            <div className="text-slate-300 text-xs mt-1 flex flex-col gap-1">
              <a href="tel:+2348063088119" className="hover:text-amber-300">+234 806 308 8119</a>
              <a href="tel:+2348139122616" className="hover:text-amber-300">+234 813 912 2616</a>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/10 rounded-xl text-amber-400">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-bold text-white">Email Enquiries</h3>
            <a href="mailto:ahmedkehinde4@gmail.com" className="text-slate-300 text-xs mt-1 inline-block hover:text-amber-300">
              ahmedkehinde4@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-white/10">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Visiting Hours
        </h3>
        <p className="text-xs text-slate-300">Monday - Friday: 8:00 AM - 3:00 PM</p>
      </div>
    </section>
  );
};

export default Location;
