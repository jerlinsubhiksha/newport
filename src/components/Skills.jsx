import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'HTML5', level: 90, category: 'Frontend' },
    { name: 'CSS3 / Tailwind', level: 85, category: 'Frontend' },
    { name: 'JavaScript', level: 75, category: 'Frontend' },
    { name: 'React', level: 70, category: 'Frontend' },
    { name: 'Python', level: 80, category: 'Programming' },
    { name: 'Machine Learning', level: 65, category: 'Specialization' },
    { name: 'Data Structures (DSA)', level: 75, category: 'Programming' },
    { name: 'Git & GitHub', level: 80, category: 'Tools' },
    { name: 'VS Code', level: 90, category: 'Tools' },
    { name: 'Responsive Design', level: 85, category: 'UI/UX' },
  ];

  return (
    <section id="skills" className="py-20 relative bg-white/30 dark:bg-black/20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Technical <span className="gradient-text">Skills</span></h2>
          <div className="w-20 h-1 bg-[var(--color-accent-blue)] mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl border border-[var(--color-glass-border)] shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="flex justify-between mb-2">
                <span className="font-semibold">{skill.name}</span>
                <span className="text-sm font-medium text-black dark:text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                  className="bg-gradient-to-r from-[var(--color-accent-blue)] to-[var(--color-accent-lavender)] h-2.5 rounded-full"
                ></motion.div>
              </div>
              <div className="mt-2 text-xs text-black dark:text-gray-400 font-medium tracking-wider uppercase">
                {skill.category}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

