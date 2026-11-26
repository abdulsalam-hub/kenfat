

const SchStats = ({SCHOOL_STATS}) => {
  return (
    <section className="bg-indigo-900 text-white py-10 border-t border-indigo-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {SCHOOL_STATS.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10"
              >
                <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl">
                  <IconComp className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-black text-amber-400">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm font-medium text-indigo-200">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SchStats