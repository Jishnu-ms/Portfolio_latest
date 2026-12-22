import { useState } from 'react';
import { FiArrowUpRight, FiCheckCircle, FiMail, FiGlobe } from 'react-icons/fi';
import { Socials } from './Socials';
import PaperPlane from './PaperPlane';
import './Contact.css';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [notice, setNotice] = useState('');
  const busy = status === 'submitting';

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!key) {
      setNotice('The form is offline. Please email me directly at jishnums830@gmail.com.');
      setStatus('error');
      return;
    }
    data.set('access_key', key);
    data.set('from_name', 'Jishnu Portfolio');
    data.set('subject', `Portfolio contact — ${data.get('subject')}`);
    setStatus('submitting');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', body: data, signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Delivery unsuccessful');
      form.reset();
      setStatus('success');
    } catch {
      setNotice('I couldn’t confirm delivery. Please try again or email me directly.');
      setStatus('error');
    } finally {
      clearTimeout(timeout);
    }
  }

  return (
    <section id="contact" className="block" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <div className="contact-copy reveal">
          <PaperPlane />
          <p className="eyebrow">Contact</p>
          <h2 className="heading" id="contact-title">Let’s talk.</h2>
          <p>Have a project in mind? I’m open to software roles, internships and collaborations. I’d love to hear what you’re building.</p>
          <a href="mailto:jishnums830@gmail.com"><FiMail /> jishnums830@gmail.com</a>
          <span><FiGlobe /> Available worldwide</span>
          <Socials />
        </div>
        <div className="form-wrap reveal" aria-live="polite">
          {status === 'success' ? (
            <div className="sent">
              <FiCheckCircle /><h3>Message sent</h3>
              <p>Thanks for reaching out. I’ll get back to you soon.</p>
              <button className="button ghost" onClick={() => setStatus('idle')}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="field-row">
                <label>Name<input name="name" autoComplete="name" required placeholder="Your name" disabled={busy} /></label>
                <label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" disabled={busy} /></label>
              </div>
              <label>Subject<input name="subject" required placeholder="What’s this about?" disabled={busy} /></label>
              <label>Message<textarea name="message" required rows="4" placeholder="Tell me a little more…" disabled={busy} /></label>
              {status === 'error' && <p role="alert">{notice}</p>}
              <button className="button primary" type="submit" disabled={busy}>
                {busy ? 'Sending…' : 'Send message'} <FiArrowUpRight />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
