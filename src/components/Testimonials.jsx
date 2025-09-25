import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TestimonialCard = ({ name, company, testimonial, rating, project }) => {
  return (
    <motion.div
      className="bg-neutral-900/50 backdrop-blur-sm p-6 rounded-lg border border-neutral-800 min-w-[300px] mx-4 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center mb-4">
        <Quote className="w-8 h-8 text-neutral-400 mr-3" />
        <div className="flex">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
          ))}
        </div>
      </div>

      <p className="text-neutral-300 text-sm mb-4 leading-relaxed">
        "{testimonial}"
      </p>

      <div className="border-t border-neutral-700 pt-4">
        <h4 className="text-white font-semibold">{name}</h4>
        <p className="text-neutral-400 text-sm">{company}</p>
        <p className="text-neutral-500 text-xs mt-1">Project: {project}</p>
      </div>
    </motion.div>
  );
};

const Testimonials = ({ setCursorVariant }) => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Ignite Clothing",
      project: "E-commerce Website",
      rating: 5,
      testimonial:
        "Shubham delivered an exceptional e-commerce website for our clothing brand. The design was modern, the functionality was seamless, and the customer experience was exactly what we envisioned. Outstanding work!",
    },
    {
      name: "Michael Chen",
      company: "GigFlow Company",
      project: "Corporate Website",
      rating: 5,
      testimonial:
        "Professional, reliable, and incredibly skilled. Shubham transformed our vision into a stunning website that perfectly represents our brand. The attention to detail and timely delivery exceeded our expectations.",
    },
    {
      name: "Priya Sharma",
      company: "Eways Services",
      project: "Website Redesign",
      rating: 5,
      testimonial:
        "Working with Shubham was a game-changer for our company. He completely redesigned our website, making it modern, responsive, and user-friendly. His technical expertise and creative approach are truly impressive.",
    },
    // Duplicate for continuous scrolling
    {
      name: "Sarah Johnson",
      company: "Ignite Clothing",
      project: "E-commerce Website",
      rating: 5,
      testimonial:
        "Shubham delivered an exceptional e-commerce website for our clothing brand. The design was modern, the functionality was seamless, and the customer experience was exactly what we envisioned. Outstanding work!",
    },
    {
      name: "Michael Chen",
      company: "GigFlow Company",
      project: "Corporate Website",
      rating: 5,
      testimonial:
        "Professional, reliable, and incredibly skilled. Shubham transformed our vision into a stunning website that perfectly represents our brand. The attention to detail and timely delivery exceeded our expectations.",
    },
    {
      name: "Priya Sharma",
      company: "Eways Services",
      project: "Website Redesign",
      rating: 5,
      testimonial:
        "Working with Shubham was a game-changer for our company. He completely redesigned our website, making it modern, responsive, and user-friendly. His technical expertise and creative approach are truly impressive.",
    },
  ];

  return (
    <motion.section
      id="testimonials"
      className="py-12 md:py-20 bg-black overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4 mb-12">
        <h2
          className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center"
          onMouseEnter={() => setCursorVariant("text")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          CLIENT TESTIMONIALS
        </h2>
      </div>

      <div className="relative">
        <motion.div
          className="flex"
          animate={{
            x: [0, (-100 * testimonials.length) / 2],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={`${testimonial.name}-${index}`}
              name={testimonial.name}
              company={testimonial.company}
              project={testimonial.project}
              testimonial={testimonial.testimonial}
              rating={testimonial.rating}
            />
          ))}
        </motion.div>
      </div>

      {/* Gradient overlays for smooth edges */}
      <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" />
    </motion.section>
  );
};

export default Testimonials;
