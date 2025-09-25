import React from "react";
import { motion } from "framer-motion";

const About = ({ setCursorVariant }) => {
  return (
    <motion.section
      id="about"
      className="py-12 md:py-20 bg-gradient-to-br from-black via-neutral-900/50 to-black relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-white"
          onMouseEnter={() => setCursorVariant("text")}
          onMouseLeave={() => setCursorVariant("default")}
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          ABOUT ME
        </motion.h2>
        <div className="max-w-3xl mx-auto">
          <motion.p
            className="text-neutral-300 text-lg leading-relaxed mb-6"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            onMouseEnter={() => setCursorVariant("text")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            Hi, I'm Shubham Das, a passionate Electronics and Communication
            Engineering student with a strong focus on full-stack web
            development. I love building scalable, user-focused digital products
            that solve real-world problems. For me, projects aren't just about
            coding—they're about crafting purposeful solutions that make a
            difference.
          </motion.p>
          <motion.p
            className="text-neutral-300 text-lg leading-relaxed mb-6"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            onMouseEnter={() => setCursorVariant("text")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            With a solid grasp of system design, clean code practices, and UI/UX
            principles, I approach challenges with creativity, strategy, and
            attention to detail. I believe in real hustle—not just talking about
            it, but putting in the work—which keeps me consistent,
            collaborative, and motivated.
          </motion.p>
          <motion.p
            className="text-neutral-300 text-lg leading-relaxed mb-6"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            onMouseEnter={() => setCursorVariant("text")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            But I'm not just a tech nerd. I bring a mix of fun energy and solid
            technical skills to every space I'm in. I love sharing ideas,
            learning from like-minded people, and pushing boundaries through
            problem-solving. Beyond tech, I'm a huge football fan, enjoy reading
            insightful books, and love tackling complex problems that sharpen my
            thinking.
          </motion.p>
          <motion.p
            className="text-neutral-300 text-lg leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            onMouseEnter={() => setCursorVariant("text")}
            onMouseLeave={() => setCursorVariant("default")}
          >
            If you're looking for someone who combines technical expertise with
            creative problem-solving and genuine passion, let's connect! 🚀
          </motion.p>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
