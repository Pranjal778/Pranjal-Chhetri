import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { Card } from '../components/ui/Card';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl my-12">
      <div className="mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Experience</h2>
        <div className="w-20 h-1 bg-indigo-600 dark:bg-indigo-500 mx-auto rounded"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Central Timeline Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gray-200 dark:bg-gray-700"></div>

        <div className="space-y-12">
          {experience.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={idx} className="relative flex flex-col md:flex-row items-center md:justify-between group">
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-gray-800 border-4 border-indigo-100 dark:border-indigo-900/50 flex items-center justify-center z-10 group-hover:border-indigo-500 dark:group-hover:border-indigo-400 transition-colors duration-300">
                  <Briefcase className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>

                {/* Content Card (Left or Right on Desktop) */}
                <motion.div 
                  className={`w-full md:w-[45%] pl-16 md:pl-0 ${isEven ? 'md:text-right md:pr-12' : 'md:ml-auto md:pl-12'}`}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="p-6 relative hover:-translate-y-1 transition-transform duration-300">
                    {/* Decorative arrow for desktop */}
                    <div className={`hidden md:block absolute top-6 w-4 h-4 bg-white dark:bg-gray-800 border-t border-r border-gray-100 dark:border-gray-700 transform ${isEven ? '-right-2 rotate-45' : '-left-2 -rotate-[135deg]'}`}></div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {exp.role}
                    </h3>
                    <h4 className="text-lg font-medium text-indigo-600 dark:text-indigo-400 mb-2">
                      {exp.company}
                    </h4>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <span>{exp.period}</span>
                      <span className="hidden md:inline">•</span>
                      <span>{exp.location}</span>
                    </div>
                    
                    <ul className={`space-y-2 text-gray-600 dark:text-gray-300 ${isEven ? 'md:text-right text-left' : 'text-left'}`}>
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className={`flex items-start ${isEven ? 'md:flex-row-reverse' : ''}`}>
                          <span className={`text-indigo-500 mt-1.5 ${isEven ? 'md:ml-2 mr-2 md:mr-0' : 'mr-2'}`}>•</span>
                          <span className="flex-1">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>

              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
