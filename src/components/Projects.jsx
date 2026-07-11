import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'ScholarHub',
      role: 'Full-Stack Developer',
      description: 'A virtual classroom platform enabling students to join classrooms, submit assignments, and attend live video conferences. Focuses on an intuitive, accessible interface to streamline online learning.',
      tags: ['React', 'Node.js', 'WebRTC', 'Tailwind'],
      color: 'var(--color-accent-blue)',
    },
    {
      title: 'AI Travel Agent',
      role: 'Developer',
      description: 'An AI-powered trip planner that generates detailed, personalized itineraries based on user input, including relevant weather information. Presents plans in a clear, easy-to-follow format.',
      tags: ['React', 'AI/ML API', 'Weather API', 'CSS'],
      color: 'var(--color-accent-sage)',
    },
    {
      title: 'Real-Time Voice Translation',
      role: 'Developer',
      description: 'Web app that captures real-time audio and translates it. Understands mixed-language speech (code-switching). Applies ML techniques to analyze speaker tone and detect emotional state.',
      tags: ['Python', 'React', 'ML Models', 'Audio API'],
      color: 'var(--color-accent-lavender)',
    },
    {
      title: 'Skill Exchange Platform',
      role: 'Full-Stack Concept Developer',
      description: 'Peer-to-peer platform for trading skills directly. Features user profiles, smart matching, and a dashboard for managing skill-swap sessions, plus a community feedback system.',
      tags: ['HTML/CSS', 'JavaScript', 'UI/UX Design'],
      color: 'var(--color-accent-peach)',
    },
    {
      title: 'Eco-Friendly Shopping Assistant',
      role: 'Frontend Developer',
      description: 'Front-end interface promoting sustainable products and environmental awareness with responsive design across devices.',
      tags: ['HTML5', 'CSS3', 'Responsive Design'],
      color: 'var(--color-accent-teal)',
    },
    {
      title: 'Internship Listings Website',
      role: 'Frontend Developer',
      description: 'Structured and responsive front-end website focused on internship listings, emphasizing clean UI, readability, and user-friendly navigation.',
      tags: ['HTML5', 'CSS3', 'Flexbox'],
      color: 'var(--color-accent-coral)',
    }
  ];

  return (
    <section id="projects" className="py-20 relative bg-gray-50/50 dark:bg-gray-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
          <div className="w-20 h-1 bg-[var(--color-accent-blue)] mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-[var(--color-glass-border)] flex flex-col h-full group"
            >
              {/* Image Placeholder */}
              <div 
                className="h-48 relative overflow-hidden" 
                style={{ backgroundColor: project.color, opacity: 0.8 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex items-end p-6">
                  <h3 className="text-xl font-bold text-white tracking-wide shadow-md">{project.title}</h3>
                </div>
                {/* Decorative overlay pattern */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="text-sm font-bold text-black dark:text-gray-400 mb-3">{project.role}</div>
                <p className="text-sm text-black dark:text-gray-300 mb-6 flex-1 line-clamp-4 font-semibold">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded-full border border-gray-300 dark:border-gray-700 text-black dark:text-gray-200 font-bold shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>


              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
