import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useToast } from '../../../hooks/useToast.js';
import { Tilt3DCard, MotionReveal } from '../../../components/common/Motion3D.jsx';
import BotProtectionField from '../../../components/common/BotProtectionField.jsx';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    topic: 'General Inquiry',
    message: '',
    consent: false,
    website: '',
  });
  const [captchaToken, setCaptchaToken] = useState('');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const { success, error: toastError } = useToast();

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please provide your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please provide a valid work email.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please provide a message with at least 10 characters.';
    }
    if (!formData.consent) {
      errs.consent = 'Please consent to our Privacy Policy to submit your inquiry.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.website) return;
    if (!validate()) {
      toastError('Please correct the errors in the form.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      success('Thank you! Your message has been sent to our support team.');
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      topic: 'General Inquiry',
      message: '',
      consent: false,
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const contactFaqs = [
    {
      q: 'How fast will our team receive a response?',
      a: 'Our support team reviews inquiries during standard business hours (Monday to Friday, 9:00 AM – 6:00 PM EST) and aims to respond within one business day.',
    },
    {
      q: 'Can we schedule a live walkthrough of the platform?',
      a: 'Yes! Select "Enterprise Sales & Demo" in the contact form and share your preferred schedule.',
    },
    {
      q: 'Can EmployeeHub be tested offline before connecting MongoDB?',
      a: 'Yes, you can toggle Demo Mode directly on the Sign In or Sign Up pages to explore every workflow locally in your browser.',
    },
    {
      q: 'How do I request deletion of my contact or account data?',
      a: 'You can delete your account in Settings or submit a request anytime on our Data Deletion page.',
    },
  ];

  return (
    <div className="landing-page">
      {/* 1. HERO SECTION */}
      <section className="landing-hero" style={{ paddingBottom: '3rem' }}>
        <div className="landing-container">
          <MotionReveal variant="pop">
            <div className="landing-badge" id="contact-badge">
              <Sparkles size={15} aria-hidden="true" />
              <span>Support &amp; Inquiries</span>
            </div>

            <h1 className="landing-hero-title">
              We&apos;d Love to <span>Hear From You</span>
            </h1>

            <p className="landing-hero-subtitle">
              Have questions about employee management workflows, technical setup, or privacy? Send us a message below.
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* 2. MAIN CONTACT SECTION */}
      <section className="landing-section" style={{ paddingTop: '0' }}>
        <div className="landing-container">
          <div className="contact-grid">
            {/* Left: 3D Contact Info Cards */}
            <div className="contact-info-cards">
              <MotionReveal variant="left">
                <Tilt3DCard className="contact-card" maxTilt={6}>
                  <div className="contact-card-icon">
                    <Mail size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="contact-card-title">Email Us Directly</h2>
                    <p className="contact-card-text">
                      General support &amp; inquiries:
                      <br />
                      <strong style={{ color: 'var(--ws-accent)' }}>support@employeehub.io</strong>
                    </p>
                  </div>
                </Tilt3DCard>
              </MotionReveal>

              <MotionReveal variant="left" delay={70}>
                <Tilt3DCard className="contact-card" maxTilt={6}>
                  <div className="contact-card-icon">
                    <Phone size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="contact-card-title">Call Us</h2>
                    <p className="contact-card-text">
                      Toll-free (North America):
                      <br />
                      <strong style={{ color: 'var(--ws-text)' }}>+1 (800) 555-0199</strong>
                    </p>
                  </div>
                </Tilt3DCard>
              </MotionReveal>

              <MotionReveal variant="left" delay={140}>
                <Tilt3DCard className="contact-card" maxTilt={6}>
                  <div className="contact-card-icon">
                    <MapPin size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="contact-card-title">Office Address</h2>
                    <p className="contact-card-text">
                      EmployeeHub Technologies
                      <br />
                      100 Market Street, Suite 400
                      <br />
                      San Francisco, CA 94105, USA
                    </p>
                  </div>
                </Tilt3DCard>
              </MotionReveal>

              <MotionReveal variant="left" delay={210}>
                <Tilt3DCard className="contact-card" maxTilt={6}>
                  <div className="contact-card-icon">
                    <Clock size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="contact-card-title">Operating Hours</h2>
                    <p className="contact-card-text">
                      Support Team: Mon – Fri, 9:00 AM – 6:00 PM EST
                      <br />
                      Typical Response: Within 1 business day
                    </p>
                  </div>
                </Tilt3DCard>
              </MotionReveal>

              <MotionReveal variant="left" delay={280}>
                <div
                  style={{
                    background: 'var(--ws-badge-bg)',
                    border: '1px solid var(--ws-border-strong)',
                    borderRadius: '18px',
                    padding: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                  }}
                >
                  <ShieldCheck size={28} color="var(--ws-accent)" aria-hidden="true" />
                  <div style={{ fontSize: '0.85rem', color: 'var(--ws-text-secondary)' }}>
                    <strong style={{ color: 'var(--ws-text)', display: 'block', marginBottom: '0.15rem' }}>
                      Privacy &amp; Data Requests
                    </strong>
                    Need to delete your data or manage email preferences? Visit our{' '}
                    <Link to="/data-deletion" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 700 }}>
                      Data Deletion
                    </Link>{' '}
                    page.
                  </div>
                </div>
              </MotionReveal>
            </div>

            {/* Right: 3D Contact Form Card */}
            <MotionReveal variant="pop" delay={90}>
              <div className="contact-form-card" id="contact-form-container">
                {isSubmitted ? (
                  <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: 'rgba(16, 185, 129, 0.16)',
                        color: '#10b981',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <CheckCircle2 size={36} aria-hidden="true" />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--ws-text)', marginBottom: '0.5rem' }}>
                      Message Received!
                    </h2>
                    <p style={{ color: 'var(--ws-text-muted)', fontSize: '0.95rem', lineHeight: '1.6', maxWidth: '420px', margin: '0 auto 1.75rem' }}>
                      Thank you, <strong>{formData.name}</strong>. Your inquiry has been recorded for{' '}
                      <strong style={{ color: 'var(--ws-accent)' }}>{formData.email}</strong>. We aim to respond within
                      one business day.
                    </p>
                    <button type="button" onClick={handleReset} className="btn-3d-secondary">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--ws-text)', marginBottom: '0.35rem' }}>
                        Send Us a Message
                      </h2>
                      <p style={{ fontSize: '0.88rem', color: 'var(--ws-text-muted)' }}>
                        Fill out the form below and an EmployeeHub specialist will get in touch shortly.
                      </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.15rem' }}>
                      <div>
                        <label
                          htmlFor="contact-name"
                          style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ws-text-secondary)', marginBottom: '0.4rem' }}
                        >
                          Your Full Name <span style={{ color: '#ef4444' }}>*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Alex Rivera"
                          className="ws-input"
                          style={{ borderColor: errors.name ? '#ef4444' : undefined }}
                        />
                        {errors.name && <span style={{ color: '#ef4444', fontSize: '0.775rem', marginTop: '0.25rem', display: 'block' }}>{errors.name}</span>}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ws-text-secondary)', marginBottom: '0.4rem' }}
                        >
                          Work Email <span style={{ color: '#ef4444' }}>*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          className="ws-input"
                          style={{ borderColor: errors.email ? '#ef4444' : undefined }}
                        />
                        {errors.email && <span style={{ color: '#ef4444', fontSize: '0.775rem', marginTop: '0.25rem', display: 'block' }}>{errors.email}</span>}
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.15rem' }}>
                      <div>
                        <label
                          htmlFor="contact-company"
                          style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ws-text-secondary)', marginBottom: '0.4rem' }}
                        >
                          Company Name (Optional)
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="e.g. Acme Tech"
                          className="ws-input"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ws-text-secondary)', marginBottom: '0.4rem' }}
                        >
                          Inquiry Topic
                        </label>
                        <select
                          id="contact-topic"
                          name="topic"
                          value={formData.topic}
                          onChange={handleChange}
                          className="ws-input"
                        >
                          <option value="General Inquiry">General Questions</option>
                          <option value="Enterprise Sales">Enterprise Sales &amp; Demo</option>
                          <option value="Technical Support">Technical Support</option>
                          <option value="Role Permissions">Role-Based Security Setup</option>
                          <option value="Partnership">Partnership &amp; Integration</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ marginBottom: '1.25rem' }}>
                      <label
                        htmlFor="contact-message"
                        style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ws-text-secondary)', marginBottom: '0.4rem' }}
                      >
                        How can we help? <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your team size, workflow requirements, or questions..."
                        className="ws-input"
                        style={{ resize: 'vertical', borderColor: errors.message ? '#ef4444' : undefined }}
                      />
                      {errors.message && (
                        <span style={{ color: '#ef4444', fontSize: '0.775rem', marginTop: '0.25rem', display: 'block' }}>
                          {errors.message}
                        </span>
                      )}
                    </div>

                    <div style={{ marginBottom: '1.35rem' }}>
                      <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', cursor: 'pointer', fontSize: '0.84rem', color: 'var(--ws-text-secondary)' }}>
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleChange}
                          style={{ marginTop: '0.2rem', width: '16px', height: '16px', flexShrink: 0 }}
                        />
                        <span>
                          I consent to EmployeeHub processing this inquiry in accordance with the{' '}
                          <Link to="/privacy-policy" style={{ color: 'var(--ws-accent)', textDecoration: 'underline', fontWeight: 600 }}>
                            Privacy Policy
                          </Link>
                          . We only collect the details needed to respond (data minimization).
                        </span>
                      </label>
                      {errors.consent && (
                        <span style={{ color: '#ef4444', fontSize: '0.775rem', marginTop: '0.3rem', display: 'block' }}>
                          {errors.consent}
                        </span>
                      )}
                    </div>

                    <BotProtectionField
                      honeypotValue={formData.website}
                      onHoneypotChange={handleChange}
                      onCaptchaToken={setCaptchaToken}
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-3d-primary"
                      id="contact-submit-btn"
                      style={{ width: '100%' }}
                    >
                      {isSubmitting ? (
                        <span>Sending Message...</span>
                      ) : (
                        <>
                          <Send size={16} aria-hidden="true" />
                          <span>Submit Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 3. FREQUENTLY ASKED QUESTIONS */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <MotionReveal>
            <div className="landing-section-header">
              <div className="landing-section-badge">Common Questions</div>
              <h2 className="landing-section-title">Support &amp; Implementation FAQs</h2>
              <p className="landing-section-desc">
                Quick answers to frequently asked questions regarding setup, demo mode, and data privacy.
              </p>
            </div>
          </MotionReveal>

          <div className="faq-container">
            {contactFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp size={20} color="var(--ws-accent)" aria-hidden="true" />
                    ) : (
                      <ChevronDown size={20} color="var(--ws-text-muted)" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && <div className="faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
