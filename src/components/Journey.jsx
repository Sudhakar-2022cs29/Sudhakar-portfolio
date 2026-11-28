import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  BrainCircuit,
  Code2,
  GraduationCap,
  Layers3,
  Quote,
  Rocket,
} from 'lucide-react';
import Reveal from './Reveal';

const education = [
  {
    number: '01',
    period: '2025 — 2027',
    degree: 'MCA',
    field: 'Master of Computer Applications',
    institute: 'Bharathiar University',
    location: 'Coimbatore',
    status: 'Currently Studying',
  },
  {
    number: '02',
    period: '2022 — 2025',
    degree: 'B.Sc.',
    field: 'Computer Science',
    institute: 'Arulmigu Palani Andavar College',
    location: 'Palani',
    status: 'Completed',
  },
];

const evolution = [
  {
    number: '01',
    title: 'Programming Fundamentals',
    detail: 'Computer Science foundations',
    icon: Code2,
  },
  {
    number: '02',
    title: 'Full-Stack Development',
    detail: 'Building complete applications',
    icon: Layers3,
  },
  {
    number: '03',
    title: 'Generative AI & RAG',
    detail: 'Retrieval and intelligent systems',
    icon: BrainCircuit,
  },
  {
    number: '04',
    title: 'Real-world Projects',
    detail: 'Purposeful practical solutions',
    icon: Rocket,
  },
];

const Journey = () => {
  const reduceMotion = useReducedMotion();

  const handleTilt = (event) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty('--journey-tilt-x', `${y * -7}deg`);
    event.currentTarget.style.setProperty('--journey-tilt-y', `${x * 7}deg`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--journey-tilt-x', '0deg');
    event.currentTarget.style.setProperty('--journey-tilt-y', '0deg');
  };

  return (
    <section id="journey" className="section journey-section">
      <div className="section-inner">
        <Reveal className="journey-heading">
          <div>
            <p className="eyebrow">04 / Education & Journey</p>
            <h2 className="section-title">
              The path <span>forward.</span>
            </h2>
          </div>
          <p className="section-description">
            A continuous evolution through computer science, software engineering and
            intelligent application development.
          </p>
        </Reveal>

        <Reveal className="journey-content" delay={0.08}>
          <div className="education-column">
            <div className="journey-column-heading">
              <span>01</span>
              <h3>Education</h3>
            </div>

            <div className="education-timeline">
              <motion.div
                className="education-line"
                initial={reduceMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />

              {education.map((item, index) => (
                <motion.article
                  className={`degree-card ${index === 0 ? 'is-current' : ''}`}
                  key={item.degree}
                  initial={reduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, delay: index * 0.14 }}
                  onMouseMove={handleTilt}
                  onMouseLeave={resetTilt}
                >
                  <span className="degree-node" aria-hidden="true">
                    <GraduationCap size={16} strokeWidth={1.8} />
                  </span>
                  <div className="degree-card-top">
                    <span className="degree-number">/{item.number}</span>
                    <span className="degree-status">{item.status}</span>
                  </div>
                  <span className="degree-period">{item.period}</span>
                  <h4>
                    {item.degree}
                    <span>{item.field}</span>
                  </h4>
                  <div className="degree-divider" />
                  <div className="degree-institute">
                    <strong>{item.institute}</strong>
                    <span>{item.location}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="evolution-column">
            <div className="journey-column-heading">
              <span>02</span>
              <h3>Technical Evolution</h3>
            </div>

            <div className="evolution-orbit" aria-label="Technical evolution roadmap">
              <motion.div
                className="evolution-orbit-ring evolution-orbit-ring-a"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="evolution-orbit-ring evolution-orbit-ring-b"
                animate={reduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              />
              <div className="evolution-core">
                <BrainCircuit size={34} strokeWidth={1.35} />
              </div>
            </div>

            <div className="evolution-roadmap">
              {evolution.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    className="evolution-step"
                    key={step.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.55, delay: index * 0.1 }}
                  >
                    <div className="evolution-marker">
                      <Icon size={18} strokeWidth={1.6} />
                    </div>
                    <div className="evolution-copy">
                      <span>{step.number}</span>
                      <h4>{step.title}</h4>
                      <p>{step.detail}</p>
                    </div>
                    {index < evolution.length - 1 && (
                      <ArrowDown className="evolution-arrow" size={15} strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal className="journey-philosophy" delay={0.12}>
          <Quote size={22} strokeWidth={1.5} aria-hidden="true" />
          <blockquote>
            “Learning never stops. Every concept I learn becomes an opportunity to build something
            useful.”
          </blockquote>
          <span>Developer Philosophy</span>
        </Reveal>
      </div>
    </section>
  );
};

export default Journey;
