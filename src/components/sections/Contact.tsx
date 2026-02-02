import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8094603700",
      href: "tel:+918094603700"
    },
    {
      icon: Mail,
      label: "Email",
      value: "pramodsaini189@gmail.com",
      href: "mailto:pramodsaini189@gmail.com"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Jaipur, India",
      href: null
    }
  ];

  const socials = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pramod-saini-a73405282/"
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/pramodsaini189"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-secondary/30" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm font-medium tracking-wider uppercase">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Get In Touch
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            I'm currently open to new opportunities. Whether you have a question or just want to say hi, feel free to reach out!
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="flex flex-col items-center p-6 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <span className="text-xs text-muted-foreground mb-1">
                      {item.label}
                    </span>
                    <span className="text-sm font-medium text-foreground text-center">
                      {item.value}
                    </span>
                  </a>
                ) : (
                  <div className="flex flex-col items-center p-6 bg-card rounded-xl shadow-card">
                    <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center mb-3">
                      <item.icon className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <span className="text-xs text-muted-foreground mb-1">
                      {item.label}
                    </span>
                    <span className="text-sm font-medium text-foreground text-center">
                      {item.value}
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-center gap-4"
          >
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-card rounded-lg shadow-card hover:shadow-card-hover hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-medium"
              >
                <social.icon className="w-5 h-5" />
                <span className="text-sm">{social.label}</span>
              </a>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center mt-12"
          >
            <a
              href="mailto:pramodsaini189@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-accent text-accent-foreground font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              <Send className="w-5 h-5" />
              Say Hello
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;