import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: "🎨",
      skills: [
        { name: "React.js", level: 90, color: "from-blue-500 to-blue-600" },
        { name: "Angular", level: 85, color: "from-red-500 to-red-600" },
        { name: "JavaScript", level: 88, color: "from-yellow-500 to-yellow-600" },
        { name: "TypeScript", level: 80, color: "from-blue-600 to-blue-700" },
        { name: "HTML5", level: 95, color: "from-orange-500 to-orange-600" },
        { name: "CSS3", level: 90, color: "from-blue-400 to-blue-500" },
        { name: "Tailwind CSS", level: 85, color: "from-teal-500 to-teal-600" },
        { name: "Bootstrap", level: 80, color: "from-purple-500 to-purple-600" }
      ]
    },
    {
      title: "Backend Development",
      icon: "⚙️",
      skills: [
        { name: ".NET Core", level: 90, color: "from-purple-600 to-purple-700" },
        { name: "Entity Framework", level: 85, color: "from-green-500 to-green-600" },
        { name: "RESTful APIs", level: 88, color: "from-indigo-500 to-indigo-600" },
        { name: "Microservices", level: 75, color: "from-pink-500 to-pink-600" },
        { name: "LINQ", level: 85, color: "from-blue-500 to-blue-600" }
      ]
    },
    {
      title: "Database & Tools",
      icon: "🗄️",
      skills: [
        { name: "MySQL", level: 88, color: "from-blue-600 to-blue-700" },
        { name: "SQL Server", level: 80, color: "from-red-600 to-red-700" },
        { name: "Git", level: 85, color: "from-orange-500 to-orange-600" },
        { name: "Postman", level: 80, color: "from-orange-400 to-orange-500" },
        { name: "Swagger", level: 75, color: "from-green-500 to-green-600" }
      ]
    },
    {
      title: "Mobile & IoT",
      icon: "📱",
      skills: [
        { name: "Ionic", level: 80, color: "from-blue-500 to-blue-600" },
        { name: "React Native", level: 70, color: "from-blue-400 to-blue-500" },
        { name: "MQTT", level: 75, color: "from-green-500 to-green-600" },
        { name: "SignalR", level: 80, color: "from-purple-500 to-purple-600" }
      ]
    }
  ];

  const certifications = [
    "Microsoft Power BI",
    "Vaagenesis - Udemy"
  ];

  return (
    <section id="skills" className="section-padding bg-gradient-to-br from-secondary-50 to-primary-50">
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
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto mb-8"></div>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise across frontend, backend, database management, and emerging technologies.
            </p>
          </motion.div>

          {/* Skills Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{category.icon}</span>
                  <h3 className="text-xl font-bold text-secondary-900">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-secondary-700 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-secondary-500 text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-secondary-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ 
                            duration: 1, 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1,
                            ease: "easeOut"
                          }}
                          className={`h-2 bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden`}
                        >
                          <motion.div
                            animate={{ x: [-100, 100] }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity, 
                              ease: "linear" 
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills & Certifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Soft Skills */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-xl font-bold text-secondary-900 mb-6 flex items-center gap-3">
                <span className="text-2xl">🤝</span>
                Soft Skills & Methodologies
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'Agile Development',
                  'Team Collaboration', 
                  'Problem Solving',
                  'Code Review',
                  'Clean Code',
                  'Testing',
                  'Documentation',
                  'Communication'
                ].map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, x: 5 }}
                    className="flex items-center gap-2 p-3 bg-gradient-to-r from-primary-50 to-purple-50 rounded-lg border border-primary-100"
                  >
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span className="text-secondary-700 text-sm font-medium">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-xl font-bold text-secondary-900 mb-6 flex items-center gap-3">
                <span className="text-2xl">🏆</span>
                Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary-50 to-purple-50 rounded-lg border border-primary-100"
                  >
                    <div className="w-3 h-3 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full"></div>
                    <span className="text-secondary-700 font-medium">
                      {cert}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Learning Progress */}
              <div className="mt-6 pt-6 border-t border-secondary-200">
                <h4 className="text-lg font-semibold text-secondary-800 mb-4">
                  Currently Learning
                </h4>
                <div className="space-y-3">
                  {[
                    { name: 'Cloud Technologies (AWS/Azure)', progress: 60 },
                    { name: 'Docker & Containerization', progress: 45 }
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-secondary-600 text-sm">
                          {item.name}
                        </span>
                        <span className="text-secondary-500 text-xs">
                          {item.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-secondary-200 rounded-full h-1.5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${item.progress}%` } : { width: 0 }}
                          transition={{ duration: 1.5, delay: index * 0.2 }}
                          className="h-1.5 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
