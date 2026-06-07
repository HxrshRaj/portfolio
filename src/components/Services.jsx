import React from "react";
import { motion } from "framer-motion";

const expertise = [
  {
    number: "01",
    title: "Agentic AI Systems",
    description:
      "Building autonomous multi-agent workflows using LLMs, AutoML pipelines, RAG architectures, and intelligent decision-making systems.",
  },
  {
    number: "02",
    title: "Data Engineering",
    description:
      "Designing scalable data pipelines using Kafka, PostgreSQL, and backend architectures that efficiently process, validate, and transform large-scale datasets.",
  },
  {
    number: "03",
    title: "Computer Vision Research",
    description:
      "Developing AI-powered tracking systems, predictive analytics models, crowd monitoring solutions, and IoT-integrated intelligent applications.",
  },
  {
    number: "04",
    title: "Software Engineering",
    description:
      "Creating robust backend systems, APIs, distributed architectures, and scalable applications that bridge research with real-world deployment.",
  },
];

const ExpertiseCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
    >
      <div className="text-[#ff2a2a] text-5xl font-black mb-4">
        {item.number}
      </div>

      <h3 className="text-2xl font-black text-gray-900 mb-4">
        {item.title}
      </h3>

      <p className="text-gray-600 leading-relaxed">
        {item.description}
      </p>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section
      id="services"
      className="bg-white py-28 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="absolute top-20 right-20 w-72 h-72 bg-red-100 rounded-full blur-3xl opacity-30"></div>

      <div className="absolute bottom-20 left-20 w-72 h-72 bg-red-200 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block mb-8"
        >
          <span className="border border-gray-300 px-5 py-2 rounded-full text-sm font-semibold text-gray-700 bg-white shadow-sm">
            Areas of Expertise
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-gray-900 max-w-5xl leading-tight"
        >
          Transforming Research,
          <span className="text-[#ff2a2a]"> AI </span>
          & Data Into Intelligent Solutions
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-lg max-w-3xl mt-8 leading-relaxed"
        >
          My work combines Artificial Intelligence, Data Engineering,
          Computer Vision, and scalable software systems to build
          impactful real-world applications that solve complex problems
          through innovation and intelligent automation.
        </motion.p>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">
                     {expertise.map((item, index) => (
            <ExpertiseCard
              key={index}
              item={item}
              index={index}
            />
          ))}
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-20"
        >
          <p className="text-2xl md:text-3xl font-black text-gray-900">
            Always Learning.
            <span className="text-[#ff2a2a]"> Always Building.</span>
          </p>

          <p className="text-gray-500 mt-3">
            Passionate about AI, Research, and Scalable Systems.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;