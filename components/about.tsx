"use client"

export default function About() {
  return (
    <section id="about" className="px-6 py-20 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-balance">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm a dedicated Full Stack Developer with hands-on experience in building web applications using React.js,
              Spring Boot, and Java. Passionate about creating efficient, scalable solutions that solve real-world
              problems.
            </p>
            <p>
              Recently completed an internship at Comdata Innovation Pvt. Ltd., where I gained practical experience in
              microservices architecture, REST APIs, and modern development practices. I'm eager to contribute to
              dynamic projects and continue learning industry best practices.
            </p>
            <p>
              Located in Pune, Maharashtra, I'm always excited to collaborate on innovative projects and work with
              talented teams to deliver exceptional results.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="font-semibold text-lg mb-2">Education</h3>
              <p className="text-sm text-muted-foreground mb-1">Bachelor of Commerce in Computer Applications</p>
              <p className="text-sm text-muted-foreground">Tirpude Institute of Management Education, Nagpur</p>
            </div>

            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="font-semibold text-lg mb-2">Location</h3>
              <p className="text-sm text-muted-foreground">Pune, Maharashtra, India</p>
              <p className="text-sm text-muted-foreground">📞 +91 86984 95674</p>
              <p className="text-sm text-muted-foreground">📧 lokeshnagrikar14@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
