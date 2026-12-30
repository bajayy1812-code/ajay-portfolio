import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const emptyForm = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const sending = useRef(false);
  const requestId = useRef(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleChange = (e) => {
    requestId.current = null;
    setFeedback(null);
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending.current) return;
    const nextErrors = validate();
    setErrors(nextErrors);
    setFeedback(null);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    sending.current = true;
    setPending(true);
    try {
      requestId.current ??= crypto.randomUUID();
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, requestId: requestId.current }),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json();
      if (!response.ok || result.sent !== true) {
        setFeedback({ error: true, text: result.error || 'Could not send your message. Please try again.' });
        return;
      }
      requestId.current = null;
      setForm(emptyForm);
      setFeedback({ error: false, text: 'Message sent. Thanks for getting in touch.' });
    } catch {
      setFeedback({ error: true, text: 'Could not confirm that your message was sent. Please try again.' });
    } finally {
      sending.current = false;
      setPending(false);
    }
  };

  const inputClass = (field) =>
    `w-full bg-cream rounded-xl border px-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 transition-all duration-200 ${
      errors[field]
        ? 'border-red-400 focus:ring-red-200'
        : 'border-warm-gray focus:border-accent focus:ring-accent/20'
    }`;

  return (
    <section id="contact" className="py-16 sm:py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        {/* Header */}
        <div className="reveal text-center mb-10 sm:mb-16">
          <div className="section-label mb-4">Get in Touch</div>
          <h2 className="section-title max-w-2xl mx-auto">
            Have a project or opportunity?{' '}
            <span className="text-accent">Let's connect.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="reveal lg:col-span-2 space-y-6">
            {[
              { icon: <Mail size={18} />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: <Phone size={18} />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              { icon: <MapPin size={18} />, label: 'Location', value: personalInfo.locationShort, href: null },
            ].map((item, i) => (
              <div key={i} className="card flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-text-muted font-medium mb-0.5">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-medium text-text-primary hover:text-accent transition-colors break-all">
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-sm font-medium text-text-primary">{item.value}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Quick note */}
            <div className="card bg-accent/5 border-accent/20">
              <p className="text-sm text-text-secondary leading-relaxed">
                I'm open to full-time roles, freelance projects and internship opportunities.
                Based in Coimbatore, also open to Chennai opportunities.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="reveal lg:col-span-3" style={{ transitionDelay: '0.1s' }}>
            <div className="card">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-text-secondary mb-1.5">Full Name</label>
                    <input id="contact-name" name="name" maxLength={100} disabled={pending} autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} value={form.name} onChange={handleChange} className={inputClass('name')} placeholder="Your name" />
                    {errors.name && <p id="contact-name-error" className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-text-secondary mb-1.5">Email Address</label>
                    <input id="contact-email" name="email" maxLength={254} disabled={pending} autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} type="email" value={form.email} onChange={handleChange} className={inputClass('email')} placeholder="your@email.com" />
                    {errors.email && <p id="contact-email-error" className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-text-secondary mb-1.5">Subject</label>
                  <input id="contact-subject" name="subject" maxLength={150} disabled={pending} required aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} value={form.subject} onChange={handleChange} className={inputClass('subject')} placeholder="Project inquiry, job opportunity…" />
                  {errors.subject && <p id="contact-subject-error" className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-text-secondary mb-1.5">Message</label>
                  <textarea
                    id="contact-message" name="message" maxLength={4000} disabled={pending} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined}
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    className={`${inputClass('message')} resize-none`}
                    placeholder="Tell me about your project or opportunity…"
                  />
                  {errors.message && <p id="contact-message-error" className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <div hidden>
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
                </div>
                <button type="submit" disabled={pending} className="btn-primary w-full justify-center disabled:opacity-60">
                  {pending ? 'Sending…' : 'Send Message'} <Send size={16} />
                </button>
                <p role="status" className={feedback?.error ? 'text-sm text-red-700' : 'text-sm text-text-secondary'}>
                  {feedback?.text}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
