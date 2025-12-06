"use client"

import { Calendar } from "lucide-react"

export default function Experience() {
  const experiences = [
    {
      role: "Software Developer Intern",
      company: "Comdata Innovation Pvt. Ltd.",
      location: "Pune (Remote)",
      period: "Apr 2025 - Jun 2025",
      highlights: [
        "Gained hands-on experience in Java and Spring Boot for building scalable web applications",
        "Actively contributing to the development of a microservices-based architecture",
        "Involved in writing REST APIs, managing service-to-service communication, and understanding deployment strategies",
        "Participated in team meetings, sprint planning, and code reviews under mentorship",
        "Learning industry best practices such as version control (Git) and API testing with Postman",
      ],
    },
  ]

  return (
    <section id="experience" className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-balance">Experience</h2>

        <div className="space-y-12">
          {experiences.map((exp) => (
            <div key={exp.role} className="relative pl-8 border-l-2 border-accent/30">
              <div className="absolute -left-4 top-0 w-6 h-6 bg-accent rounded-full border-4 border-background"></div>

              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-lg text-blue-500">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Calendar size={16} />
                    {exp.period}
                  </div>
                </div>

                <p className="text-muted-foreground mb-6">{exp.location}</p>

                <ul className="space-y-3">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex gap-3 text-muted-foreground">
                      <span className="text-blue-500 font-bold mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
