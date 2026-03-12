import { portfolioData } from "../../data";

export default function Version4() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#ededed] p-6 md:p-24 font-sans selection:bg-white selection:text-black pb-32">
      <div className="max-w-3xl mx-auto">
        <header className="mb-32 pt-12 md:pt-0">
          <h1 className="text-6xl md:text-8xl font-medium tracking-tight mb-8 text-white">
            {portfolioData.name}.
          </h1>
          <p className="text-2xl md:text-4xl font-light text-[#888] mb-12 leading-tight">
            I craft resilient backends and intuitive frontends.
          </p>
          <a href={`mailto:${portfolioData.email}`} className="inline-flex items-center justify-center border border-[#333] hover:border-white hover:bg-white hover:text-black transition-all px-8 py-4 rounded-full text-sm font-medium">
            Let's Collaborate
          </a>
        </header>

        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-[#555]">Experience</h2>
            <div className="h-px bg-[#222] flex-1"></div>
          </div>
          <div className="flex flex-col gap-12">
            {portfolioData.experience.map((exp, i) => (
              <div key={i} className="group cursor-default relative">
                <div className="absolute -left-6 top-3 w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"></div>
                <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2 gap-2 md:gap-0">
                  <h3 className="text-2xl md:text-3xl font-medium text-white group-hover:text-[#ccc] transition-colors">{exp.role}</h3>
                  <span className="text-sm text-[#666] font-mono whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="text-lg md:text-xl text-[#888] font-light">{exp.company}</p>
                <p className="text-sm font-mono mt-1 text-[#555]">{exp.type} • {exp.location.type} • {exp.location.city}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-[#555]">Expertise</h2>
            <div className="h-px bg-[#222] flex-1"></div>
          </div>
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-4">
            {portfolioData.skills.map((skill, i) => (
              <li key={i} className="text-[#aaa] text-lg font-light flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-[#333] rounded-full"></span>
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
