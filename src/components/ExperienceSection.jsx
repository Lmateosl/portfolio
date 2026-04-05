import ExperienceCard from './ExperienceCard'
import SectionHeader from './SectionHeader'
import { experienceData } from '../data/experienceData'

function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28">
      <SectionHeader
        eyebrow="Professional Experience"
        title="Enterprise systems, private platforms, and real production ownership."
        description="These case studies reflect senior-level engineering across confidential systems where code cannot be shared, but architecture, scope, and impact are real."
      />

      <div className="mt-10 grid gap-6">
        {experienceData.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>
    </section>
  )
}

export default ExperienceSection
