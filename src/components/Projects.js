import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub, FiCode, FiDatabase, FiSmartphone } from 'react-icons/fi';

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [activeFilter, setActiveFilter] = useState('all');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const projects = [
    {
      id: 1,
      title: "THEBUSSTAND.COM (TBS) - BUS BOOKING SYSTEM",
      category: "fullstack",
      description: "A comprehensive bus booking platform with performance optimization and responsive design.",
      longDescription: "Developed and maintained a bus booking platform using React.js, Tailwind CSS, and .NET, focusing on performance and responsiveness. Optimized state using Redux and user interactions with React Hooks and form validations. Developed and integrated backend services built on .NET to enable secure and efficient data exchange via RESTful APIs.",
      technologies: ["React.js", "Tailwind CSS", ".NET Core", "Redux", "RESTful APIs", "MySQL"],
      features: [
        "Responsive design with cross-browser compatibility",
        "State management using Redux",
        "Secure RESTful API integration",
        "Real-time analytics and data visualization",
        "Performance optimization"
      ],
      icon: <FiCode size={24} />,
      gradient: "from-blue-500 to-purple-600",
      company: "NUBIZNEZ PVT LTD",
      duration: "NOV 2024 - PRESENT"
    },
    {
      id: 2,
      title: "CRM APPLICATION",
      category: "fullstack",
      description: "A responsive dashboard-oriented CRM application with advanced data management capabilities.",
      longDescription: "Designed and developed a responsive, dashboard-oriented CRM using React.js, Tailwind CSS, and .NET Core. Implemented advanced search, filtering, and dynamic table rendering using React Hooks, reusable components, and Ant Design tables. Enhanced data quality, modularity, and high performance by following best practices in React.js and JavaScript development.",
      technologies: ["React.js", "Tailwind CSS", ".NET Core", "Ant Design", "MySQL", "JavaScript"],
      features: [
        "Dashboard-oriented interface",
        "Advanced search and filtering",
        "Dynamic table rendering",
        "Reusable component architecture",
        "High-performance data management"
      ],
      icon: <FiDatabase size={24} />,
      gradient: "from-green-500 to-teal-600",
      company: "NUBIZNEZ PVT LTD",
      duration: "AUG 2024 - NOV 2024"
    },
    {
      id: 3,
      title: "TEALIOT SOLUTIONS (TEALIOT) - IOT-BASED IRRIGATION MANAGEMENT",
      category: "iot",
      description: "Smart irrigation management system with IoT integration and mobile app development.",
      longDescription: "Designed and developed mobile UI prototypes using Angular and Ionic 4.0 for smart irrigation control. Integrated real-time communication using MQTT and SignalR for live IoT device updates. Integrated backend services using .NET Core and Entity Framework Core, managing database operations with MySQL.",
      technologies: ["Angular", "Ionic", ".NET Core", "Entity Framework", "MySQL", "MQTT", "SignalR"],
      features: [
        "Mobile UI prototypes",
        "Real-time IoT device communication",
        "MQTT and SignalR integration",
        "Smart irrigation control",
        "Database operations with MySQL"
      ],
      icon: <FiSmartphone size={24} />,
      gradient: "from-orange-500 to-red-600",
      company: "NUBIZNEZ PVT LTD",
      duration: "MAY 2023 - MAR 2024"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'iot', label: 'IoT & Mobile' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="section-padding bg-white">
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
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto mb-8"></div>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              Here are some of the key projects I've worked on, showcasing my expertise in full-stack development, IoT integration, and modern web technologies.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
                }`}
              >
                {filter.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            variants={containerVariants}
            className="space-y-12"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center`}
              >
                {/* Project Image/Icon */}
                <div className="flex-1 max-w-lg">
                  <motion.div
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    className={`relative bg-gradient-to-br ${project.gradient} p-8 rounded-2xl shadow-xl`}
                  >
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-8 text-center">
                      <div className="text-white mb-4 flex justify-center">
                        {project.icon}
                      </div>
                      <h3 className="text-white font-bold text-lg mb-2">
                        {project.title.split(' - ')[0]}
                      </h3>
                      <p className="text-white/80 text-sm">
                        {project.company}
                      </p>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-white/30 rounded-full"></div>
                    <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-white/20 rounded-full"></div>
                  </motion.div>
                </div>

                {/* Project Details */}
                <div className="flex-1 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-primary-600 text-sm font-medium mb-2">
                      <span>{project.company}</span>
                      <span>•</span>
                      <span>{project.duration}</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-secondary-900 mb-4">
                      {project.title}
                    </h3>
                    <p className="text-secondary-600 leading-relaxed mb-4">
                      {project.longDescription}
                    </p>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="font-semibold text-secondary-800 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-secondary-600">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-semibold text-secondary-800 mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <motion.span
                          key={idx}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 bg-gradient-to-r from-primary-100 to-purple-100 text-primary-700 rounded-full text-sm font-medium border border-primary-200"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                    >
                      <FiExternalLink size={18} />
                      View Project
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 border-2 border-secondary-300 text-secondary-700 hover:border-primary-600 hover:text-primary-600 px-6 py-3 rounded-lg font-medium transition-all duration-200"
                    >
                      <FiGithub size={18} />
                      Source Code
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
