

const StuResult = () => {
  return (
    <div>
      {" "}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
          <div className="text-xs text-indigo-600 font-bold">2nd Term GPA</div>
          <div className="text-2xl font-black text-indigo-950 mt-1">
            3.92 / 4.0
          </div>
          <div className="text-[10px] text-emerald-600 font-bold mt-1">
            Class Rank: 2nd of 45
          </div>
        </div>
        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
          <div className="text-xs text-emerald-600 font-bold">Fee Payment</div>
          <div className="text-2xl font-black text-emerald-950 mt-1">
            CLEARED
          </div>
          <div className="text-[10px] text-emerald-700 font-bold mt-1">
            100% Paid for 2026
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-700 uppercase">
          Recent Assessment Grades
        </h4>
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="font-medium">Physics Practical Test:</span>{" "}
            <span className="font-extrabold text-emerald-600">92% (A)</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Further Mathematics:</span>{" "}
            <span className="font-extrabold text-emerald-600">88% (A)</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">English Literature:</span>{" "}
            <span className="font-extrabold text-indigo-600">84% (B+)</span>
          </div>
        </div>
      </div>
      <button className="w-full py-3 bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-indigo-800">
        {/* <Download className="w-4 h-4" />*/} Download Official Result Sheet
        (PDF)
      </button>
    </div>
  );
}

export default StuResult