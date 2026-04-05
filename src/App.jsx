import ContactSection from './components/ContactSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import ProjectSection from './components/ProjectSection'
import SectionHeader from './components/SectionHeader'
import { portfolioData } from './data/portfolioData'

function App() {
  const { hero, about, contact } = portfolioData

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 sm:px-8 sm:py-10 lg:px-12">
        <header className="sticky top-4 z-20 mb-12 pt-2 sm:pt-3">
          <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/8 bg-[#111111]/75 px-5 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl">
            <a
              href="#top"
              className="text-sm font-semibold tracking-[0.24em] text-[#F5F5F5] uppercase"
            >
              Luis Mateo Sánchez
            </a>
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-6 text-sm text-[#A1A1AA]">
                <li>
                  <a className="transition-colors duration-200 hover:text-[#F5F5F5]" href="#experience">
                    Experience
                  </a>
                </li>
                <li>
                  <a className="transition-colors duration-200 hover:text-[#F5F5F5]" href="#projects">
                    Projects
                  </a>
                </li>
                <li>
                  <a className="transition-colors duration-200 hover:text-[#F5F5F5]" href="#about">
                    Approach
                  </a>
                </li>
                <li>
                  <a className="transition-colors duration-200 hover:text-[#F5F5F5]" href="#contact">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <main id="top" className="mx-auto flex w-full max-w-6xl flex-col gap-28 pb-20">
          <HeroSection {...hero} />

          <ExperienceSection />

          <ProjectSection />

          <section id="about" className="scroll-mt-28">
            <SectionHeader
              title={about.title}
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
              <article className="rounded-3xl border border-[#262626] bg-[#161616] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition duration-300 hover:scale-[1.01] hover:border-[#818CF8]/40 sm:p-9">
                <div className="space-y-6 text-base leading-8 text-[#A1A1AA]">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>

              <aside className="rounded-3xl border border-[#262626] bg-[#161616] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition duration-300 hover:scale-[1.01] hover:border-[#818CF8]/40 sm:p-9">
                <p className="text-sm font-semibold tracking-[0.2em] text-[#71717A] uppercase">
                  Core Capabilities
                </p>
                <ul className="mt-6 space-y-3 text-sm leading-7 text-[#A1A1AA]">
                  {about.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-2xl border border-[#262626] bg-[#111111] px-4 py-3.5"
                    >
                      {capability}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </section>

          <ContactSection contact={contact} />
        </main>
      </div>
    </div>
  )
}

export default App
