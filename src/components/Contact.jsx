import { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const formRef = useRef(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('loading');

    // mailto fallback – opens default email client
    try {
      const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      )}`;
      window.location.href = mailtoLink;
      setTimeout(() => {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      }, 1000);
    } catch {
      setStatus('error');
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
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <CheckCircle size={48} className="text-green-500" />
                  <h3 className="font-display font-bold text-xl text-text-primary">Message Sent!</h3>
                  <p className="text-text-muted text-sm">Your email client should have opened. If not, email me directly at {personalInfo.email}.</p>
                  <button onClick={() => setStatus('idle')} className="btn-primary mt-2">
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-text-secondary mb-1.5">Full Name</label>
                      <input name="name" value={form.name} onChange={handleChange} className={inputClass('name')} placeholder="Your name" />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-text-secondary mb-1.5">Email Address</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} className={inputClass('email')} placeholder="your@email.com" />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5">Subject</label>
                    <input name="subject" value={form.subject} onChange={handleChange} className={inputClass('subject')} placeholder="Project inquiry, job opportunity…" />
                    {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      className={`${inputClass('message')} resize-none`}
                      placeholder="Tell me about your project or opportunity…"
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3">
                      <AlertCircle size={16} />
                      Something went wrong. Please email me directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full justify-center"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader size={16} className="animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

