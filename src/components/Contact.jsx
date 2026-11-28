import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, FolderGit2, Globe2, Mail, MapPin, Send } from 'lucide-react';
import Reveal from './Reveal';

const githubUrl = 'https://github.com/Sudhakar-2022cs29';
const linkedinUrl = 'https://linkedin.com/in/sudhakar-v-ab51a1296';

const ContactSection = () => {
  const formRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
  const emailConfigured = Boolean(serviceId && templateId && publicKey);

  const sendEmail = async (event) => {
    event.preventDefault();

    if (!emailConfigured) {
      setStatus({
        type: 'error',
        message: 'Email delivery is not configured yet. Connect with me on GitHub or LinkedIn.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );
      setStatus({ type: 'success', message: 'Message sent successfully.' });
      formRef.current?.reset();
    } catch (error) {
      console.error('EmailJS contact submission failed.', {
        status: error?.status,
        message: error?.text || error?.message,
      });
      setStatus({
        type: 'error',
        message: 'Email delivery is not configured yet. Connect with me on GitHub or LinkedIn.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-inner contact-grid">
        <Reveal className="contact-intro">
          <p className="eyebrow">05 / Contact</p>
          <h2 className="section-title">
            Let&apos;s make
            <br />
            <span>something smart.</span>
          </h2>
          <p className="lead-copy">
            Have a project, an idea, or a role that needs full-stack and generative AI thinking?
            I would love to hear about it.
          </p>

          <div className="contact-meta">
            <span>
              <MapPin size={16} strokeWidth={1.6} /> TAMIL NADU, INDIA
            </span>
            <span>
              <Mail size={16} strokeWidth={1.6} /> OPEN FOR COLLABORATIONS
            </span>
          </div>

          <div className="contact-socials">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              <FolderGit2 size={17} strokeWidth={1.6} />
              GitHub
              <ArrowUpRight size={15} />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
              <Globe2 size={17} strokeWidth={1.6} />
              LinkedIn
              <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="contact-form" ref={formRef} onSubmit={sendEmail}>
            <div className="form-row">
              <label>
                <span>Your name</span>
                <input type="text" name="name" placeholder="Sudhakar V" required />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
            </div>

            <label>
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                placeholder="Project / Role / Collaboration"
                required
              />
            </label>

            <label>
              <span>Message</span>
              <textarea
                name="message"
                rows="6"
                placeholder="Tell me what you are building..."
                required
              />
            </label>

            {status.message && (
              <p className={`form-status ${status.type}`} role="status">
                {status.message}
              </p>
            )}

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send message'}
              {!isSubmitting && <Send size={16} strokeWidth={1.7} />}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
