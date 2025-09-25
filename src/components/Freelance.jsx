import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Globe,
  Code,
  Server,
  Smartphone,
  Database,
  Zap,
} from "lucide-react";

const FreelanceService = ({
  title,
  description,
  price,
  features,
  icon,
  index,
  setCursorVariant,
}) => {
  return (
    <motion.div
      className="bg-gradient-to-br from-neutral-900/60 via-neutral-800/50 to-neutral-900/60 backdrop-blur-sm p-6 rounded-lg border border-neutral-700/50 hover:border-neutral-600/70 hover:shadow-[0_0_40px_rgba(147,51,234,0.15)] h-full transition-all duration-300 relative overflow-hidden"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
      onMouseEnter={() => setCursorVariant("text")}
      onMouseLeave={() => setCursorVariant("default")}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300"></div>

      <div className="relative z-10">
        <div className="flex items-center mb-4">
          {icon}
          <h3 className="text-xl font-bold ml-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-100">
            {title}
          </h3>
        </div>

        <p className="text-neutral-400 mb-4 text-sm">{description}</p>

        <div className="mb-6">
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
            {price}
          </span>
          <span className="text-neutral-400 text-sm ml-2">starting from</span>
        </div>

        <div className="space-y-2 mb-6 flex-grow">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center text-sm text-neutral-300"
            >
              <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <motion.button
          className="w-full bg-gradient-to-r from-white to-purple-50 text-black py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-300"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.button>
      </div>
    </motion.div>
  );
};

const Freelance = ({ setCursorVariant }) => {
  const freelanceServices = [
    {
      title: "Full Stack Web Development",
      description:
        "Complete end-to-end web application development with modern technologies",
      price: "$1,500",
      icon: <Globe className="w-6 h-6 text-blue-400" />,
      features: [
        "Frontend & Backend Development",
        "Database Design & Integration",
        "Responsive Design",
        "API Development",
        "Deployment & Hosting",
        "3 Months Support",
      ],
    },
    {
      title: "Frontend Development",
      description:
        "Modern, responsive, and interactive user interfaces with cutting-edge frameworks",
      price: "$800",
      icon: <Code className="w-6 h-6 text-green-400" />,
      features: [
        "React.js/Next.js Development",
        "Responsive Design",
        "Animation & Interactions",
        "Performance Optimization",
        "Cross-browser Compatibility",
        "Mobile-first Approach",
      ],
    },
    {
      title: "Backend Development",
      description:
        "Robust server-side solutions, APIs, and database management systems",
      price: "$1,200",
      icon: <Server className="w-6 h-6 text-purple-400" />,
      features: [
        "Node.js/Express.js APIs",
        "Database Design",
        "Authentication & Security",
        "Third-party Integrations",
        "Performance Optimization",
        "Documentation",
      ],
    },
    {
      title: "E-commerce Solutions",
      description:
        "Complete online store setup with payment integration and admin dashboard",
      price: "$2,000",
      icon: <Smartphone className="w-6 h-6 text-orange-400" />,
      features: [
        "Product Catalog Management",
        "Payment Gateway Integration",
        "Admin Dashboard",
        "Order Management",
        "Inventory Tracking",
        "SEO Optimization",
      ],
    },
    {
      title: "Database Design & Management",
      description:
        "Efficient database architecture and optimization for your applications",
      price: "$600",
      icon: <Database className="w-6 h-6 text-cyan-400" />,
      features: [
        "Database Schema Design",
        "Query Optimization",
        "Data Migration",
        "Backup & Recovery",
        "Performance Tuning",
        "Security Implementation",
      ],
    },
    {
      title: "Automation & AI Integration",
      description:
        "Workflow automation and AI chatbot integration for enhanced productivity",
      price: "$1,000",
      icon: <Zap className="w-6 h-6 text-yellow-400" />,
      features: [
        "n8n Workflow Automation",
        "AI Chatbot Development",
        "API Integrations",
        "Process Optimization",
        "Custom Automations",
        "Training & Support",
      ],
    },
  ];

  return (
    <motion.section
      id="freelance"
      className="py-12 md:py-20 bg-gradient-to-br from-black via-neutral-900/40 to-black relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-32 left-16 w-80 h-80 bg-gradient-to-br from-purple-500/15 to-blue-500/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-16 w-72 h-72 bg-gradient-to-bl from-green-500/15 to-cyan-500/15 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-100 to-white"
          onMouseEnter={() => setCursorVariant("text")}
          onMouseLeave={() => setCursorVariant("default")}
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          FREELANCE SERVICES
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {freelanceServices.map((service, index) => (
            <FreelanceService
              key={service.title}
              title={service.title}
              description={service.description}
              price={service.price}
              features={service.features}
              icon={service.icon}
              index={index}
              setCursorVariant={setCursorVariant}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Freelance;
