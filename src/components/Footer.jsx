import { ArrowUpRight, FolderGit2, Globe2 } from 'lucide-react';
import footerImage from '../assets/Footer/Footer.png';

const githubUrl = 'https://github.com/Sudhakar-2022cs29';
const linkedinUrl = 'https://linkedin.com/in/sudhakar-v-ab51a1296';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="footer-background" aria-hidden="true">
        <img src={footerImage} alt="" loading="lazy" />
      </div>
      <div className="section-inner footer-inner">
        <div className="footer-top">
          <div>
            <p className="eyebrow">Connect</p>
            <h2>
              Have an idea?
              <br />
              <span>Let&apos;s talk.</span>
            </h2>
          </div>
          <a href="#contact" className="contact-button footer-cta">
            Start a conversation
            <ArrowUpRight size={16} strokeWidth={1.8} />
          </a>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#journey">Journey</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-socials">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            <FolderGit2 size={16} strokeWidth={1.6} /> GitHub
          </a>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
            <Globe2 size={16} strokeWidth={1.6} /> LinkedIn
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sudhakar V. All rights reserved.</span>
          <span>Full-Stack Developer · Generative AI Engineer</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
