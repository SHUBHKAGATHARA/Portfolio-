import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import { FaReact, FaNodeJs, FaPython, FaGithub } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiFirebase, SiTypescript } from 'react-icons/si';

const Projects = () => {
  const projects = [
    {
      title: 'Salon Website',
      description: 'Modern and elegant salon website with booking features and showcase of services for beauty professionals.',
      image: '/images/project1.jpg',
      tech: ['React', 'CSS', 'JavaScript', 'Tailwind'],
      icons: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss],
      liveLink: 'https://salon-site-by-shubham-kagathara.vercel.app/',
      githubLink: 'https://github.com/SHUBHKAGATHARA/SalonSite',
      color: 'from-neon-cyan to-neon-blue',
    },
    {
      title: 'Hustle For Muscle',
      description: 'A comprehensive gym and fitness website with modern design and interactive features for fitness enthusiasts.',
      image: '/images/project2.jpg',
      tech: ['React', 'CSS', 'JavaScript', 'Tailwind'],
      icons: [FaReact, SiTypescript, FaPython, SiFirebase],
      liveLink: 'https://hustle-for-muscle-by-shubham-kagathara.vercel.app/',
      githubLink: 'https://github.com/SHUBHKAGATHARA/HustleForMuscle',
      color: 'from-neon-purple to-neon-pink',
    },
    {
      title: 'Advocate Portfolio',
      description: 'Professional legal services website for Adv. Kishor Kagathara with modern design and contact functionality.',
      image: '/images/project3.jpg',
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
      icons: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss],
      liveLink: 'https://kbkagathara-advocate.vercel.app/',
      githubLink: 'https://github.com/SHUBHKAGATHARA/Advocate-Site',
      color: 'from-neon-blue to-neon-purple',
    },
    {
      title: 'LearnX Institute',
      description: 'Educational institute website with course listings, enrollment features, and student management system.',
      image: '/images/project4.jpg',
      tech: ['React', 'TypeScript', 'Firebase', 'Tailwind'],
      icons: [FaReact, SiTypescript, SiFirebase, SiTailwindcss],
      liveLink: 'https://learn-x-institute-by-shubham-kagathara.vercel.app/',
      githubLink: 'https://github.com/SHUBHKAGATHARA',
      color: 'from-neon-cyan to-neon-purple',
    },
    {
      title: 'Portfolio Generator',
      description: 'Automated portfolio website generator with customizable themes and drag-and-drop interface.',
      image: '/images/project5.jpg',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
      icons: [FaReact, FaNodeJs, SiMongodb, SiTailwindcss],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
      color: 'from-neon-purple to-neon-cyan',
    },
    {
      title: 'Weather Forecast App',
      description: 'Beautiful weather application with location-based forecasts, interactive maps, and weather alerts.',
      image: '/images/project6.jpg',
      tech: ['React', 'TypeScript', 'Node.js', 'Tailwind'],
      icons: [FaReact, SiTypescript, FaNodeJs, SiTailwindcss],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
      color: 'from-neon-blue to-neon-cyan',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Check out my latest work">
          Featured Projects
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col group overflow-hidden relative">
                {/* Project Image */}
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-dark-700 to-dark-800">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-dark-900/80 backdrop-blur-sm flex items-center justify-center gap-4"
                  >
                    <Button
                      variant="outline"
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={HiExternalLink}
                      className="text-sm py-2 px-4"
                    >
                      Live
                    </Button>
                    <Button
                      variant="outline"
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={FaGithub}
                      className="text-sm py-2 px-4"
                    >
                      Code
                    </Button>
                  </motion.div>
                </div>

                {/* Project Info */}
                <h3 className="text-xl font-bold text-white mb-3 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack Icons */}
                <div className="flex items-center gap-3 mb-4">
                  {project.icons.map((Icon, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className="text-2xl text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      <Icon />
                    </motion.div>
                  ))}
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-gray-800 text-gray-300 border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
