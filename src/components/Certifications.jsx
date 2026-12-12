import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight, Award, BadgeCheck, CalendarDays, Clock3, X } from 'lucide-react';
import Reveal from './Reveal';

import aiTypesImage from '../assets/certifications/artificial-intelligence-types.png';
import agileScrumImage from '../assets/certifications/agile-scrum-in-practice.png';
import awsServerlessImage from '../assets/certifications/aws-serverless-containers-net.png';
import computerVisionImage from '../assets/certifications/computer-vision-101.png';
import deepLearningImage from '../assets/certifications/introduction-to-deep-learning.png';
import deloitteImage from '../assets/certifications/deloitte-cyber-simulation.png';
import generativeAiImage from '../assets/certifications/generative-ai-unleashing.png';
import nptelImage from '../assets/certifications/nptel-internet-of-things.png';
import oracleImage from '../assets/certifications/oracle-oci-foundations.png';
import promptEngineeringImage from '../assets/certifications/prompt-engineering.png';

const certifications = [
  {
    id: 'introduction-to-deep-learning',
    title: 'Introduction to Deep Learning',
    issuer: 'Infosys Springboard',
    category: 'AI & Deep Learning',
    image: deepLearningImage,
    completionDate: 'May 2, 2026',
  },
  {
    id: 'computer-vision-101',
    title: 'Computer Vision 101',
    issuer: 'Infosys Springboard',
    category: 'AI & Computer Vision',
    image: computerVisionImage,
    completionDate: 'May 2, 2026',
  },
  {
    id: 'generative-ai-unleashing',
    title: 'Generative AI Unleashing',
    issuer: 'Infosys Springboard',
    category: 'AI & GenAI',
    image: generativeAiImage,
    completionDate: 'April 22, 2026',
    verificationUrl: '',
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    issuer: 'Infosys Springboard',
    category: 'AI & GenAI',
    image: promptEngineeringImage,
    completionDate: 'April 14, 2026',
    verificationUrl: '',
  },
  {
    id: 'artificial-intelligence-types',
    title: 'Artificial Intelligence: Types of Artificial Intelligence',
    issuer: 'Infosys Springboard',
    category: 'AI & GenAI',
    image: aiTypesImage,
    completionDate: 'April 8, 2026',
    verificationUrl: '',
  },
  {
    id: 'aws-serverless-containers-net',
    title: 'AWS-DGL-SS-Choosing Serverless Containers for .NET',
    issuer: 'Infosys Springboard',
    category: 'Cloud & Development',
    image: awsServerlessImage,
    completionDate: 'June 17, 2026',
  },
  {
    id: 'oracle-oci-foundations',
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle University',
    category: 'Cloud',
    image: oracleImage,
    completionDate: 'March 21, 2025',
    validUntil: 'March 21, 2027',
    featured: true,
    verificationUrl: '',
  },
  {
    id: 'agile-scrum-in-practice',
    title: 'Agile Scrum in Practice',
    issuer: 'Infosys Springboard',
    category: 'Agile',
    image: agileScrumImage,
    completionDate: 'May 3, 2026',
  },
  {
    id: 'deloitte-cyber-simulation',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte',
    category: 'Cybersecurity',
    image: deloitteImage,
    completionDate: 'March 24, 2026',
    verificationUrl: '',
  },
  {
    id: 'nptel-internet-of-things',
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL · IIT Kharagpur',
    category: 'Internet of Things',
    image: nptelImage,
    distinction: '76% consolidated score',
    verificationUrl: '',
  },
];

const CertificateCard = ({ certificate, index, onOpen }) => {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 20 });

  const handlePointerMove = (event) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateX.set((0.5 - y) * 9);
    rotateY.set((x - 0.5) * 11);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const openWithKeyboard = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen(certificate);
    }
  };

  return (
    <motion.article
      className={`cert-card${certificate.featured ? ' cert-featured' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`View certificate: ${certificate.title}`}
      onClick={() => onOpen(certificate)}
      onKeyDown={openWithKeyboard}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTilt}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.28) }}
      whileHover={reduceMotion ? undefined : { y: -7, scale: 1.012 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
    >
      <div className="cert-card-shine" aria-hidden="true" />
      <div className="cert-preview">
        {certificate.image ? (
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate`}
            loading="lazy"
            draggable="false"
          />
        ) : (
          <div className="cert-image-placeholder">
            <Award size={28} strokeWidth={1.4} aria-hidden="true" />
            <span>Certificate image placeholder</span>
            <small>Add the original image in Certifications.jsx</small>
          </div>
        )}
        <span className="cert-preview-label">
          <span className="cert-preview-dot" />
          CERTIFICATE PREVIEW
        </span>
        {certificate.featured && <span className="cert-featured-label">FEATURED</span>}
      </div>

      <div className="cert-card-content">
        <div className="cert-card-kicker">
          <span>{certificate.category}</span>
          <BadgeCheck size={17} strokeWidth={1.7} aria-hidden="true" />
        </div>
        <h3>{certificate.title}</h3>
        <p className="cert-issuer">{certificate.issuer}</p>
        {certificate.completionDate && (
          <p className="cert-detail">
            <CalendarDays size={14} aria-hidden="true" />
            <span>{certificate.completionDate}</span>
          </p>
        )}
        {certificate.validUntil && (
          <p className="cert-detail">
            <Clock3 size={14} aria-hidden="true" />
            <span>Valid until {certificate.validUntil}</span>
          </p>
        )}
        {certificate.distinction && <p className="cert-distinction">{certificate.distinction}</p>}
        <div className="cert-card-action">
          <span>View Certificate</span>
          <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
        </div>
      </div>
    </motion.article>
  );
};

const Certifications = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCertificate(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCertificate]);

  return (
    <section id="certifications" className="section certifications-section">
      <div className="section-inner">
        <Reveal className="certifications-heading">
          <div>
            <p className="eyebrow">05 / Credentials</p>
            <h2 className="section-title">
              Proof of
              <br />
              <span>curiosity.</span>
            </h2>
          </div>
          <p className="section-description">
            A growing collection of credentials across cloud infrastructure, artificial
            intelligence and software.
          </p>
        </Reveal>

        <div className="cert-grid-heading">
          <div>
            <p className="eyebrow">The collection</p>
            <h3>All certifications</h3>
          </div>
        </div>

        <motion.div className="cert-grid" layout>
          <AnimatePresence mode="popLayout">
            {certifications.map((certificate, index) => (
              <CertificateCard
                certificate={certificate}
                index={index}
                key={certificate.id}
                onOpen={setSelectedCertificate}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="cert-modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedCertificate(null);
            }}
          >
            <motion.div
              className="cert-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
            >
              <div className="cert-modal-header">
                <div>
                  <p className="eyebrow">{selectedCertificate.category}</p>
                  <h3 id="cert-modal-title">{selectedCertificate.title}</h3>
                </div>
                <button
                  type="button"
                  className="cert-modal-close"
                  onClick={() => setSelectedCertificate(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="cert-modal-image">
                {selectedCertificate.image ? (
                  <img
                    src={selectedCertificate.image}
                    alt={`${selectedCertificate.title} certificate preview`}
                  />
                ) : (
                  <div className="cert-image-placeholder">
                    <Award size={32} strokeWidth={1.4} aria-hidden="true" />
                    <span>Certificate image placeholder</span>
                    <small>Add the original image in Certifications.jsx</small>
                  </div>
                )}
              </div>
              <div className="cert-modal-footer">
                <span>{selectedCertificate.issuer}</span>
                {selectedCertificate.verificationUrl ? (
                  <a
                    href={selectedCertificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify certificate <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="cert-link-placeholder">Verification link not provided</span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
