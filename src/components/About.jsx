import portrait from '../assets/hero_assets/sudhakar-cutout.png';
import Reveal from './Reveal';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="section-inner about-grid">
        <Reveal className="about-visual">
          <div className="about-portrait-card">
            <div className="about-portrait-glow" aria-hidden="true" />
            <img src={portrait} alt="SUDHAKAR V" />
            <div className="about-portrait-caption">
              <span>SUDHAKAR V</span>
            </div>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal>
            <p className="eyebrow">01 / About Me</p>
            <h2 className="section-title">
              Building with
              <br />
              <span>intention.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="lead-copy">
              I&apos;m a developer focused on building modern web applications and intelligent
              AI-driven systems.
            </p>
            <p className="body-copy">
              My work combines the MERN stack, Python, FastAPI, and Generative AI technologies.
              I&apos;m particularly interested in Retrieval-Augmented Generation (RAG), embeddings,
              hybrid search, semantic retrieval, and LLM integration.
            </p>
            <p className="body-copy">
              Currently pursuing my MCA, I&apos;m continuously building projects, strengthening my
              engineering skills, and preparing to contribute to real-world software development.
            </p>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default About;
