"use client"

import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Lokesh{" "}
              <span className="bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">Nagrikar</span>
            </h1>
            <p className="text-xl text-muted-foreground">Full Stack Java Developer</p>
            <p className="text-lg text-muted-foreground max-w-lg">
              Building scalable web applications with React.js, Spring Boot, and modern technologies. Passionate about
              clean code and efficient solutions.
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <Link
              href="https://github.com/lokeshnagrikar"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github size={24} />
            </Link>
            <Link
              href="https://www.linkedin.com/in/lokesh-nagrikar"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </Link>
            <Link
              href="#contact"
              className="p-3 rounded-lg bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground transition-colors"
              aria-label="Email"
            >
              <Mail size={24} />
            </Link>
          </div>

          <Link
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105"
          >
            View My Work <ArrowRight size={20} />
          </Link>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-3xl"></div>
          <div className="relative bg-card border border-border rounded-2xl p-8 space-y-4">
            <div className="h-48 bg-linear-to-br from-blue-500 to-cyan-500 rounded-lg opacity-20"></div>
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
