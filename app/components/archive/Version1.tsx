import { portfolioData } from "../../data";

export default function Version1() {
  return (
    <div className="min-h-screen bg-[#0c0c0c] text-green-500 p-6 md:p-12 font-mono selection:bg-green-500 selection:text-black">
      <div className="max-w-3xl mx-auto space-y-10">
        <header>
          <h1 className="text-3xl font-bold">{'>'} {portfolioData.name.toLowerCase().replace(/ /g, '_')}</h1>
          <p className="mt-2 text-green-400/70">{portfolioData.role}</p>
        </header>

        <section>
          <h2 className="text-xl border-b border-green-500/30 pb-2 mb-4">~$ cat about.md</h2>
          <p className="leading-relaxed text-green-400/90">{portfolioData.about}</p>
        </section>

        <section>
          <h2 className="text-xl border-b border-green-500/30 pb-2 mb-4">~$ ls -la experience/</h2>
          <ul className="space-y-6">
            {portfolioData.experience.map((exp, i) => (
              <li key={i} className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                <div>
                  <div className="text-lg font-semibold text-green-400">./{exp.role.toLowerCase().replace(/ /g, '-')}</div>
                  <div className="text-sm text-green-500/60 mt-1">@ {exp.company} [{exp.type}, {exp.location.type}, {exp.location.city}]</div>
                </div>
                <div className="text-sm font-mono text-green-500/40 mt-1 md:mt-0">{exp.period}</div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl border-b border-green-500/30 pb-2 mb-4">~$ echo $SKILLSET</h2>
          <div className="flex flex-wrap gap-3">
            {portfolioData.skills.map((skill, i) => (
              <span key={i} className="bg-green-500/10 border border-green-500/20 px-3 py-1.5 text-sm rounded-md">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <div className="animate-pulse pt-8 text-xl">_</div>
      </div>
    </div>
  );
}
