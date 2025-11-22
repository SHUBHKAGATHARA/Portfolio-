import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaGitAlt, 
  FaDocker,
  FaFigma,
  FaHtml5,
  FaCss3Alt 
} from 'react-icons/fa';
import { 
  SiJavascript, 
  SiTypescript, 
  SiTailwindcss, 
  SiMongodb, 
  SiPostgresql,
  SiRedis,
  SiGraphql,
  SiFirebase,
  SiNextdotjs,
  SiVite,
  SiExpress,
  SiFramer
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      color: 'from-neon-cyan to-neon-blue',
      skills: [
        { name: 'React', icon: FaReact, level: 95 },
        { name: 'Next.js', icon: SiNextdotjs, level: 90 },
        { name: 'TypeScript', icon: SiTypescript, level: 88 },
        { name: 'JavaScript', icon: SiJavascript, level: 95 },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 92 },
        { name: 'Framer Motion', icon: SiFramer, level: 85 },
        { name: 'HTML5', icon: FaHtml5, level: 98 },
        { name: 'CSS3', icon: FaCss3Alt, level: 95 },
      ],
    },
    {
      title: 'Backend',
      color: 'from-neon-purple to-neon-pink',
      skills: [
        { name: 'Node.js', icon: FaNodeJs, level: 90 },
        { name: 'Express', icon: SiExpress, level: 88 },
        { name: 'Python', icon: FaPython, level: 85 },
        { name: 'GraphQL', icon: SiGraphql, level: 80 },
        { name: 'MongoDB', icon: SiMongodb, level: 87 },
        { name: 'PostgreSQL', icon: SiPostgresql, level: 82 },
        { name: 'Firebase', icon: SiFirebase, level: 88 },
        { name: 'Redis', icon: SiRedis, level: 75 },
      ],
    },
    {
      title: 'Tools & Others',
      color: 'from-neon-blue to-neon-purple',
      skills: [
        { name: 'Git', icon: FaGitAlt, level: 92 },
        { name: 'Docker', icon: FaDocker, level: 80 },
        { name: 'Vite', icon: SiVite, level: 90 },
        { name: 'Figma', icon: FaFigma, level: 85 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-dark-800 to-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Technologies I work with">
          Skills & Expertise
        </SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.2 }}
            >
              <Card className="h-full">
                <div className="mb-6">
                  <h3 className={`text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                    >
                      {/* Skill Header */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <motion.div
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            className="text-2xl text-gray-400"
                          >
                            <skill.icon />
                          </motion.div>
                          <span className="text-white font-medium">{skill.name}</span>
                        </div>
                        <span className="text-gray-400 text-sm font-semibold">{skill.level}%</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full relative`}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center gradient-text mb-8">
            More Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'REST APIs', 'WebSockets', 'JWT', 'OAuth', 'AWS', 'Vercel', 
              'Netlify', 'CI/CD', 'Jest', 'Cypress', 'Webpack', 'Babel',
              'Redux', 'Zustand', 'React Query', 'SASS', 'Material-UI', 'Ant Design'
            ].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-4 py-2 glass rounded-full text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300 cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
