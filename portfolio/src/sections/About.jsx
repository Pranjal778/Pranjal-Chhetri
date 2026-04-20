import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { personalInfo, education } from '../data/portfolio';

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
        <div className="w-20 h-1 bg-indigo-600 dark:bg-indigo-500 rounded"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Photo */}
        <motion.div 
          className="lg:col-span-5"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-600 rounded-2xl transform translate-x-4 translate-y-4"></div>
            <img 
              src={personalInfo.avatar} 
              alt={personalInfo.name} 
              className="relative rounded-2xl w-full h-auto object-cover z-10 border-4 border-white dark:border-gray-900 shadow-xl"
            />
          </div>
        </motion.div>

        {/* Bio Text */}
        <motion.div 
          className="lg:col-span-7"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            IT Support Specialist based in {personalInfo.location}
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {personalInfo.bio}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
              <h4 className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold mb-2">Education</h4>
              {education.map((edu, idx) => (
                <div key={idx} className="mb-2">
                  <p className="text-gray-900 dark:text-white font-medium">{edu.degree}</p>
                  <p className="text-indigo-600 dark:text-indigo-400 text-sm">{edu.school} • {edu.period}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
              <h4 className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold mb-2">Contact Info</h4>
              <p className="text-gray-900 dark:text-white mb-1"><span className="font-medium">Email:</span> {personalInfo.email}</p>
              <p className="text-gray-900 dark:text-white"><span className="font-medium">Phone:</span> {personalInfo.phone}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
