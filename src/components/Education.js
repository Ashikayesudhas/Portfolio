import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBookOpen, FiCalendar, FiMapPin, FiAward } from 'react-icons/fi';

const Education = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "ANNA UNIVERSITY",
      location: "India",
      duration: "2021 - 2023",
      type: "Master's Degree",
      icon: <FiAward size={20} />,
      gradient: "from-purple-500 to-purple-600",
      description: "Advanced studies in computer applications, software development, and system design."
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "MANGALAMAM SUDARKARAI UNIVERSITY",
      location: "India", 
      duration: "2018 - 2021",
      type: "Bachelor's Degree",
      icon: <FiBookOpen size={20} />,
      gradient: "from-blue-500 to-blue-600",
      description: "Comprehensive foundation in computer science, programming, and software development principles."
    }
  ];

  return (
    <section id="education" className="section-padding bg-white">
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
              Educational <span className="gradient-text">Background</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto mb-8"></div>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              My academic journey in computer science and applications, building a strong foundation in software development and technology.
            </p>
          </motion.div>

          {/* Education Timeline */}
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-purple-500"></div>
              
              {/* Education Items */}
              <div className="space-y-12">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    className="relative"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-6 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                    
                    {/* Education Icon */}
                    <div className={`absolute left-2 w-8 h-8 bg-gradient-to-br ${edu.gradient} rounded-lg flex items-center justify-center text-white shadow-lg`}>
                      {edu.icon}
                    </div>

                    {/* Content Card */}
                    <div className="ml-20 bg-gradient-to-br from-primary-50 to-purple-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-primary-100">
                      {/* Header */}
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 text-primary-600 text-sm font-medium mb-2">
                            <span className="px-2 py-1 bg-primary-100 rounded-full">
                              {edu.type}
                            </span>
                          </div>
                          <h3 className="text-xl lg:text-2xl font-bold text-secondary-900 mb-2">
                            {edu.degree}
                          </h3>
                          <h4 className="text-lg font-semibold text-primary-600 mb-2">
                            {edu.institution}
                          </h4>
                          <p className="text-secondary-600 leading-relaxed">
                            {edu.description}
                          </p>
                        </div>
                        
                        <div className="flex flex-col gap-2 text-secondary-600 lg:text-right">
                          <div className="flex items-center gap-2 lg:justify-end">
                            <FiCalendar size={16} />
                            <span className="text-sm font-medium">{edu.duration}</span>
                          </div>
                          <div className="flex items-center gap-2 lg:justify-end">
                            <FiMapPin size={16} />
                            <span className="text-sm font-medium">{edu.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Key Subjects/Areas */}
                      <div className="pt-4 border-t border-primary-200">
                        <h5 className="text-sm font-semibold text-secondary-800 mb-3">
                          Key Areas of Study:
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {index === 0 ? [
                            'Advanced Software Development',
                            'System Design',
                            'Database Management',
                            'Web Technologies',
                            'Software Engineering',
                            'Data Structures & Algorithms'
                          ] : [
                            'Programming Fundamentals',
                            'Computer Science Principles',
                            'Software Development',
                            'Database Systems',
                            'Web Development',
                            'System Analysis'
                          ].map((subject, idx) => (
                            <motion.span
                              key={idx}
                              whileHover={{ scale: 1.05 }}
                              className="px-3 py-1 bg-white text-primary-700 rounded-full text-xs font-medium border border-primary-200 shadow-sm"
                            >
                              {subject}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Academic Info */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: "🎓",
                title: "Academic Excellence",
                description: "Consistent performance throughout academic career"
              },
              {
                icon: "💡",
                title: "Research & Projects",
                description: "Hands-on experience with real-world applications"
              },
              {
                icon: "🏆",
                title: "Continuous Learning",
                description: "Always exploring new technologies and methodologies"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-gradient-to-br from-primary-50 to-purple-50 rounded-xl p-6 border border-primary-100"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h4 className="text-lg font-bold text-secondary-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-secondary-600 text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
