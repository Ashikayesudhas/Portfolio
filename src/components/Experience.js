import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';

const Experience = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  const experience = {
    company: "NUBIZNEZ PVT LTD",
    position: "Software Engineer",
    location: "India",
    duration: "May 2023 - Present",
    responsibilities: [
      "Design and develop secure and scalable backend systems using .NET Core and MySQL, focusing on performance and maintainability",
      "Enhance frontend applications with React.js and Angular, improving user experience and interface responsiveness",
      "Build efficient database models and queries using Entity Framework Core and LINQ for efficient database access",
      "Implement RESTful APIs, integrate with high reliability, and optimize user interactions with React Hooks and form validations",
      "Closely with Agile and React teams, developed user-friendly interfaces and implemented responsive design for cross-browser compatibility",
      "Contribute to mobile app development using Ionic and React, actively involved in testing, code reviews, and Agile practices to ensure high-quality software delivery",
      "Optimized backend services, helping reduce load time and improve scalability across projects"
    ]
  };

  return (
    <section id="experience" className="section-padding bg-gradient-to-br from-secondary-50 to-primary-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto mb-8"></div>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              My professional journey in software development, building scalable applications and working with modern technologies.
            </p>
          </motion.div>

          {/* Experience Card */}
          <motion.div 
            variants={itemVariants}
            className="max-w-4xl mx-auto"
          >
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-purple-500"></div>
              
              {/* Experience Item */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 ml-16"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-20 top-8 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow-lg"></div>
                
                {/* Company Icon */}
                <div className="absolute -left-24 top-4 w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <FiBriefcase size={16} className="text-white" />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-secondary-900 mb-2">
                        {experience.position}
                      </h3>
                      <h4 className="text-xl font-semibold text-primary-600 mb-2">
                        {experience.company}
                      </h4>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 text-secondary-600">
                      <div className="flex items-center gap-2">
                        <FiCalendar size={16} />
                        <span className="text-sm font-medium">{experience.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiMapPin size={16} />
                        <span className="text-sm font-medium">{experience.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="space-y-3">
                    <h5 className="text-lg font-semibold text-secondary-800">
                      Key Responsibilities & Achievements:
                    </h5>
                    <ul className="space-y-3">
                      {experience.responsibilities.map((responsibility, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="flex items-start gap-3 text-secondary-600"
                        >
                          <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="leading-relaxed">{responsibility}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Used */}
                  <div className="pt-4">
                    <h5 className="text-lg font-semibold text-secondary-800 mb-3">
                      Technologies Used:
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {['.NET Core', 'React.js', 'Angular', 'MySQL', 'Entity Framework', 'RESTful APIs', 'Ionic', 'JavaScript', 'HTML5', 'CSS3'].map((tech, index) => (
                        <motion.span
                          key={index}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 bg-gradient-to-r from-primary-100 to-purple-100 text-primary-700 rounded-full text-sm font-medium border border-primary-200"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            {[
              { number: "2+", label: "Years Experience" },
              { number: "10+", label: "Projects Completed" },
              { number: "100%", label: "Client Satisfaction" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-secondary-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
