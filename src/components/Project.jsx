import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderGit2 } from 'lucide-react';
import Reveal from './Reveal';
import ragProjectImage from '../assets/projects/project-01-rag.png';
import dietProjectImage from '../assets/projects/project-02-diet.png';
import rentProjectImage from '../assets/projects/project-03-renthub.png';
import wasteProjectImage from '../assets/projects/project-04-waste.png';
import workoutProjectImage from '../assets/projects/project-05-workout.png';

const projects = [
  {
    number: '01',
    title: 'Multimodal RAG AI Knowledge Assistant',
    githubUrl: 'https://github.com/Sudhakar-2022cs29/RAG-AI-Knowledge-Assistant',
    description:
      'An intelligent knowledge assistant that processes documents and images, retrieves relevant context using hybrid search, and generates grounded answers with source references. Built to make private knowledge searchable and easier to understand.',
    tags: ['Python', 'FastAPI', 'RAG', 'ChromaDB', 'Ollama', 'Hybrid Search'],
    art: 'art-assistant',
    image: ragProjectImage,
  },
  {
    number: '02',
    title: 'AI Diet & Nutrition Planner',
    githubUrl: 'https://github.com/Sudhakar-2022cs29/AI-Diet-Nutrition-Planner-',
    description:
      'A personalized nutrition platform that helps users track their food intake, monitor calories, and explore meal recommendations based on their dietary goals. Designed to make everyday nutrition planning simpler and more actionable.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    art: 'art-nutrition',
    image: dietProjectImage,
  },
  {
    number: '03',
    title: 'RentHub',
    githubUrl: 'https://github.com/Sudhakar-2022cs29/Rent-Hub',
    description:
      'A rental marketplace that connects property owners and tenants through searchable listings, streamlined booking workflows, and role-based dashboards. Designed to simplify property discovery and rental management.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay'],
    art: 'art-rent',
    image: rentProjectImage,
  },
  {
    number: '04',
    title: 'Smart Garbage Management',
    githubUrl: 'https://github.com/Sudhakar-2022cs29/garbage-management-system',
    description:
      'A smart waste management platform that helps monitor garbage collection activities, track bin status, and organize operational data through a centralized dashboard. Designed to support more efficient waste collection and monitoring.',
    tags: ['React', 'Node.js', 'MySQL', 'REST APIs'],
    art: 'art-waste',
    image: wasteProjectImage,
  },
  {
    number: '05',
    title: 'Workout Recommendation System',
    githubUrl: 'https://github.com/Sudhakar-2022cs29/Smart-Workout-Recommendation-system',
    description:
      'A machine-learning-based fitness recommendation system that suggests workout plans based on user goals and fitness preferences. Explores predictive models to make workout planning more personalized and structured.',
    tags: ['Python', 'Machine Learning', 'Random Forest', 'Decision Tree', 'XGBoost'],
    art: 'art-workout',
    image: workoutProjectImage,
  },
];

const Project = () => {
  const showcaseRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [carouselRotation, setCarouselRotation] = useState(0);
  const [orbitRadius, setOrbitRadius] = useState(300);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const lastWheelTime = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(showcase);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || isPaused) return undefined;

    const interval = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((index) => (index + 1) % projects.length);
      setCarouselRotation((rotation) => rotation + 72);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isInView, isPaused]);

  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth <= 600) setOrbitRadius(150);
      else if (window.innerWidth <= 820) setOrbitRadius(220);
      else setOrbitRadius(Math.min(320, window.innerWidth * 0.23));
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setDirection(-1);
        setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
        setCarouselRotation((rotation) => rotation - 72);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setDirection(1);
        setActiveIndex((index) => (index + 1) % projects.length);
        setCarouselRotation((rotation) => rotation + 72);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const goTo = (index) => {
    const nextIndex = Math.max(0, Math.min(index, projects.length - 1));
    if (nextIndex === activeIndex) return;
    let step = (nextIndex - activeIndex + projects.length) % projects.length;
    if (step > projects.length / 2) step -= projects.length;
    setDirection(step > 0 ? 1 : -1);
    setActiveIndex(nextIndex);
    setCarouselRotation((rotation) => rotation + step * 72);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -70 || info.velocity.x < -500) {
      setDirection(1);
      setActiveIndex((index) => (index + 1) % projects.length);
      setCarouselRotation((rotation) => rotation + 72);
    } else if (info.offset.x > 70 || info.velocity.x > 500) {
      setDirection(-1);
      setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
      setCarouselRotation((rotation) => rotation - 72);
    }
  };

  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return undefined;

    const handleWheel = (event) => {
      if (Math.abs(event.deltaY) < 40) return;
      event.preventDefault();
      const now = Date.now();
      if (now - lastWheelTime.current < 700) return;
      lastWheelTime.current = now;
      if (event.deltaY > 0) {
        setDirection(1);
        setActiveIndex((index) => (index + 1) % projects.length);
        setCarouselRotation((rotation) => rotation + 72);
      } else {
        setDirection(-1);
        setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
        setCarouselRotation((rotation) => rotation - 72);
      }
    };

    showcase.addEventListener('wheel', handleWheel, { passive: false });
    return () => showcase.removeEventListener('wheel', handleWheel);
  }, [activeIndex]);

  return (
    <section id="projects" className="section projects-section">
      <div className="section-inner">
        <Reveal className="section-heading-row project-heading">
          <div>
            <p className="eyebrow">03 / Selected Work</p>
            <h2 className="section-title">
              Projects with
              <br />
              <span>purpose.</span>
            </h2>
          </div>
          <p className="section-description">
            Full-stack applications and AI systems built around real problems, clean interfaces,
            and practical intelligence.
          </p>
        </Reveal>

        <Reveal className="projects-carousel" delay={0.08}>
          <div
            className="projects-carousel-interaction"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="project-showcase" ref={showcaseRef}>
              <span className="project-showcase-word" aria-hidden="true">
                SELECTED WORK
              </span>
              <motion.div
                className="project-stage"
                role="group"
                aria-label="Project carousel. Scroll, swipe, or drag to browse."
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                dragMomentum={false}
                onDragEnd={handleDragEnd}
              >
                {projects.map((project, index) => {
                  const theta = ((index * 72 - carouselRotation) * Math.PI) / 180;
                  const depth = (Math.cos(theta) + 1) / 2;
                  const isActive = index === activeIndex;
                  const x = Math.sin(theta) * orbitRadius;
                  const y = Math.abs(Math.sin(theta)) * 16;
                  const scale = isActive ? 1 : 0.58 + depth * 0.24;
                  const opacity = isActive ? 1 : 0.42 + depth * 0.38;
                  const blur = isActive ? 0 : (1 - depth) * 3.2;

                  return (
                    <motion.article
                      className={`project-slide project-card ${isActive ? 'is-active' : ''}`}
                      key={project.number}
                      animate={{
                        x,
                        y,
                        scale,
                        opacity,
                        rotateY: -Math.sin(theta) * 38,
                        filter: `blur(${blur}px) brightness(${0.48 + depth * 0.52})`,
                      }}
                      transition={
                        reduceMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 95, damping: 18, mass: 0.9 }
                      }
                      onClick={() => goTo(index)}
                      style={{ zIndex: isActive ? 10 : 5 - Math.round(Math.abs(Math.sin(theta)) * 4) }}
                      aria-label={`${project.title}, project ${index + 1} of ${projects.length}`}
                    >
                      <div className={`project-art ${project.art}`}>
                        {project.image ? (
                          <img
                            className="project-cover"
                            src={project.image}
                            alt={`${project.title} preview`}
                            draggable="false"
                          />
                        ) : (
                          <div className="project-art-placeholder">
                            <span className="project-art-number">{project.number}</span>
                            <FolderGit2 size={30} strokeWidth={1.2} aria-hidden="true" />
                            <span className="project-art-title">{project.title}</span>
                          </div>
                        )}
                      </div>

                      <div className="project-card-content">
                        <div className="project-topline">
                          <span className="project-index">/ {project.number}</span>
                          <span className="project-line" />
                        </div>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>

                        <div className="project-card-footer">
                          <div className="project-tags">
                            {project.tags.map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                          <a
                            className="project-link"
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} on GitHub`}
                            draggable="false"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <ArrowUpRight size={20} strokeWidth={1.7} />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
              <div className="project-carousel-buttons project-showcase-arrows">
                <button
                  type="button"
                  onClick={() => {
                    setDirection(-1);
                    setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
                    setCarouselRotation((rotation) => rotation - 72);
                  }}
                  aria-label="Previous project"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDirection(1);
                    setActiveIndex((index) => (index + 1) % projects.length);
                    setCarouselRotation((rotation) => rotation + 72);
                  }}
                  aria-label="Next project"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="project-carousel-controls">
              <div className="project-pagination" role="tablist" aria-label="Choose project">
                {projects.map((project, index) => (
                  <button
                    type="button"
                    key={project.number}
                    className={index === activeIndex ? 'is-active' : ''}
                    onClick={() => goTo(index)}
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Show ${project.title}`}
                  >
                    <span>{project.number}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Project;
