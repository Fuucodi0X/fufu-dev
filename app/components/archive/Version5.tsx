import { portfolioData } from "../../data";

export default function Version5() {
  return (
    <div className="min-h-screen bg-[#fdfcfa] text-stone-800 p-6 md:p-16 lg:p-24 font-serif pb-32">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-24 md:mb-32 pt-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-stone-900">{portfolioData.name}</h1>
          <p className="text-stone-500 italic max-w-xl mx-auto text-xl md:text-2xl leading-relaxed">
            "{portfolioData.about}"
          </p>
        </div>

        <div className="relative isolate">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-[8.5rem] top-2 bottom-2 w-px bg-gradient-to-b from-stone-200 via-stone-300 to-stone-200 -z-10 hidden sm:block"></div>

          <div className="space-y-16 md:space-y-24">
            {portfolioData.experience.map((exp, i) => (
              <div key={i} className="relative flex flex-col sm:flex-row gap-6 md:gap-12 pl-12 sm:pl-0">
                {/* Mobile line (when small) */}
                <div className="absolute left-4 top-2 bottom-[-4rem] w-px bg-stone-200 -z-10 sm:hidden"></div>
                
                {/* Node */}
                <div className="absolute left-[0.6rem] sm:left-[8.15rem] top-2 w-3 h-3 bg-stone-800 rounded-full ring-8 ring-[#fdfcfa]"></div>
                
                {/* Date (Left Side on Desktop) */}
                <div className="sm:w-28 pt-1 sm:text-right shrink-0">
                  <time className="text-xs font-bold uppercase tracking-widest text-stone-400 block border-b border-stone-200/50 pb-2 sm:border-0 sm:pb-0">
                    {exp.period.split(" - ")[0]}
                    <br className="hidden sm:block"/>
                    <span className="sm:hidden"> - </span>
                    <span className="hidden sm:inline">↓</span>
                    <br className="hidden sm:block"/>
                    {exp.period.split(" - ")[1]}
                  </time>
                </div>
                
                {/* Content (Right Side) */}
                <div className="flex-1">
                  <h3 className="font-bold text-2xl md:text-3xl text-stone-900 mb-2">{exp.company}</h3>
                  <p className="text-lg text-stone-600 font-medium font-sans">{exp.role}</p>
                  <p className="inline-block mt-3 text-xs font-sans tracking-wider uppercase bg-stone-100 text-stone-500 px-3 py-1 rounded-full">
                    {exp.type} • {exp.location.type} • {exp.location.city}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-32 pt-16 border-t border-stone-200">
          <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400 mb-8 text-center sm:text-left">Tech Arsenal</h3>
          <div className="flex flex-wrap gap-x-8 gap-y-4 justify-center sm:justify-start">
            {portfolioData.skills.map((skill, i) => (
              <span key={i} className="text-stone-700 text-lg md:text-xl font-medium border-b border-transparent hover:border-stone-800 transition-colors cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
