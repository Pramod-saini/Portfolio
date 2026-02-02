import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Hotel Management System",
    description: "A fully functional and responsive Hotel Management System designed to streamline hotel operations including room management, bookings, guests, expenses, and employee handling.",
    tech: ["React.js", "Tailwind CSS", "React Router", "Vite", "JavaScript"],
    link: "http://hms.atsglobaltech.in",
    highlights: [
      "Dynamic dashboard with bookings, revenue, and occupancy tracking",
      "Room management with real-time status updates",
      "Integrated HRMS modules for attendance and payroll"
    ]
  },
  {
    title: "Sri Krishna Balram Seva Trust",
    description: "Official NGO website highlighting charitable activities, donation support, and social welfare programs for animal care and volunteer engagement.",
    tech: ["React.js", "Tailwind CSS", "React Router", "Vite"],
    link: "https://hingonia.org/",
    highlights: [
      "Online donation flow with clear call-to-action",
      "Dedicated sections for programs and initiatives",
      "Mobile-responsive and accessible design"
    ]
  },
  {
    title: "Food Fiesta",
    description: "A recipe and culinary inspiration platform providing users with a collection of mouthwatering dishes, cooking tips, and vibrant UI experience.",
    tech: ["React.js", "Tailwind CSS"],
    link: "https://food-websity.vercel.app/",
    highlights: [
      "Recipe browsing with category filtering and search",
      "Detailed recipe pages with ingredients and steps",
      "Performance-optimized and accessible"
    ]
  },
  {
    title: "Sudo Techlabs",
    description: "Official IT services company website showcasing digital offerings, services, industries served, blogs, careers, and team portfolios.",
    tech: ["React.js", "Tailwind CSS", "React Router", "Vite"],
    link: "https://sudotechlabs.com",
    highlights: [
      "Fully responsive mobile-first design",
      "Dynamic team portfolio sections",
      "Reusable component architecture"
    ]
  },
  {
    title: "CGWA Water NOC",
    description: "Official website for Fortune Enterprises showcasing CGWA Water NOC services, compliance workflow, and client support for groundwater approvals.",
    tech: ["React.js", "Tailwind CSS", "React Router", "Vite"],
    link: "https://noc.codercom.in/",
    highlights: [
      "Mobile-first responsive design",
      "Multi-page navigation with React Router",
      "Professional service presentation"
    ]
  }
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 bg-background" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm font-medium tracking-wider uppercase">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="group bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label={`Visit ${project.title}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
                  {project.description}
                </p>

                <ul className="space-y-1 mb-4">
                  {project.highlights.slice(0, 2).map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-accent mt-0.5">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-secondary text-muted-foreground text-xs font-mono rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;