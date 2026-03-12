import { portfolioData } from "../data";

export default function Version6() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black pb-24 md:pb-0 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        
        {/* Static Left Side (Swiss Grid style) */}
        <header className="lg:col-span-3 lg:sticky lg:top-0 lg:h-screen p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-200/60 dark:border-stone-800/60 bg-[#fafafa] dark:bg-[#0a0a0a] z-10 overflow-y-auto custom-scrollbar transition-colors duration-300">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-5xl lg:text-5xl xl:text-6xl font-bold tracking-tighter uppercase leading-[0.9] mb-6 break-words relative -left-1">
              {portfolioData.name.split(" ").map((n, i) => <span key={i} className="block">{n}</span>)}
            </h1>
            <p className="text-base font-medium border-t-4 border-zinc-900 dark:border-zinc-100 pt-4 mt-6 inline-block w-full transition-colors duration-300">
              {portfolioData.role} <br/>
              <span className="text-zinc-500 dark:text-zinc-400 font-normal">{portfolioData.location}</span>
            </p>


            <div className="mt-12">
              <h2 className="uppercase font-bold tracking-[0.2em] text-xs mb-4 text-zinc-400 dark:text-zinc-500 border-b border-zinc-200 dark:border-zinc-800 pb-2 transition-colors duration-300">
                Tech Stack
              </h2>
              <ul className="flex flex-wrap gap-2">
                {portfolioData.skills.map((skill, i) => (
                  <li key={i} className="text-xs font-semibold uppercase tracking-wider bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 px-3 py-1.5 rounded transition-colors duration-300">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hidden lg:block pb-8 lg:pb-0">
            <h2 className="uppercase font-bold tracking-[0.2em] text-xs mb-4 text-zinc-400 dark:text-zinc-500 transition-colors duration-300">
              Connect
            </h2>
            <ul className="flex flex-wrap lg:flex-col gap-4 uppercase text-sm font-semibold tracking-wider">
              {portfolioData.socials?.map((social, i) => (
                <li key={i} className="w-fit">
                  <a href={social.url} className="hover:text-zinc-500 dark:hover:text-zinc-400 pb-1 border-b-2 border-transparent hover:border-zinc-500 dark:hover:border-zinc-400 transition-all">
                    {social.name}
                  </a>
                </li>
              ))}
              <li className="w-fit">
                <a href={`mailto:${portfolioData.email}`} className="hover:text-zinc-500 dark:hover:text-zinc-400 pb-1 border-b-2 border-transparent hover:border-zinc-500 dark:hover:border-zinc-400 transition-all lowercase tracking-normal">
                  {portfolioData.email}
                </a>
              </li>
            </ul>
          </div>
        </header>

        {/* Scrollable Right Side (Timeline style) */}
        <main className="lg:col-span-9 bg-[#fafafa] dark:bg-[#0a0a0a] relative transition-colors duration-300">
          
          <section className="lg:sticky top-0 z-20 bg-[#fafafa]/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md px-8 py-8 md:px-16 md:py-10 lg:px-24 lg:py-12 border-b border-stone-200/60 dark:border-stone-800/60 max-w-full transition-colors duration-300">
            <p className="text-xl md:text-2xl font-light leading-relaxed tracking-tight text-zinc-800 dark:text-zinc-200 max-w-4xl lg:-ml-1">
              {portfolioData.about}
            </p>
          </section>

          <div className="p-8 md:p-16 lg:px-24 lg:py-16">
            <section className="mb-24">
            <h2 className="uppercase font-bold tracking-[0.2em] text-xs mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-4 text-zinc-400 dark:text-zinc-500 transition-colors duration-300">
              Experience
            </h2>
            <div className="relative isolate font-serif">
              {/* Vertical line layout adapted from timeline */}
              <div className="absolute left-4 md:left-[8.5rem] top-2 bottom-2 w-px bg-gradient-to-b from-stone-200 via-stone-300 to-stone-200 dark:from-stone-800 dark:via-stone-700 dark:to-stone-800 -z-10 hidden sm:block transition-colors duration-300"></div>

              <div className="space-y-16 md:space-y-24">
                {portfolioData.experience.map((exp, i) => (
                  <div key={i} className="relative flex flex-col sm:flex-row gap-6 md:gap-12 pl-12 sm:pl-0 group">
                    {/* Mobile Timeline line */}
                    <div className="absolute left-4 top-2 bottom-[-4rem] w-px bg-stone-200 dark:bg-stone-800 -z-10 sm:hidden transition-colors duration-300"></div>
                    {/* Node */}
                    <div className="absolute left-[0.6rem] sm:left-[8.15rem] top-2 w-3 h-3 bg-stone-300 dark:bg-stone-700 group-hover:bg-stone-800 dark:group-hover:bg-stone-200 transition-colors duration-500 rounded-full ring-8 ring-[#fafafa] dark:ring-[#0a0a0a]"></div>
                    
                    <div className="sm:w-28 pt-1 sm:text-right shrink-0">
                      <time className="text-xs font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500 font-sans block border-b border-stone-200/50 dark:border-stone-800/50 pb-2 sm:border-0 sm:pb-0 transition-colors duration-300">
                        {exp.period.split(" - ")[0]}
                        <br className="hidden sm:block"/>
                        <span className="sm:hidden"> - </span>
                        <span className="hidden sm:inline">↓</span>
                        <br className="hidden sm:block"/>
                        {exp.period.split(" - ")[1]}
                      </time>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-bold text-2xl md:text-3xl text-stone-900 dark:text-stone-100 mb-2 transition-colors duration-300">{exp.company}</h3>
                      <p className="text-lg text-stone-600 dark:text-stone-400 font-medium font-sans transition-colors duration-300">{exp.role}</p>
                      <div className="mt-4 flex gap-2">
                        <p className="inline-block text-xs font-sans tracking-wider uppercase bg-white dark:bg-stone-900 text-stone-500 dark:text-stone-400 px-3 py-1 rounded-full shadow-sm border border-stone-100 dark:border-stone-800 transition-colors duration-300">
                          {exp.type} • {exp.location.type} • {exp.location.city}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Mobile Connect Footer */}
          <section className="lg:hidden border-t border-stone-200/60 dark:border-stone-800/60 pt-8 mt-12 mb-4">
            <h2 className="uppercase font-bold tracking-[0.2em] text-xs mb-4 text-zinc-400 dark:text-zinc-500 transition-colors duration-300">
              Connect
            </h2>
            <ul className="flex flex-col gap-4 uppercase text-sm font-semibold tracking-wider">
              {portfolioData.socials?.map((social, i) => (
                <li key={i} className="w-fit">
                  <a href={social.url} className="hover:text-zinc-500 dark:hover:text-zinc-400 pb-1 border-b-2 border-transparent hover:border-zinc-500 dark:hover:border-zinc-400 transition-all">
                    {social.name}
                  </a>
                </li>
              ))}
              <li className="w-fit">
                <a href={`mailto:${portfolioData.email}`} className="hover:text-zinc-500 dark:hover:text-zinc-400 pb-1 border-b-2 border-transparent hover:border-zinc-500 dark:hover:border-zinc-400 transition-all lowercase tracking-normal">
                  {portfolioData.email}
                </a>
              </li>
            </ul>
          </section>

          </div>

        </main>
      </div>
    </div>
  );
}
