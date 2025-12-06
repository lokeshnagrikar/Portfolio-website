"use client"

import { Code2, Database, Wrench } from "lucide-react"

export default function Skills() {
  const skillsData = [
    {
      category: "Frontend",
      icon: Code2,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Tailwind CSS"],
    },
    {
      category: "Backend",
      icon: Database,
      skills: ["Java", "Spring Boot", "Spring Security", "Node.js", "RESTful APIs", "Microservices", "Hibernate/JPA"],
    },
    {
      category: "Tools & Others",
      icon: Wrench,
      skills: ["MySQL", "MongoDB", "Postman", "Git", "GitHub", "IntelliJ IDEA"],
    },
  ]

  return (
    <section id="skills" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-balance">Skills & Expertise</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((skillGroup) => {
            const Icon = skillGroup.icon
            return (
              <div
                key={skillGroup.category}
                className="bg-card border border-border rounded-xl p-8 hover:border-accent/50 transition-all hover:shadow-lg"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Icon size={28} className="text-blue-500" />
                  <h3 className="text-xl font-semibold">{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-sm text-foreground hover:bg-accent/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
