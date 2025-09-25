import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";

const EducationCard = ({
  degree,
  institution,
  duration,
  location,
  gpa,
  details,
  icon,
  index,
  setCursorVariant,
}) => {
  return (
    <motion.div
      className="bg-neutral-900/50 backdrop-blur-sm p-6 rounded-lg border border-neutral-800 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
      initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
      onMouseEnter={() => setCursorVariant("text")}
      onMouseLeave={() => setCursorVariant("default")}
    >
      <div className="flex items-center mb-4">
        {icon}
        <div className="ml-4">
          <h3 className="text-xl md:text-2xl font-bold">{degree}</h3>
          <p className="text-neutral-400">{institution}</p>
        </div>
      </div>

      <div className="flex items-center text-neutral-300 mb-2">
        <Calendar className="w-4 h-4 mr-2" />
        <span className="text-sm">
          {duration} | {location}
        </span>
      </div>

      <div className="flex items-center text-green-400 mb-4">
        <Award className="w-4 h-4 mr-2" />
        <span className="font-semibold">GPA: {gpa}</span>
      </div>

      {details && (
        <ul className="list-disc list-inside text-neutral-300 space-y-1 text-sm">
          {details.map((detail, idx) => (
            <li key={idx}>{detail}</li>
          ))}
        </ul>
      )}
    </motion.div>
  );
};

const Education = ({ setCursorVariant }) => {
  const educationData = [
    {
      degree: "B.Tech in Electronics & Communication Engineering",
      institution: "Madhav Institute Of Technology And Science",
      duration: "September 2022 - June 2026",
      location: "Gwalior, India",
      gpa: "7.49/10.00",
      icon: <GraduationCap className="w-8 h-8 text-blue-400" />,
      details: [
        "Specialized in Electronics and Communication Engineering",
        "Focus on Digital Signal Processing and Communication Systems",
        "Active participation in technical projects and competitions",
      ],
    },
    {
      degree: "Senior Secondary Education (XII)",
      institution: "Kendriya Vidyalaya No. 1",
      duration: "June 2021",
      location: "Gwalior, India",
      gpa: "9.1/10.0",
      icon: <GraduationCap className="w-8 h-8 text-green-400" />,
      details: [
        "Science Stream with Mathematics, Physics, Chemistry",
        "Excellent academic performance with distinction",
        "Active in extracurricular activities and competitions",
      ],
    },
    {
      degree: "Secondary Education (X)",
      institution: "Kendriya Vidyalaya No. 2",
      duration: "June 2019",
      location: "Gwalior, India",
      gpa: "9.5/10.0",
      icon: <GraduationCap className="w-8 h-8 text-purple-400" />,
      details: [
        "Strong foundation in Mathematics and Science",
        "Outstanding academic achievement",
        "Leadership roles in school activities",
      ],
    },
  ];
  return (
    <motion.section
      id="education"
      className="py-12 md:py-20 bg-neutral-900/50 backdrop-blur-lg"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4">
        <h2
          className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center"
          onMouseEnter={() => setCursorVariant("text")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          EDUCATION
        </h2>
        <div className="space-y-6 md:space-y-8 max-w-4xl mx-auto">
          {educationData.map((edu, index) => (
            <EducationCard
              key={edu.degree}
              degree={edu.degree}
              institution={edu.institution}
              duration={edu.duration}
              location={edu.location}
              gpa={edu.gpa}
              details={edu.details}
              icon={edu.icon}
              index={index}
              setCursorVariant={setCursorVariant}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Education;
