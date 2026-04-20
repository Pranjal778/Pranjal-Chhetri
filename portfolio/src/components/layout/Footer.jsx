import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Link } from 'react-scroll';
import { personalInfo, socialLinks } from '../../data/portfolio';

export const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Brand & Copy */}
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {personalInfo.name}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Socials */}
          <div className="flex space-x-6 mb-6 md:mb-0">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                aria-label={social.label}
              >
                {/* Simplified icon rendering, normally you'd map string to actual Lucide component */}
                <span className="text-sm font-medium">{social.label}</span>
              </a>
            ))}
          </div>

          {/* Back to top */}
          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="cursor-pointer p-3 bg-indigo-100 text-indigo-600 hover:bg-indigo-200 dark:bg-gray-800 dark:text-indigo-400 dark:hover:bg-gray-700 rounded-full transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
};
