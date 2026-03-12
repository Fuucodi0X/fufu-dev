import { portfolioData } from "../../data";

export default function Version2() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 p-8 md:p-16 font-sans selection:bg-black selection:text-white pb-32">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        <header className="lg:col-span-4 flex flex-col justify-between h-full">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-[0.9] mb-6">
              {portfolioData.name.split(" ").map((n, i) => <span key={i} className="block">{n}</span>)}
            </h1>
            <p className="text-lg font-medium border-t-4 border-zinc-900 pt-4 mt-6 inline-block w-full">
              {portfolioData.role} <br/>
              <span className="text-zinc-500 font-normal">{portfolioData.location}</span>
            </p>
          </div>
        </header>

        <main className="lg:col-span-8 space-y-20 lg:ml-12">
          <section>
            <p className="text-2xl md:text-3xl font-light leading-snug tracking-tight text-zinc-700">
              {portfolioData.about}
            </p>
          </section>

          <section>
            <h2 className="uppercase font-bold tracking-[0.2em] text-xs mb-8 border-b border-zinc-200 pb-4 text-zinc-400">
              Experience
            </h2>
            <div className="space-y-12">
              {portfolioData.experience.map((exp, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-sm font-semibold tracking-wide text-zinc-400 font-mono mt-1">
                    {exp.period.split(" - ")[0]} <br className="hidden md:block"/> - {exp.period.split(" - ")[1]}
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="font-bold text-xl md:text-2xl mb-1">{exp.role}</h3>
                    <p className="text-zinc-500 text-lg mb-1">{exp.company}</p>
                    <p className="text-zinc-400 text-sm font-mono uppercase tracking-wide">{exp.type} • {exp.location.type} • {exp.location.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="uppercase font-bold tracking-[0.2em] text-xs mb-8 border-b border-zinc-200 pb-4 text-zinc-400">
              Capabilities
            </h2>
            <div className="text-lg md:text-xl leading-relaxed text-zinc-700">
              {portfolioData.skills.join("  /  ")}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
