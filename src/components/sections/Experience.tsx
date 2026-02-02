import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 bg-secondary/30" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm font-medium tracking-wider uppercase">
            Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Where I've Worked
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative pl-8 border-l-2 border-accent/30">
            <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-accent" />
            
            <div className="bg-card p-6 rounded-xl shadow-card">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-2 text-accent">
                  <Briefcase className="w-5 h-5" />
                  <span className="font-semibold">Frontend Web Developer</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-2">
                ATS Global Tech
              </h3>
              
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                <Calendar className="w-4 h-4" />
                <span>June 2024 - Present</span>
                <span className="px-2 py-0.5 bg-accent/10 text-accent rounded-full text-xs font-medium">
                  1+ Year
                </span>
              </div>
              
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1.5">▹</span>
                  <span>Developing responsive web applications using React.js and Tailwind CSS</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1.5">▹</span>
                  <span>Building dynamic dashboards, management systems, and client websites</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1.5">▹</span>
                  <span>Implementing responsive layouts, routing, and state management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1.5">▹</span>
                  <span>Collaborating with teams to deliver high-quality frontend solutions</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;