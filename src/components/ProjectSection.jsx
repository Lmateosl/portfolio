import ProjectGrid from './ProjectGrid'
import SectionHeader from './SectionHeader'
import { projectsData } from '../data/projectsData'

function ProjectSection() {
  return (
    <section id="projects" className="scroll-mt-28">
      <SectionHeader
        eyebrow="Selected Projects"
        title="Public work that supports the same engineering range shown in private production systems."
        description="A focused selection of live products and GitHub projects across full-stack delivery, frontend product work, and applied AI."
      />

      <div className="mt-10 space-y-12">
        {projectsData.map((category) => (
          <ProjectGrid
            key={category.id}
            title={category.title}
            description={category.description}
            projects={category.projects}
          />
        ))}
      </div>
    </section>
  )
}

export default ProjectSection
