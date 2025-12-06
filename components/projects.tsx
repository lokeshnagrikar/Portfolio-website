"use client"

import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Projects() {
  const projects = [
    {
      title: "Weather App",
      description:
        "Built a responsive React.js web app that fetches real-time weather data using OpenWeatherMap API. Included autocomplete city search, error handling, and dynamic weather visuals.",
      technologies: ["React.js", "Axios", "OpenWeatherMap API", "Tailwind CSS"],
      period: "Apr 2025 - Jun 2025",
      featured: true,
      githubUrl: "https://github.com/lokeshnagrikar/Weather-App.git",
      liveUrl: "https://weather-app-ten-virid-79.vercel.app/",
      imageUrl: "https://images.unsplash.com/photo-1492011221367-f47e3ccd77a0?w=800&h=400&fit=crop",
    },
    {
      title: "Car Rental Management System",
      description:
        "Developed a secure full-stack application with role-based login (Admin/User). Integrated Spring Boot APIs for booking, car search, and filtering with JWT authentication and Spring Security.",
      technologies: ["React.js", "Spring Boot", "JWT", "Spring Security", "MySQL"],
      period: "Dec 2024 - May 2025",
      featured: true,
      githubUrl: "https://github.com/lokeshnagrikar/Car-Rental-Backend.git",
      liveUrl: "https://car-rental-frontend-chi-nine.vercel.app/",
      imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=400&fit=crop",
    },
  ]

  return (
    <section id="projects" className="px-6 py-20 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-balance">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-background border border-border rounded-xl overflow-hidden hover:border-accent/50 transition-all group"
            >
              <div className="relative h-48 overflow-hidden bg-linear-to-br from-blue-500/20 to-cyan-500/20 group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/60 to-transparent"></div>
              </div>

              <div className="p-8">
                <p className="text-sm text-muted-foreground mb-2">{project.period}</p>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-600 dark:text-blue-400 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors"
                  >
                    <Github size={18} /> Code
                  </Link>
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={18} /> Live
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
