import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Experience Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-10"
            >
              <div className="p-3 bg-[var(--color-accent-blue)] bg-opacity-20 rounded-xl text-[var(--color-accent-blue)]">
                <Briefcase size={28} />
              </div>
              <h2 className="text-3xl font-bold">Experience</h2>
            </motion.div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 dark:before:via-gray-700 before:to-transparent">
              
              {/* Experience Item 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 dark:bg-slate-800 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-3 h-3 bg-[var(--color-accent-blue)] rounded-full"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row justify-between mb-1">
                    <h3 className="font-bold text-lg">Frontend Development Intern</h3>
                    <time className="text-sm text-black dark:text-gray-400 font-medium">Recent</time>
                  </div>
                  <div className="text-[var(--color-accent-blue)] font-medium mb-3">Qaroo Pvt. Ltd.</div>
                  <ul className="text-sm text-black dark:text-gray-300 list-disc list-inside space-y-1">
                    <li>Developed responsive and working websites.</li>
                    <li>Collaborated on real-world industry projects.</li>
                    <li>Improved UI implementation and accessibility.</li>
                    <li>Learned professional development workflow.</li>
                  </ul>
                </div>
              </motion.div>

              {/* Experience Item 2 */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 dark:bg-slate-800 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-3 h-3 bg-[var(--color-accent-sage)] rounded-full"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row justify-between mb-1">
                    <h3 className="font-bold text-lg">5-Day Web Dev Challenge</h3>
                    <time className="text-sm text-black dark:text-gray-400 font-medium">Completed</time>
                  </div>
                  <div className="text-[var(--color-accent-sage)] font-medium mb-3">Conesta Forge</div>
                  <ul className="text-sm text-black dark:text-gray-300 list-disc list-inside space-y-1">
                    <li>Built a fully functional Trip Planner website.</li>
                    <li>Delivered a complete responsive project under a strict deadline.</li>
                    <li>Enhanced rapid problem-solving and development skills.</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-10"
            >
              <div className="p-3 bg-[var(--color-accent-peach)] bg-opacity-20 rounded-xl text-[var(--color-accent-peach)]">
                <GraduationCap size={28} />
              </div>
              <h2 className="text-3xl font-bold">Education & Certs</h2>
            </motion.div>

            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass p-6 rounded-2xl border-l-4 border-[var(--color-accent-peach)] shadow-sm"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">B.Tech – Computer Science (AI & ML)</h3>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-bold">CGPA: 8.1</span>
                </div>
                <div className="text-black dark:text-gray-400 text-sm font-medium mb-2">Karunya Institute of Technology and Sciences</div>
                <div className="text-xs text-black dark:text-gray-400">Currently Pursuing – 2nd Year</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass p-6 rounded-2xl border-l-4 border-[var(--color-accent-lavender)] shadow-sm"
              >
                <h3 className="font-bold text-lg mb-4">Certifications</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-accent-lavender)]"></div>
                    <span className="font-medium">HTML & CSS Certificate</span> - Cisco Networking Academy
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-accent-lavender)]"></div>
                    <span className="font-medium">MATLAB Certification</span> - MathWorks
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-accent-lavender)]"></div>
                    <span className="font-medium">English Language for Competitive Exams</span> - NPTEL
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Experience;

