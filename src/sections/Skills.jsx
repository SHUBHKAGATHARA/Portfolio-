import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FaReact, FaNodeJs, FaDocker, FaPython,
  FaGithub, FaHtml5, FaCss3Alt
} from 'react-icons/fa';
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiPostgresql,
  SiFirebase, SiRedis, SiGraphql, SiMongodb,
  SiJavascript, SiVite, SiExpress, SiFramer,
  SiAmazonwebservices, SiOpenai
} from 'react-icons/si';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'DevOps & AI'];

const ALL_SKILLS = [
  { name:'React',       Icon:FaReact,            color:'#61DAFB', cat:'Frontend'    },
  { name:'TypeScript',  Icon:SiTypescript,        color:'#3178C6', cat:'Frontend'    },
  { name:'Next.js',     Icon:SiNextdotjs,         color:'#aaaaaa', cat:'Frontend'    },
  { name:'Tailwind',    Icon:SiTailwindcss,       color:'#38BDF8', cat:'Frontend'    },
  { name:'JavaScript',  Icon:SiJavascript,        color:'#F7DF1E', cat:'Frontend'    },
  { name:'HTML5',       Icon:FaHtml5,             color:'#E34F26', cat:'Frontend'    },
  { name:'CSS3',        Icon:FaCss3Alt,           color:'#1572B6', cat:'Frontend'    },
  { name:'Framer',      Icon:SiFramer,            color:'#0055FF', cat:'Frontend'    },
  { name:'Node.js',     Icon:FaNodeJs,            color:'#68A063', cat:'Backend'     },
  { name:'Express',     Icon:SiExpress,           color:'#aaaaaa', cat:'Backend'     },
  { name:'MongoDB',     Icon:SiMongodb,           color:'#47A248', cat:'Backend'     },
  { name:'PostgreSQL',  Icon:SiPostgresql,        color:'#336791', cat:'Backend'     },
  { name:'Firebase',    Icon:SiFirebase,          color:'#FFA000', cat:'Backend'     },
  { name:'Redis',       Icon:SiRedis,             color:'#DC382D', cat:'Backend'     },
  { name:'GraphQL',     Icon:SiGraphql,           color:'#E10098', cat:'Backend'     },
  { name:'Python',      Icon:FaPython,            color:'#3776AB', cat:'Backend'     },
  { name:'Docker',      Icon:FaDocker,            color:'#2496ED', cat:'DevOps & AI' },
  { name:'AWS',         Icon:SiAmazonwebservices, color:'#FF9900', cat:'DevOps & AI' },
  { name:'OpenAI',      Icon:SiOpenai,            color:'#10A37F', cat:'DevOps & AI' },
  { name:'GitHub',      Icon:FaGithub,            color:'#aaaaaa', cat:'DevOps & AI' },
  { name:'Vite',        Icon:SiVite,              color:'#646CFF', cat:'DevOps & AI' },
];

const MARQUEE_ROW1 = ALL_SKILLS.slice(0, 12);
const MARQUEE_ROW2 = ALL_SKILLS.slice(8);

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? ALL_SKILLS : ALL_SKILLS.filter(s => s.cat === active);

  return (
    <section id="skills" className="skills-premium section-base" ref={ref}>
      {/* Header */}
      <motion.div
        className="section-header"
        initial={{ opacity:0, y:30 }}
        animate={inView ? { opacity:1, y:0 } : {}}
        transition={{ duration:0.6 }}
      >
        <span className="section-label">What I Use</span>
        <h2 className="section-title-premium">
          Skills &amp; <span className="gradient-text">Technologies</span>
        </h2>
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        className="skill-filters"
        initial={{ opacity:0 }}
        animate={inView ? { opacity:1 } : {}}
        transition={{ delay:0.2 }}
      >
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${active === cat ? 'active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Card grid */}
      <motion.div className="skill-cards-grid" layout>
        {filtered.map(({ name, Icon, color }, i) => (
          <motion.div
            key={name}
            className="skill-card"
            style={{ '--card-glow': color }}
            layout
            initial={{ opacity:0, scale:0.8 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ delay: i * 0.04, type:'spring', stiffness:200 }}
            whileHover={{ y:-6, scale:1.06 }}
          >
            <div className="skill-card-icon" style={{ color, background:`${color}18` }}>
              <Icon />
            </div>
            <span className="skill-card-name">{name}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Marquee rows */}
      <div className="skills-marquee-wrapper" style={{ marginTop:'2.5rem' }}>
        <div className="marquee-track marquee-left">
          <div className="marquee-content">
            {[...MARQUEE_ROW1, ...MARQUEE_ROW1].map(({ name, Icon, color }, i) => (
              <div key={i} className="marquee-pill">
                <span style={{ color }}><Icon /></span>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="marquee-track marquee-right">
          <div className="marquee-content">
            {[...MARQUEE_ROW2, ...MARQUEE_ROW2].map(({ name, Icon, color }, i) => (
              <div key={i} className="marquee-pill">
                <span style={{ color }}><Icon /></span>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
