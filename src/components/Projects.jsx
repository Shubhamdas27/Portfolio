import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const Project = ({ title, date, description, link, setCursorVariant }) => {
  return (
    <motion.div
      className="bg-gradient-to-br from-neutral-900/60 via-neutral-800/50 to-neutral-900/60 backdrop-blur-sm p-4 md:p-6 rounded-lg border border-neutral-700/50 hover:border-neutral-600/70 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] h-full flex flex-col transition-all duration-300"
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      onMouseEnter={() => setCursorVariant("text")}
      onMouseLeave={() => setCursorVariant("default")}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10">
        <h3 className="text-xl md:text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
          {title}
        </h3>
        <p className="text-sm md:text-base text-neutral-400 mb-4">{date}</p>
        <ul className="list-disc list-inside text-neutral-300 space-y-2 text-sm md:text-base flex-grow mb-4">
          {description.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <motion.a
          href={link}
          className="inline-flex items-center gap-2 px-4 md:px-6 py-2 bg-gradient-to-r from-white to-blue-50 text-black rounded-lg transform hover:scale-105 transition-all text-sm md:text-base self-start mt-auto font-medium hover:shadow-lg"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project
          <ExternalLink className="w-4 h-4" />
        </motion.a>
      </div>
    </motion.div>
  );
};

const Projects = ({ setCursorVariant }) => {
  const projects = [
    {
      title: "Fizz – Feel It, Drink It",
      date: "Feb 2025",
      description: [
        "Frontend animated project built with Next.js",
        "Smooth, engaging animations powered by GSAP",
        "Designed to deliver a fun, modern, and interactive user experience",
      ],
      link: "https://fizz-feel-it-drink-it.vercel.app/",
    },
    {
      title: "Eways Services Private Limited – Company Website",
      date: "Mar 2025",
      description: [
        "Modern company website developed with React",
        "Smooth, interactive animations implemented using Framer Motion",
        "Integrated Google Forms for inquiries and lead collection",
      ],
      link: "https://eways-new.vercel.app/",
    },
    {
      title: "Auralis AI – Automation Built Around Your Business DNA",
      date: "Mar 2025",
      description: [
        "Developed a modern automation-focused website with React, tailored to reflect the company's unique business identity",
        "Crafted a beautiful, user-friendly UI to deliver a seamless and engaging experience",
        "Implemented smooth, interactive animations using Framer Motion, adding a premium feel to the interface",
        "Integrated Cal for effortless demo call scheduling, streamlining client interactions",
      ],
      link: "https://auralis-one.vercel.app/",
    },
    {
      title: "SevaDaan – NGO & Donation Platform",
      date: "May 2025",
      description: [
        "Full-stack web application built with React.js, Node.js, and MongoDB",
        "Features include NGO dashboards, grant applications, impact analytics, referral tools, and AI chatbot support",
        "Designed to simplify NGO management, donor engagement, and community impact tracking",
        "Focused on creating a platform that is scalable, user-friendly, and socially impactful",
      ],
      link: "https://sevadaan-ngo-platform.vercel.app/",
    },
    {
      title: "Autofill.AI – Intelligent Form Automation",
      date: "Feb 2025",
      description: [
        "A full-stack web application that leverages AI and browser automation to streamline repetitive form-filling tasks",
        "Analyzes form structures and generates context-aware intelligent responses for accurate submissions",
        "Automates end-to-end form filling, reducing manual effort and errors in data entry workflows",
        "Designed to enhance productivity and improve overall user experience in repetitive tasks",
      ],
      link: "https://frontend-mu-plum-65.vercel.app/",
    },
    {
      title: "Mavryk – Agency Website",
      date: "Jan 2025",
      description: [
        "Developed a modern, responsive agency website using React, designed to showcase services with clarity and style",
        "Implemented smooth, interactive animations with Framer Motion, enhancing user engagement and creating a premium browsing experience",
        "Integrated Cal for seamless demo call scheduling, making client interactions effortless",
        "Focused on delivering a clean UI and intuitive user flow, ensuring the site feels both professional and user-friendly",
      ],
      link: "https://mavryk-three.vercel.app/",
    },
    {
      title: "Enigma College Fest Website",
      date: "January 2025",
      description: [
        "Developed the official fest website, streamlining registrations for 1000+ participants",
        "Designed interactive UI/UX in Figma and implemented using React + Tailwind CSS",
        "Optimized user flow, cutting registration time by 50%, and ensured cross-device accessibility",
        "Delivered a robust backend with MongoDB, achieving zero downtime during peak traffic",
      ],
      link: "https://enigmamits.tech/",
    },
    {
      title: "EduVerse – Learning Management System (LMS)",
      date: "February 2025 – April 2025",
      description: [
        "Built a scalable LMS with modules for course management, student progress tracking, and interactive quizzes",
        "Implemented role-based dashboards (admin, teacher, student), reducing admin overhead by 35%",
        "Enhanced engagement via gamification, improving course completion rate by 20%",
        "Optimized performance to support 5K+ concurrent learners",
      ],
      link: "https://github.com/Shubhamdas27/LMS",
    },
    {
      title: "HackByte30 – Student Resource Hub",
      date: "Mar 2025",
      description: [
        "Frontend project built with React and powered by Firebase",
        "Provides tech news aggregation, PDF conversion tools, and curated learning resources",
        "Designed to help students access knowledge easily and stay updated",
      ],
      link: "https://hackbyte30.vercel.app/",
    },
  ];

  return (
    <motion.section
      id="projects"
      className="py-12 md:py-20 bg-gradient-to-b from-neutral-900/30 via-neutral-800/20 to-neutral-900/50 backdrop-blur-lg relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Floating background elements */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div className="absolute top-32 left-20 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-32 right-20 w-80 h-80 bg-gradient-to-l from-cyan-500/20 to-green-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white"
          onMouseEnter={() => setCursorVariant("text")}
          onMouseLeave={() => setCursorVariant("default")}
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          PROJECTS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Project
                title={project.title}
                date={project.date}
                description={project.description}
                link={project.link}
                setCursorVariant={setCursorVariant}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;
