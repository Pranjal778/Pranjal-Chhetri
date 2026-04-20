import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { Card } from '../components/ui/Card';
import { skills } from '../data/portfolio';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl my-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">My Skills</h2>
        <div className="w-20 h-1 bg-indigo-600 dark:bg-indigo-500 mx-auto rounded"></div>
        <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A comprehensive overview of my technical expertise and capabilities in IT Support and Development.
        </p>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skills.map((skillGroup, idx) => {
          const Icon = skillGroup.icon;
          return (
            <motion.div key={idx} variants={item}>
              <Card className="h-full p-6 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg flex items-center justify-center mb-6 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  {skillGroup.category}
                </h3>
                
                <div className="space-y-4">
                  {skillGroup.items.map((skill, sIdx) => (
                    <div key={sIdx}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                        <motion.div 
                          className="bg-indigo-600 dark:bg-indigo-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
