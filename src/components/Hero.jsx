import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Mail, Download, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-10">
      {/* Decorative Background Shapes */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[var(--color-accent-blue)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-64 h-64 bg-[var(--color-accent-peach)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-64 h-64 bg-[var(--color-accent-lavender)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl md:text-2xl font-medium mb-2 text-black dark:text-gray-400">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
              Jerlin <span className="gradient-text">Subhiksha</span>
            </h1>
            
            <div className="text-2xl md:text-3xl font-semibold mb-6 h-10">
              <TypeAnimation
                sequence={[
                  'Frontend Developer',
                  2000,
                  'Web Developer',
                  2000,
                  'Problem Solver',
                  2000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-[var(--color-accent-blue)]"
              />
            </div>
            
            <p className="text-lg md:text-xl text-black dark:text-gray-300 max-w-xl mb-8 mx-auto md:mx-0">
              Passionate about creating modern, intuitive, and visually stunning web experiences. I turn complex problems into elegant solutions.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-10">
              <Link to="projects" spy={true} smooth={true} offset={-70} duration={500}>
                <button className="flex items-center gap-2 bg-[var(--foreground)] text-[var(--background)] px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg">
                  View Projects <ArrowRight size={18} />
                </button>
              </Link>
              
              <button className="flex items-center gap-2 bg-[var(--color-glass)] border border-[var(--color-glass-border)] px-6 py-3 rounded-full font-medium hover:bg-[var(--color-glass-border)] transition-all hover:scale-105 shadow-lg">
                Download Resume <Download size={18} />
              </button>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-6">
              <a href="https://github.com/jerlinsubhiksha" target="_blank" rel="noreferrer" className="text-black dark:text-gray-400 hover:text-[var(--color-accent-blue)] transition-colors hover:scale-110">
                <FaGithub size={28} />
              </a>
              <a href="#" className="text-black dark:text-gray-400 hover:text-[var(--color-accent-blue)] transition-colors hover:scale-110">
                <FaLinkedin size={28} />
              </a>
              <a href="mailto:jerlinsubhiksha2007@gmail.com" className="text-black dark:text-gray-400 hover:text-[var(--color-accent-blue)] transition-colors hover:scale-110">
                <Mail size={28} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Image Placeholder with glass effect container */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-accent-blue)] to-[var(--color-accent-lavender)] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-morph shadow-xl flex items-center justify-center overflow-hidden border-4 border-white/50 dark:border-white/10 backdrop-blur-sm">
              <span className="text-6xl font-bold text-white/50">JS</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

