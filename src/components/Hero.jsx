import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import portrait from '../assets/hero_assets/sudhakar-cutout.png';
import resume from '../assets/hero_assets/resume.pdf';
import { INTRO_STAGES } from '../introStages';

const nameCharacters = 'SUDHAKAR V'.split('');

const Hero = ({
  stage,
  onNameComplete,
  onPortfolioComplete,
  onPortraitComplete,
}) => {
  const reduceMotion = useReducedMotion();
  const advanced = useRef({ name: false, portfolio: false, portrait: false });

  const introDuration = reduceMotion ? 0.01 : 1;

  const fireOnce = useCallback((key, callback) => {
    if (advanced.current[key]) return;
    advanced.current[key] = true;
    callback();
  }, []);

  const handleNameComplete = useCallback(
    () => fireOnce('name', onNameComplete),
    [fireOnce, onNameComplete]
  );

  const handlePortfolioComplete = useCallback(
    () => fireOnce('portfolio', onPortfolioComplete),
    [fireOnce, onPortfolioComplete]
  );

  const handlePortraitComplete = useCallback(
    () => fireOnce('portrait', onPortraitComplete),
    [fireOnce, onPortraitComplete]
  );

  useEffect(() => {
    const image = new Image();
    image.src = portrait;
  }, []);

  const showHero = stage >= INTRO_STAGES.PORTRAIT;

  return (
    <section id="home" className="hero" aria-label="Portfolio hero">
      <motion.div
        className="hero-aura"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: showHero ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0.01 : 1.1 }}
      />
      <motion.div
        className="hero-vignette"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: showHero ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0.01 : 1.1 }}
      />

      <AnimatePresence>
        {stage === INTRO_STAGES.NAME && (
          <motion.div
            key="intro-name"
            className="intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
            transition={{ duration: reduceMotion ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="intro-name"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: reduceMotion ? 0 : 0.045,
                    delayChildren: reduceMotion ? 0 : 0.08,
                  },
                },
              }}
            >
              {nameCharacters.map((character, index) => (
                <motion.span
                  key={`${character}-${index}`}
                  className={`intro-letter${character === ' ' ? ' intro-letter-space' : ''}`}
                  variants={{
                    hidden: { opacity: 0, y: 42, filter: 'blur(8px)' },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: 'blur(0px)',
                      transition: {
                        duration: reduceMotion ? 0.01 : 0.62,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                >
                  {character === ' ' ? '\u00A0' : character}
                </motion.span>
              ))}
            </motion.div>

            <motion.span
              className="intro-timer"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: introDuration }}
              onAnimationComplete={handleNameComplete}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {stage >= INTRO_STAGES.PORTFOLIO && (
        <div className="hero-word-wrap">
          <motion.h1
            className="hero-word"
            initial={{ opacity: 0, scale: 0.94, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: introDuration, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={
              stage === INTRO_STAGES.PORTFOLIO ? handlePortfolioComplete : undefined
            }
          >
            PORTFOLIO
          </motion.h1>
        </div>
      )}

      {showHero && (
        <div className="hero-stage">
          <motion.div
            className="portrait-reveal"
            initial={{ opacity: 0, y: 180, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: introDuration, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={
              stage === INTRO_STAGES.PORTRAIT ? handlePortraitComplete : undefined
            }
          >
            <motion.div
              className="portrait-float"
              animate={
                stage === INTRO_STAGES.COMPLETE && !reduceMotion ? { y: [0, -10, 0] } : { y: 0 }
              }
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src={portrait}
                alt="Sudhakar V, Software Developer"
                className="hero-portrait"
              />
            </motion.div>
          </motion.div>
        </div>
      )}

      {showHero && (
        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0.01 : 0.9,
            delay: reduceMotion ? 0 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="hero-identity">
            <h3>
              <span>AI-Powered Full Stack Developer</span>
            </h3>
          </div>

          <div className="hero-actions">
            <a href="#about" className="round-button" aria-label="Scroll to about section">
              <ArrowDown size={19} strokeWidth={2} />
            </a>
            <a href="#contact" className="contact-button">
              Contact
            </a>
            <a
              href={resume}
              download="Sudhakar_V_Resume.pdf"
              className="resume-button"
              aria-label="Download resume as PDF"
            >
              <Download size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Hero;
