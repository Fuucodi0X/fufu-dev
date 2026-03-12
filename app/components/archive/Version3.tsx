import { portfolioData } from "../../data";

export default function Version3() {
  return (
    <div className="min-h-screen bg-[#f3f4f6] p-4 md:p-8 font-sans flex items-center justify-center pb-32">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 md:grid-rows-[auto_auto] gap-4 md:gap-6">
        
        {/* Intro Card */}
        <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm md:col-span-2 flex flex-col justify-center border border-zinc-100 transition-transform hover:-translate-y-1 duration-300">
          <div className="w-16 h-16 bg-zinc-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6">
            {portfolioData.name.split(" ").map(n => n[0]).join("")}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-3 tracking-tight">
            Hi, I'm {portfolioData.name.split(" ")[0]}.
          </h1>
          <p className="text-zinc-500 text-xl font-medium mb-6">{portfolioData.role}</p>
          <p className="text-zinc-600/90 text-lg leading-relaxed max-w-xl">{portfolioData.about}</p>
        </div>

        {/* Location & Status Card */}
        <div className="grid grid-rows-2 gap-4 md:gap-6">
          <div className="bg-zinc-900 text-white p-8 rounded-[2rem] shadow-sm flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 duration-300">
            <div className="text-5xl mb-3">🌍</div>
            <div className="font-medium text-zinc-300 text-lg">{portfolioData.location}</div>
          </div>
          <div className="bg-blue-600 text-white p-8 rounded-[2rem] shadow-sm flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 duration-300">
             <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse ring-4 ring-green-400/30 mb-4"></div>
             <div className="font-bold text-xl mb-1">Available</div>
             <div className="text-blue-200">for new opportunities</div>
          </div>
        </div>

        {/* Experience Card */}
        <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm md:col-span-2 space-y-6 border border-zinc-100 transition-transform hover:-translate-y-1 duration-300">
          <h2 className="font-bold text-2xl text-zinc-900">Recent Experience</h2>
          <div className="space-y-5">
            {portfolioData.experience.map((exp, i) => (
              <div key={i} className="group flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 bg-zinc-50 p-4 rounded-2xl hover:bg-zinc-100 transition-colors">
                <div>
                  <span className="font-bold text-zinc-900 block text-lg">{exp.role}</span>
                  <span className="text-zinc-500 font-medium">{exp.company}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{exp.type} • {exp.location.type} • {exp.location.city}</span>
                  <div className="text-zinc-600 bg-white font-mono text-sm px-3 py-1.5 rounded-lg shadow-sm">
                    {exp.period.split(" ")[0]} - {exp.period.split(" ")[2]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Card */}
        <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-zinc-100 flex flex-col transition-transform hover:-translate-y-1 duration-300">
          <h2 className="font-bold text-2xl text-zinc-900 mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-2.5">
            {portfolioData.skills.map((skill, i) => (
              <span key={i} className="text-sm font-semibold bg-zinc-100 hover:bg-zinc-200 text-zinc-700 px-4 py-2 rounded-xl transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
