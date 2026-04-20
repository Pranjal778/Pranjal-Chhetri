import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, Github, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-scroll';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { Button } from '../components/ui/Button';
import { personalInfo, socialLinks } from '../data/portfolio';

export default function Hero() {
  const getIcon = (iconName) => {
    switch (iconName.toLowerCase()) {
      case 'github': return <Github className="w-5 h-5" />;
      case 'linkedin': return <Linkedin className="w-5 h-5" />;
      case 'twitter': return <Twitter className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <SectionWrapper id="hero" className="min-h-screen flex items-center justify-center pt-20">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-gray-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>

      <div className="text-center max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide uppercase text-sm md:text-base mb-4">
            Hello, I am
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
            {personalInfo.name}
          </h1>
          
          <h3 className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-300 mb-8">
            {personalInfo.role}
          </h3>
          
          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            {personalInfo.tagline}
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Button asChild size="lg">
            <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 w-5 h-5" />
              Download CV
            </a>
          </Button>
          
          <Button asChild variant="outline" size="lg">
            <Link to="contact" smooth={true} duration={500} className="cursor-pointer">
              <Mail className="mr-2 w-5 h-5" />
              Contact Me
            </Link>
          </Button>
        </motion.div>

        <motion.div 
          className="flex justify-center space-x-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transform hover:scale-110 transition-all duration-300"
              aria-label={link.label}
            >
              {getIcon(link.icon)}
            </a>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
