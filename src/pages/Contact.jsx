
import Form from "../component/Form";
import Location from "../component/Location";
import Position from "../component/Position";
import Seo from "../component/Seo";
import Reveal from "../modal/Reveal";

const Contact = ({setToastMessage}) => {
  return (
    <Reveal>
      <Seo
        title={`contact`}
        description={`Get in touch with kenfat management for enquiris and enrolment.`}
      />
      <div className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-widest block mb-2">
              Get in Touch
            </span>
            <h1 className="text-4xl font-black text-slate-900">
              We'd Love to Hear From You
            </h1>
            <p className="text-slate-600 mt-2 text-base">
              Visit our campus or send us an inquiry directly online.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Information */}
            <Location />

            {/* Send Message Form */}
            <Form  setToastMessage={setToastMessage} />
          </div>
          <Position />
        </div>
      </div>
    </Reveal>
  );
};

export default Contact