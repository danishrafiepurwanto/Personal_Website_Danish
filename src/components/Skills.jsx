import Card from "./Card"

import hardSkills from "../data/hardSkillsData"
import softSkills from "../data/softSkillsData"

function Skills() {
  return (
    <section id="skills"
  className="bg-sky-50 text-gray-800">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Skills
        </h2>

        {/* Hard Skills */}
        <div className="mb-20">

          <h3 className="text-3xl font-semibold mb-8 text-blue-400">
            Hard Skills
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {hardSkills.map((skill) => (
              <Card
                key={skill.id}
                title={skill.title}
                description={skill.description}
              />
            ))}

          </div>

        </div>

        {/* Soft Skills */}
        <div>

          <h3 className="text-3xl font-semibold mb-8 text-blue-400">
            Soft Skills
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {softSkills.map((skill) => (
              <Card
                key={skill.id}
                title={skill.title}
                description={skill.description}
              />
            ))}

          </div>

        </div>

      </div>

    </section>
  )
}

export default Skills