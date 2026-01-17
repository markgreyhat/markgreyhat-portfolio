"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Vpn.netbill.site - VPN Billing System",
    description: "Advanced VPN billing and management system with subscription handling, payment processing, and user authentication.",
    tech: ["Node.js", "MongoDB", "Stripe", "JWT"],
    image: "https://via.placeholder.com/400x250?text=VPN+Billing+System",
    link: "https://vpn.netbill.site",
    github: "#",
  },
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with payment integration and real-time inventory management.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    image: "https://via.placeholder.com/400x250?text=E+Commerce",
    link: "#",
    github: "#",
  },
  {
    title: "AI Chat Application",
    description: "Real-time chat application with AI-powered responses using WebSocket and GPT integration.",
    tech: ["React", "Node.js", "WebSocket", "OpenAI"],
    image: "https://via.placeholder.com/400x250?text=AI+Chat",
    link: "#",
    github: "#",
  },
  {
    title: "Analytics Dashboard",
    description: "Interactive analytics dashboard with real-time data visualization and custom reports.",
    tech: ["Next.js", "Chart.js", "Tailwind", "Firebase"],
    image: "https://via.placeholder.com/400x250?text=Analytics",
    link: "#",
    github: "#",
  },
  {
    title: "Task Management App",
    description: "Collaborative task management tool with real-time updates and team collaboration features.",
    tech: ["React", "Firebase", "Tailwind", "Redux"],
    image: "https://via.placeholder.com/400x250?text=Task+Manager",
    link: "#",
    github: "#",
  },
  {
    title: "Weather App",
    description: "Beautiful weather application with location-based forecasts and weather alerts.",
    tech: ["Next.js", "OpenWeather API", "Tailwind"],
    image: "https://via.placeholder.com/400x250?text=Weather",
    link: "#",
    github: "#",
  },
  {
    title: "Portfolio CMS",
    description: "Headless CMS built for creatives to manage and showcase their portfolio projects.",
    tech: ["Next.js", "MongoDB", "GraphQL", "AWS"],
    image: "https://via.placeholder.com/400x250?text=Portfolio+CMS",
    link: "#",
    github: "#",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass rounded-lg overflow-hidden hover:border-purple-500 transition-colors group"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-400 hover:text-gray-300"
                  >
                    <Github size={18} />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
