import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Braces,
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Languages,
  Network,
  ScanText,
  ServerCog,
  Sparkles,
} from 'lucide-react';
import Reveal from './Reveal';

import ragImage from '../assets/projects/project-01-rag.png';
import dietImage from '../assets/projects/project-02-diet.png';
import rentImage from '../assets/projects/project-03-renthub.png';
import wasteImage from '../assets/projects/project-04-waste.png';
import workoutImage from '../assets/projects/project-05-workout.png';

const skillGroups = [
  {
    number: '01',
    title: 'Frontend',
    description: 'Responsive interfaces, reusable components and modern web experiences.',
    icon: Code2,
    skills: ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    number: '02',
    title: 'Backend',
    description: 'Scalable APIs, server-side logic and secure application foundations.',
    icon: ServerCog,
    skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'JWT'],
  },
  {
    number: '03',
    title: 'AI & Generative AI',
    description: 'Retrieval, language models and intelligent document understanding.',
    icon: BrainCircuit,
    skills: [
      'RAG',
      'LLM Integration',
      'Ollama',
      'Llama 3.2',
      'Prompt Engineering',
      'Embeddings',
      'NLP',
      'OCR',
    ],
  },
  {
    number: '04',
    title: 'Data & Search',
    description: 'Databases, vector search and accurate relevance ranking.',
    icon: Database,
    skills: [
      'MongoDB',
      'MySQL',
      'ChromaDB',
      'Semantic Search',
      'Hybrid Search',
      'BM25',
      'Cross-Encoder Reranking',
    ],
  },
  {
    number: '05',
    title: 'Engineering & Tools',
    description: 'Reliable engineering workflows, code quality and cloud foundations.',
    icon: Braces,
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'DSA', 'OOP', 'OCI Foundations'],
  },
];

const projects = [
  {
    number: '01',
    title: 'Multimodal RAG AI Knowledge Assistant',
    image: ragImage,
    stack: ['Python', 'FastAPI', 'MongoDB', 'ChromaDB', 'Ollama', 'RAG', 'Embeddings', 'Hybrid Search', 'OCR'],
  },
  {
    number: '02',
    title: 'AI Diet & Nutrition Planner',
    image: dietImage,
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'FastAPI', 'LLM Integration'],
  },
  {
    number: '03',
    title: 'RentHub',
    image: rentImage,
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay'],
  },
  {
    number: '04',
    title: 'Smart Garbage Management',
    image: wasteImage,
    stack: ['React', 'Node.js', 'MySQL', 'REST APIs'],
  },
  {
    number: '05',
    title: 'Workout Recommendation System',
    image: workoutImage,
    stack: ['Python', 'Machine Learning', 'Random Forest', 'Decision Tree', 'XGBoost'],
  },
];

const projectStackAliases = {
  LLM: 'LLM Integration',
};

const brandSlugs = {
  React: 'react',
  Angular: 'angular',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  HTML5: 'html5',
  CSS3: 'css',
  Vite: 'vite',
  'Node.js': 'nodedotjs',
  'Express.js': 'express',
  Python: 'python',
  FastAPI: 'fastapi',
  MongoDB: 'mongodb',
  MySQL: 'mysql',
  ChromaDB: 'chromadb',
  Git: 'git',
  GitHub: 'github',
  Postman: 'postman',
  'VS Code': 'visualstudiocode',
  Ollama: 'ollama',
  JWT: 'jsonwebtokens',
  Razorpay: 'razorpay',
};

const brandColors = {
  React: '61DAFB',
  Angular: 'DD0031',
  JavaScript: 'F7DF1E',
  TypeScript: '3178C6',
  HTML5: 'E34F26',
  CSS3: '663399',
  Vite: '646CFF',
  'Node.js': '5FA04E',
  'Express.js': 'FFFFFF',
  Python: '3776AB',
  FastAPI: '009688',
  MongoDB: '47A248',
  MySQL: '4479A1',
  ChromaDB: 'FF6B35',
  Git: 'F05032',
  GitHub: 'FFFFFF',
  Postman: 'FF6C37',
  'VS Code': '007ACC',
  Ollama: 'FFFFFF',
  JWT: 'D63AFF',
};

const fallbackIcons = {
  RAG: BrainCircuit,
  'LLM Integration': Network,
  'Llama 3.2': Sparkles,
  'Prompt Engineering': Braces,
  Embeddings: Network,
  NLP: Languages,
  OCR: ScanText,
  'REST APIs': Network,
  'Semantic Search': ScanText,
  'Hybrid Search': Network,
  BM25: ScanText,
  'Cross-Encoder Reranking': Network,
  DSA: Braces,
  OOP: Braces,
  'OCI Foundations': CloudIcon,
  'Machine Learning': BrainCircuit,
};

function CloudIcon(props) {
  return <Network {...props} />;
}

const getCategoryForSkill = (skill) =>
  skillGroups.findIndex((group) => group.skills.includes(skill));

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState(1);
  const [selectedSkill, setSelectedSkill] = useState('Python');
  const [hoveredSkill, setHoveredSkill] = useState('');
  const [orbitScale, setOrbitScale] = useState(1);
  const orbitStageRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const selected = skillGroups[selectedCategory];

  useEffect(() => {
    const stage = orbitStageRef.current;
    if (!stage) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const maxNodeSize = window.matchMedia('(max-width: 600px)').matches ? 64 : 80;
      const availableRadius = (entry.contentRect.width - maxNodeSize) / 2;
      const nextScale = Math.min(1, Math.max(0, availableRadius / 238));
      setOrbitScale((currentScale) =>
        Math.abs(currentScale - nextScale) < 0.001 ? currentScale : nextScale
      );
    });

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const relatedProjects = projects.filter((project) =>
    project.stack.some((technology) => {
      const normalized = projectStackAliases[technology] || technology;
      return normalized === selectedSkill;
    })
  );

  const allSkills = skillGroups.flatMap((group, groupIndex) =>
    group.skills.map((skill) => ({ skill, categoryIndex: groupIndex }))
  );

  const selectCategory = (index) => {
    setSelectedCategory(index);
    setSelectedSkill(skillGroups[index].skills[0]);
  };

  const selectSkill = (skill) => {
    setSelectedSkill(skill);
    setSelectedCategory(getCategoryForSkill(skill));
  };

  const navigateToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="section-inner">
        <Reveal className="section-heading-row skill-heading">
          <div>
            <p className="eyebrow">02 / My Skills</p>
            <h2 className="section-title">The toolkit.</h2>
          </div>
          <p className="section-description">
            A focused stack for building responsive products and intelligent retrieval systems.
          </p>
        </Reveal>

        <Reveal className="skill-universe" delay={0.08}>
          <div className="skill-category-nav" role="tablist" aria-label="Skill categories">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={index === selectedCategory}
                  className={index === selectedCategory ? 'is-active' : ''}
                  key={group.title}
                  onClick={() => selectCategory(index)}
                >
                  <Icon size={16} strokeWidth={1.7} />
                  <span>{group.title}</span>
                </button>
              );
            })}
          </div>

          <div className="skill-universe-layout">
            <div
              className="skill-orbit-stage"
              ref={orbitStageRef}
              aria-label="Interactive technology orbit"
              style={{
                '--orbit-ring-outer-size': `${520 * orbitScale}px`,
                '--orbit-ring-middle-size': `${390 * orbitScale}px`,
                '--orbit-ring-inner-size': `${260 * orbitScale}px`,
              }}
            >
              <div className="skill-grid-floor" aria-hidden="true" />
              <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />
              <div className="orbit-ring orbit-ring-middle" aria-hidden="true" />
              <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />

              <div className="orbit-particle orbit-particle-a" aria-hidden="true" />
              <div className="orbit-particle orbit-particle-b" aria-hidden="true" />
              <div className="orbit-particle orbit-particle-c" aria-hidden="true" />

              {allSkills.map(({ skill, categoryIndex }, index) => {
                const ring = index % 3;
                const ringSkills = allSkills.filter((_, itemIndex) => itemIndex % 3 === ring);
                const ringIndex = ringSkills.findIndex((item) => item.skill === skill);
                const angle = (ringIndex / ringSkills.length) * 360 - 90 + ring * 18;
                const radius = ring === 0 ? 238 : ring === 1 ? 178 : 118;
                const x = Math.cos((angle * Math.PI) / 180) * radius * orbitScale;
                const y = Math.sin((angle * Math.PI) / 180) * radius * orbitScale;
                const slug = brandSlugs[skill];
                const isSelected = selectedSkill === skill;
                const isCategoryRelated = categoryIndex === selectedCategory;
                const isHovered = hoveredSkill === skill;
                const FallbackIcon = fallbackIcons[skill];

                return (
                  <motion.button
                    type="button"
                    key={skill}
                    className={[
                      'skill-node',
                      `skill-node-ring-${ring + 1}`,
                      isCategoryRelated ? 'is-related' : 'is-muted',
                      isSelected ? 'is-selected' : '',
                      isHovered ? 'is-hovered' : '',
                    ].join(' ')}
                    style={{ '--node-x': `${x}px`, '--node-y': `${y}px` }}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={(event) => {
                      setHoveredSkill('');
                      event.currentTarget.style.setProperty('--tilt-x', '0deg');
                      event.currentTarget.style.setProperty('--tilt-y', '0deg');
                    }}
                    onMouseMove={(event) => {
                      if (reduceMotion) return;
                      const rect = event.currentTarget.getBoundingClientRect();
                      const xTilt = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
                      const yTilt = ((event.clientY - rect.top) / rect.height - 0.5) * -14;
                      event.currentTarget.style.setProperty('--tilt-x', `${yTilt}deg`);
                      event.currentTarget.style.setProperty('--tilt-y', `${xTilt}deg`);
                    }}
                    onFocus={() => setHoveredSkill(skill)}
                    onBlur={() => setHoveredSkill('')}
                    onClick={() => selectSkill(skill)}
                    animate={reduceMotion ? undefined : { y: [-4, 5, -4] }}
                    transition={
                      reduceMotion
                        ? undefined
                        : { duration: 3.2 + ring * 0.7, repeat: Infinity, ease: 'easeInOut', delay: index * 0.08 }
                    }
                    aria-label={`Explore ${skill}`}
                    aria-pressed={isSelected}
                  >
                    <span className="skill-node-glass">
                      {slug ? (
                        <img
                          src={`https://cdn.simpleicons.org/${slug}/${brandColors[skill] || 'A3FF45'}`}
                          alt=""
                          loading="lazy"
                          draggable="false"
                        />
                      ) : FallbackIcon ? (
                        <FallbackIcon size={25} strokeWidth={1.5} />
                      ) : (
                        <Sparkles size={24} strokeWidth={1.5} />
                      )}
                    </span>
                    <span className="skill-node-name">{skill}</span>
                    <span className="skill-tooltip">{skill}</span>
                  </motion.button>
                );
              })}

              <motion.div
                className="skill-core"
                animate={reduceMotion ? undefined : { scale: [1, 1.035, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="skill-core-pulse" />
                <selected.icon size={42} strokeWidth={1.5} />
                <strong>{selected.title}</strong>
                <span>SKILL FOCUS</span>
              </motion.div>

              <svg className="skill-connection-lines" viewBox="0 0 650 520" aria-hidden="true">
                {relatedProjects.slice(0, 3).map((project, index) => (
                  <motion.path
                    key={project.number}
                    d={`M 326 ${260 + index * 8} C ${420 + index * 10} ${260 - index * 28}, ${520 - index * 12} ${180 + index * 70}, 625 ${170 + index * 86}`}
                    fill="none"
                    stroke="rgba(163,255,69,0.72)"
                    strokeWidth="1.2"
                    strokeDasharray="5 8"
                    initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.78 }}
                    transition={{ duration: 0.8, delay: index * 0.12 }}
                  />
                ))}
              </svg>
            </div>

            <motion.aside
              className="project-explorer"
              key={selectedSkill}
              initial={reduceMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.38 }}
            >
              <div className="project-explorer-header">
                <span className="explorer-logo">
                  {(() => {
                    const slug = brandSlugs[selectedSkill];
                    const FallbackIcon = fallbackIcons[selectedSkill];
                    return slug ? (
                      <img
                        src={`https://cdn.simpleicons.org/${slug}/${brandColors[selectedSkill] || 'A3FF45'}`}
                        alt=""
                      />
                    ) : FallbackIcon ? (
                      <FallbackIcon size={34} strokeWidth={1.4} />
                    ) : (
                      <Sparkles size={34} strokeWidth={1.4} />
                    );
                  })()}
                </span>
                <div>
                  <h3>{selectedSkill}</h3>
                  <p>{skillGroups[getCategoryForSkill(selectedSkill)].title}</p>
                </div>
              </div>

              <p className="project-explorer-description">{selected.description}</p>

              <div className="related-project-heading">
                <span>Related Projects</span>
                <span>{String(relatedProjects.length).padStart(2, '0')}</span>
              </div>

              {relatedProjects.length > 0 ? (
                <div className="related-project-list">
                  {relatedProjects.map((project) => (
                    <button
                      type="button"
                      className="related-project-card"
                      key={project.number}
                      onClick={navigateToProjects}
                    >
                      <img src={project.image} alt="" draggable="false" />
                      <span>
                        <strong>{project.title}</strong>
                        <small>
                          {project.stack
                            .filter((item) => item === selectedSkill || item === 'LLM' && selectedSkill === 'LLM Integration')
                            .join(' / ') || 'Project technology'}
                        </small>
                      </span>
                      <span className="project-arrow">↗</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="project-empty-state">
                  <Network size={22} strokeWidth={1.4} />
                  <span>No linked project in the selected portfolio data.</span>
                </div>
              )}

              <button type="button" className="explore-projects-button" onClick={navigateToProjects}>
                Explore Projects <span>→</span>
              </button>
            </motion.aside>
          </div>

          <div className="skill-stats" aria-label="Skills summary">
            <div><Braces size={26} /><span><strong>{skillGroups.length}</strong><small>Skill Categories</small></span></div>
            <div><Sparkles size={26} /><span><strong>{allSkills.length}+</strong><small>Technologies</small></span></div>
            <div><GitBranch size={26} /><span><strong>5</strong><small>Major Projects</small></span></div>
            <div><BrainCircuit size={26} /><span><strong>Always Learning</strong><small>Grow • Build • Innovate</small></span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
