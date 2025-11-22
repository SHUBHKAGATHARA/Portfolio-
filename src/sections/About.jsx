import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import { HiCode, HiBriefcase, HiAcademicCap } from 'react-icons/hi';

const AnimatedCounter = ({ end, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime;
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = (currentTime - startTime) / (duration * 1000);
        
        if (progress < 1) {
          setCount(Math.floor(end * progress));
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  const timeline = [
    {
      year: '2027',
      title: 'Graduation (Expected)',
      company: 'Pursuing Graduation',
      icon: HiAcademicCap,
      description: 'Currently pursuing graduation, expected to complete in 2027',
    },
    {
      year: '2023',
      title: 'Completed 12th Standard',
      company: 'Higher Secondary Education',
      icon: HiAcademicCap,
      description: 'Successfully completed higher secondary education',
    },
    {
      year: '2021',
      title: 'Completed 10th Standard',
      company: 'Secondary Education',
      icon: HiAcademicCap,
      description: 'Completed secondary education with good grades',
    },
  ];

  const stats = [
    { label: 'Year Experience', value: 1, suffix: '+' },
    { label: 'Projects Completed', value: 9, suffix: '+' },
    { label: 'Happy Clients', value: 3, suffix: '+' },
    { label: 'Technologies', value: 20, suffix: '+' },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-dark-900 to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Get to know me better">
          About Me
        </SectionTitle>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            I'm a passionate developer and designer currently pursuing my graduation, 
            who loves creating beautiful, functional, and user-friendly digital experiences. 
            With a growing foundation in both frontend and backend technologies, I bring 
            ideas to life through clean code and creative design.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            My journey in tech has been driven by curiosity and a constant desire to 
            learn and grow. As a student developer, I specialize in building modern web 
            applications that not only look great but also deliver exceptional performance 
            and user experience.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card glow className="text-center">
                <h3 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </h3>
                <p className="text-gray-400 text-sm md:text-base">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center gradient-text mb-12">
            My Journey
          </h3>
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card hover={false} className="relative">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple flex items-center justify-center">
                        <item.icon className="text-2xl text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-white font-bold">{item.year}</span>
                        <div className="h-px flex-1 bg-gradient-to-r from-gray-600 to-transparent" />
                      </div>
                      <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-gray-400 mb-2">{item.company}</p>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
