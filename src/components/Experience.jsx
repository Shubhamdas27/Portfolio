import React from "react";
import { motion } from "framer-motion";

const Experience = ({ setCursorVariant }) => {
  return (
    <motion.section
      id="experience"
      className="py-12 md:py-20 bg-gradient-to-br from-black via-neutral-900/40 to-black w-full overflow-x-hidden relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-40 left-16 w-72 h-72 bg-gradient-to-br from-green-500/15 to-blue-500/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-16 w-64 h-64 bg-gradient-to-bl from-purple-500/15 to-pink-500/15 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-green-100 to-white"
          onMouseEnter={() => setCursorVariant("text")}
          onMouseLeave={() => setCursorVariant("default")}
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          WORK EXPERIENCE
        </motion.h2>
        <div className="space-y-6 md:space-y-8 max-w-4xl mx-auto">
          <motion.div
            className="bg-neutral-900/50 backdrop-blur-sm p-4 md:p-6 rounded-lg border border-neutral-800 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            onMouseEnter={() => setCursorVariant("text")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            <h3 className="text-xl md:text-2xl font-bold mb-2">
              Web Developer Intern - Eways Services Pvt. Ltd.
            </h3>
            <p className="text-sm md:text-base text-neutral-400 mb-4">
              May 2024 – Jul 2024 | Indore, India
            </p>
            <ul className="list-disc list-inside text-neutral-300 space-y-2 text-sm md:text-base">
              <li>
                Redesigned the company's official website from scratch,
                transforming it from ewaysservices.com to a modern, responsive
                interface: eways-revamp.vercel.app
              </li>
              <li>
                Independently handled UI/UX design, frontend, and backend
                integration, ensuring performance and scalability
              </li>
              <li>
                Developed a separate internal product tailored for NGO
                management, integrating automation and dashboard features to
                streamline operations
              </li>
              <li>
                Delivered 2 complete products within 2 months, significantly
                enhancing the company's digital presence and productivity
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="bg-neutral-900/50 backdrop-blur-sm p-4 md:p-6 rounded-lg border border-neutral-800 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            onMouseEnter={() => setCursorVariant("text")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            <h3 className="text-xl md:text-2xl font-bold mb-2">
              Visual and Design Lead - GDG on Campus, MITS
            </h3>
            <p className="text-sm md:text-base text-neutral-400 mb-4">
              Sept 2023 – Present | Gwalior, India
            </p>
            <ul className="list-disc list-inside text-neutral-300 space-y-2 text-sm md:text-base">
              <li>
                Led the design team to create visually engaging materials,
                enhancing event outreach and engagement
              </li>
              <li>
                Implemented brand consistency strategies, improving
                communication effectiveness across events and promotions
              </li>
              <li>
                Designed posters, social media creatives, and UI components,
                ensuring a cohesive visual identity
              </li>
              <li>
                Collaborated with developers and organizers, streamlining
                promotional workflows for tech events and workshops
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;
