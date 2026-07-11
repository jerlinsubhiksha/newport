import React from 'react';
import { motion } from 'framer-motion';
import { Code, BookOpen, Layout, Award } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Layout size={24} />, count: '5+', label: 'Projects Completed', color: 'text-blue-500' },
    { icon: <Award size={24} />, count: '1', label: 'Internship', color: 'text-sage-500' },
    { icon: <Code size={24} />, count: '10+', label: 'Tech Skills', color: 'text-lavender-500' },
    { icon: <BookOpen size={24} />, count: '8.1', label: 'CGPA', color: 'text-peach-500' },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About <span className="gradient-text">Me</span></h2>
          <div className="w-20 h-1 bg-[var(--color-accent-blue)] mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1"
          >
            <div className="glass p-8 rounded-3xl shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-sage)] opacity-20 rounded-full blur-3xl -mr-10 -mt-10"></div>
              
              <h3 className="text-2xl font-bold mb-4">Computer Science Student & Developer</h3>
              <p className="text-black dark:text-gray-300 mb-4 leading-relaxed">
                I am a motivated and enthusiastic B.Tech Computer Science & Engineering (AI & ML) student at Karunya Institute of Technology and Sciences, currently in my 2nd year.
              </p>
              <p className="text-black dark:text-gray-300 mb-4 leading-relaxed">
                My passion lies in front-end web development and problem-solving. I thrive on creating intuitive and visually appealing user interfaces while ensuring clean, efficient code behind the scenes.
              </p>
              <p className="text-black dark:text-gray-300 leading-relaxed">
                I am constantly seeking opportunities to apply my technical skills in real-world projects and eager to learn and grow in the ever-evolving field of software development.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-1 grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass p-6 rounded-2xl flex flex-col items-center text-center shadow-md border border-[var(--color-glass-border)]"
              >
                <div className={`p-3 rounded-full bg-[var(--background)] mb-4 ${stat.color} shadow-sm`}>
                  {stat.icon}
                </div>
                <h4 className="text-3xl font-bold mb-1">{stat.count}</h4>
                <p className="text-sm text-black dark:text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

