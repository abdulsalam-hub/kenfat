
import { Send } from "lucide-react";import emailjs from "@emailjs/browser";
import {useRef} from "react";
const Form = ({setToastMessage}) => {
  const form = useRef();

  const sendEmail = () => {
  

    emailjs
      .sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", form.current, {
        publicKey: "YOUR_PUBLIC_KEY"
      })
      .then(
        () => {
          console.log("SUCCESS!");
         setToastMessage(
          true
         );
        },
        (error) => {
          console.log("FAILED...", error.text);
          alert("Message not  sent successfully!please retry again.");
        }
      );
  };
  return (
    <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-lg">
      <h3 className="text-2xl font-extrabold text-slate-900 mb-6">
        Send Us a Direct Message
      </h3>
      <form onSubmit={sendEmail} ref={form} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Full Name
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Mr. John Doe"
              className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Phone Number
            </label>
            <input
              required
              type="tel"
              placeholder="08012345678"
              className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
            Email Address
          </label>
          <input
            required
            type="email"
            placeholder="john@example.com"
            className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
            Interested Division
          </label>
          <select className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white">
            <option>Primary & Nursery School</option>
            <option>Secondary College (JSS/SSS)</option>
            <option>General Information</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
            Your Message
          </label>
          <textarea
            required
            rows={4}
            placeholder="How can we assist you?"
            className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
          ></textarea>
        </div>

        <button
          
          type="submit"
          className="w-full py-3.5 cursor-pointer bg-yellow-300 hover:bg-amber-800 text-white font-extrabold rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" /> Send Inquiry
        </button>
      </form>
    </div>
  );
};

export default Form