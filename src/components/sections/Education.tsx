import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar } from "lucide-react";

const educationData = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Poornima University, Jaipur",
    location: "Rajasthan, India",
    period: "2021 - 2024",
    score: "CGPA: 6.12"
  },
  {
    degree: "Higher Secondary (12th)",
    institution: "Govt Sen Sec School, Reendli",
    location: "RBSE Board",
    period: "2020",
    score: "77.20%"
  },
  {
    degree: "Secondary (10th)",
    institution: "Govt Sen Sec School, Reendli",
    location: "RBSE Board",
    period: "2018",
    score: "53.83%"
  }
];

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 bg-background" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm font-medium tracking-wider uppercase">
            Education
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Academic Background
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

            {educationData.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.15 }}
                className={`relative flex items-center mb-8 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gradient-accent md:-translate-x-1/2 z-10" />

                {/* Content card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                }`}>
                  <div className="bg-card p-5 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300">
                    <div className="flex items-center gap-2 text-accent mb-2">
                      <GraduationCap className="w-4 h-4" />
                      <span className="text-xs font-mono">{edu.period}</span>
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {edu.institution}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {edu.location}
                      </span>
                      <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-md">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;