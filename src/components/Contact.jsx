import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Get In <span className="gradient-text">Touch</span></h2>
          <div className="w-20 h-1 bg-[var(--color-accent-blue)] mx-auto rounded-full"></div>
          <p className="mt-6 text-black dark:text-gray-300 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass p-8 rounded-3xl shadow-sm hover:shadow-md transition-all">
              <h3 className="text-2xl font-bold mb-6">Contact Info</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-accent-blue)] bg-opacity-20 flex items-center justify-center text-[var(--color-accent-blue)] shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-black dark:text-gray-400 uppercase tracking-wider">Email</h4>
                    <a href="mailto:jerlinsubhiksha2007@gmail.com" className="text-lg font-medium hover:text-[var(--color-accent-blue)] transition-colors break-all">
                      jerlinsubhiksha2007@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-accent-sage)] bg-opacity-20 flex items-center justify-center text-[var(--color-accent-sage)] shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-black dark:text-gray-400 uppercase tracking-wider">Phone</h4>
                    <a href="tel:+918072301098" className="text-lg font-medium hover:text-[var(--color-accent-sage)] transition-colors">
                      +91 80723 01098
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-accent-peach)] bg-opacity-20 flex items-center justify-center text-[var(--color-accent-peach)] shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-black dark:text-gray-400 uppercase tracking-wider">Location</h4>
                    <span className="text-lg font-medium">Coimbatore, India</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form className="glass p-8 md:p-10 rounded-3xl shadow-sm" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium ml-1">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    placeholder="John Doe" 
                    className="w-full bg-[var(--background)] border border-[var(--color-glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium ml-1">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-[var(--background)] border border-[var(--color-glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2 mb-6">
                <label htmlFor="subject" className="text-sm font-medium ml-1">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  placeholder="Project Inquiry" 
                  className="w-full bg-[var(--background)] border border-[var(--color-glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] transition-all"
                />
              </div>
              <div className="space-y-2 mb-8">
                <label htmlFor="message" className="text-sm font-medium ml-1">Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  placeholder="Tell me about your project..." 
                  className="w-full bg-[var(--background)] border border-[var(--color-glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] transition-all resize-none"
                ></textarea>
              </div>
              
              <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-[var(--foreground)] text-[var(--background)] px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all hover:scale-[1.02] active:scale-95 shadow-lg">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

