import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiDatabase, FiServer, FiSmartphone } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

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

  const highlights = [
    {
      icon: <FiCode size={24} />,
      title: "Frontend Development",
      description: "React.js, Angular, HTML5, CSS3, JavaScript, Tailwind CSS"
    },
    {
      icon: <FiServer size={24} />,
      title: "Backend Development", 
      description: ".NET Core, Entity Framework, RESTful APIs, Microservices"
    },
    {
      icon: <FiDatabase size={24} />,
      title: "Database Management",
      description: "MySQL, SQL Server, Database Design, Query Optimization"
    },
    {
      icon: <FiSmartphone size={24} />,
      title: "Mobile & IoT",
      description: "Responsive Design, Progressive Web Apps, IoT Integration"
    }
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto mb-8"></div>
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Profile Image */}
            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start">
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-80 h-80 rounded-2xl bg-gradient-to-br from-primary-100 to-purple-100 p-1"
                >
                  <div className="w-full h-full rounded-2xl bg-white p-4 flex items-center justify-center">
                    <span className="text-8xl">👩‍💻</span>
                  </div>
                </motion.div>
                
                {/* Decorative Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-8 h-8 bg-primary-500 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full"
                />
              </div>
            </motion.div>

            {/* About Text */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-secondary-900">
                Full Stack Developer with 2+ Years Experience
              </h3>
              
              <p className="text-secondary-600 leading-relaxed">
                I'm a passionate Full Stack Developer with expertise in building secure, scalable backend systems 
                and intuitive frontend applications. With 2+ years of experience in the industry, I specialize in 
                .NET Core, React.js, and MySQL technologies.
              </p>
              
              <p className="text-secondary-600 leading-relaxed">
                I have a strong foundation in both frontend and backend development, with experience in designing 
                and developing responsive, user-friendly applications. I'm skilled in Agile practices and clean 
                coding principles, always committed to delivering high-quality solutions.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                  <span className="text-secondary-700 font-medium">2+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-secondary-700 font-medium">Full Stack Development</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-secondary-700 font-medium">Agile Methodology</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Highlights Grid */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-secondary-900 text-center mb-8">
              What I Do
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gradient-to-br from-primary-50 to-purple-50 p-6 rounded-xl border border-primary-100 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary-100 rounded-lg text-primary-600">
                      {highlight.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-secondary-900 mb-2">
                        {highlight.title}
                      </h4>
                      <p className="text-secondary-600 text-sm">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
