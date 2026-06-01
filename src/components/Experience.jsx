import Card from "./Card"
import experiences from "../data/experienceData"

function Experience() {
  return (
    <section className="bg-sky-50 text-gray-800">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {experiences.map((experience) => (
            <Card
              key={experience.id}
              title={experience.title}
              description={experience.description}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Experience