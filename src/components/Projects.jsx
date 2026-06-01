import Card from "./Card"
import projects from "../data/projectsData"

function Projects() {
  return (
    <section  id="projects"
  className="bg-white text-gray-800">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <Card
              key={project.id}
              title={project.title}
              description={project.description}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects