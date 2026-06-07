import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "DocuMind",
    subtitle: "Agentic AutoML Orchestrator",
    tech: "Python • Groq API • Llama 3.1 • Streamlit",
    description:
      "Built a multi-agent AI system capable of automatically identifying ML tasks, training models, generating explainable AI insights, and producing executive-level deployment reports.",
  },

  {
    title: "OmniRoute",
    subtitle: "Data Workflow Engine",
    tech: "Java • Spring Boot • Data Engineering",
    description:
      "Engineered a scalable backend architecture implementing queue-based backpressure mechanisms and asynchronous processing for reliable large-scale data ingestion.",
  },

  {
    title: "PayStream",
    subtitle: "High-Volume Data Pipeline",
    tech: "Node.js • PostgreSQL • Kafka",
    description:
      "Developed a real-time event processing pipeline with Kafka and Dead Letter Queues to improve resilience, reliability, and analytical throughput.",
  },
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="bg-[#141414] border border-white/10 rounded-3xl p-8 hover:border-[#ff2a2a] transition duration-500"
    >
      <h3 className="text-3xl font-black text-white mb-2">
        {project.title}
      </h3>

      <p className="text-[#ff2a2a] font-semibold mb-4">
        {project.subtitle}
      </p>

      <p className="text-sm text-gray-400 mb-6">
        {project.tech}
      </p>

      <p className="text-gray-300 leading-relaxed">
        {project.description}
      </p>
    </motion.div>
  );
};
console.log("PROJECTS LOADED");
const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-[#0a0a0a] py-28 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 right-20 w-80 h-80 bg-red-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="border border-white/20 px-5 py-2 rounded-full text-sm text-white">
            Featured Projects
          </span>

          <h2 className="text-4xl md:text-6xl font-black text-white mt-8 max-w-5xl leading-tight">
            Building Intelligent
            <span className="text-[#ff2a2a]"> Systems </span>
            Through AI, Data & Software Engineering
          </h2>

          <p className="text-gray-400 text-lg mt-6 max-w-3xl leading-relaxed">
            A selection of projects showcasing expertise in Agentic AI,
            Data Engineering, Backend Systems, and Scalable Architecture.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
            />
          ))}
        </div>
                 {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-2xl md:text-3xl font-black text-white">
            Research. Build.
            <span className="text-[#ff2a2a]"> Deploy.</span>
          </p>

          <p className="text-gray-500 mt-3">
            Focused on solving real-world problems through intelligent systems.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;