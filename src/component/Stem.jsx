

const Stem = ({setIsApplyModal}) => {
  return (
    <div className="bg-linear-to-r from-slate-900 to-indigo-950 text-white p-8 md:p-12 rounded-3xl border border-indigo-800 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="space-y-4 max-w-2xl">
        <span className="px-3 py-1 mb-2 bg-amber-500 text-slate-950 font-black text-xs rounded-full uppercase">
          Tech & Innovation Hub
        </span>
        <h3 className="text-2xl md:text-3xl font-black mt-2">
          Coding, Robotics & Artificial Intelligence for Every Student
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          Starting from Basic 3 in Primary up to SSS3, students undergo
          practical training in Scratch, Python, Robotics hardware, and Web
          design.
        </p>
      </div>
      <button
        onClick={setIsApplyModal}
        className="px-6 py-3.5 w-full block bg-amber-500 cursor-pointer hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl text-sm whitespace-nowrap shadow-lg"
      >
        Enroll Your Child Today !
      </button>
    </div>
  );
};

export default Stem