import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--foreground)] text-[var(--background)] py-12 border-t border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          
          <div className="space-y-4">
            <div className="text-2xl font-bold tracking-tighter">
              <span className="gradient-text">JS</span>.
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Creating modern, intuitive, and visually stunning web experiences. Let's build something amazing together.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="hero" spy={true} smooth={true} offset={-70} duration={500} className="hover:text-[var(--color-accent-blue)] transition-colors cursor-pointer">Home</Link>
              </li>
              <li>
                <Link to="about" spy={true} smooth={true} offset={-70} duration={500} className="hover:text-[var(--color-accent-blue)] transition-colors cursor-pointer">About</Link>
              </li>
              <li>
                <Link to="projects" spy={true} smooth={true} offset={-70} duration={500} className="hover:text-[var(--color-accent-blue)] transition-colors cursor-pointer">Projects</Link>
              </li>
              <li>
                <Link to="contact" spy={true} smooth={true} offset={-70} duration={500} className="hover:text-[var(--color-accent-blue)] transition-colors cursor-pointer">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Connect</h4>
            <div className="flex gap-4">
              <a href="https://github.com/jerlinsubhiksha" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[var(--color-accent-blue)] transition-all">
                <FaGithub size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[var(--color-accent-sage)] transition-all">
                <FaLinkedin size={20} />
              </a>
              <a href="mailto:jerlinsubhiksha2007@gmail.com" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[var(--color-accent-peach)] transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {currentYear} Jerlin Subhiksha. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-[var(--color-accent-coral)] fill-current" /> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
