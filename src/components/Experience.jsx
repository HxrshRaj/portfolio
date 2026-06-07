import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    year: "2025",
    title: "Computer Vision & IoT Research Intern",
    organization: "SRM University AP",
    description:
      "Worked on predictive crowd monitoring systems by combining Computer Vision techniques and IoT sensor data for intelligent tracking and density forecasting.",
  },

  {
    year: "2026",
    title: "Oracle Certified Professional",
    organization: "Java SE 17 Developer",
    description:
      "Earned professional certification demonstrating advanced Java programming, object-oriented design, and enterprise development knowledge.",
  },

  {
    year: "2026",
    title: "Google Cloud AI Badges",
    organization: "Google Cloud Skills Boost",
    description:
      "Completed AI and Machine Learning learning paths focused on modern cloud-based AI development and deployment practices.",
  },

  {
    year: "Ongoing",
    title: "Competitive Programming",
    organization: "LeetCode & CodeChef",
    description:
      "Solved 200+ DSA and optimization problems to strengthen problem-solving, algorithms, and system design skills.",
  },
];

const TimelineCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-[#141414] border border-white/10 rounded-3xl p-8 hover:border-[#ff2a2a] transition duration-500"
    >
      <span className="text-[#ff2a2a] font-bold text-sm">
        {item.year}
      </span>

      <h3 className="text-2xl font-black text-white mt-3">
        {item.title}
      </h3>

      <p className="text-gray-400 mt-2 mb-4">
        {item.organization}
      </p>

      <p className="text-gray-300 leading-relaxed">
        {item.description}
      </p>
    </motion.div>
  );
};
console.log("EXPERIENCE LOADED");
const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-white py-28 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:70px_70px]"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="border border-gray-300 px-5 py-2 rounded-full text-sm font-medium">
            Experience & Achievements
          </span>

          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mt-8 max-w-5xl leading-tight">
            Research,
            <span className="text-[#ff2a2a]"> Certifications </span>
            & Continuous Learning
          </h2>

          <p className="text-gray-600 text-lg mt-6 max-w-3xl leading-relaxed">
            My journey spans research internships, professional
            certifications, competitive programming, and continuous
            exploration of Artificial Intelligence and scalable systems.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">

          <div className="bg-white rounded-3xl border border-gray-200 p-6 text-center shadow-sm">
            <h3 className="text-4xl font-black text-[#ff2a2a]">
              8.93
            </h3>
            <p className="text-gray-600 mt-2">
              CGPA
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-6 text-center shadow-sm">
            <h3 className="text-4xl font-black text-[#ff2a2a]">
              200+
            </h3>
            <p className="text-gray-600 mt-2">
              DSA Problems
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-6 text-center shadow-sm">
            <h3 className="text-4xl font-black text-[#ff2a2a]">
              3+
            </h3>
            <p className="text-gray-600 mt-2">
              Major Projects
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-6 text-center shadow-sm">
            <h3 className="text-4xl font-black text-[#ff2a2a]">
              1
            </h3>
            <p className="text-gray-600 mt-2">
              Research Internship
            </p>
          </div>

        </div>

        {/* Timeline Grid */}
        <div className="grid md:grid-cols-2 gap-8">
                      {experiences.map((item, index) => (
            <TimelineCard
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
          transition={{ delay: 0.4 }}
          className="text-center mt-20"
        >
          <h3 className="text-3xl md:text-4xl font-black text-gray-900">
            Building the Future with
            <span className="text-[#ff2a2a]"> AI & Innovation</span>
          </h3>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Constantly learning, experimenting, and creating solutions that
            combine Artificial Intelligence, Research, and Engineering
            excellence.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Experience;

        