import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Heart,
  ShieldCheck,
  Zap,
  Users,
  Award,
  Globe,
  UserPlus,
  Mail,
} from 'lucide-react';
import { Tilt3DCard, MotionReveal } from '../../../components/common/Motion3D.jsx';

export default function AboutUsPage() {
  const leadership = [
    {
      name: 'Sarah Jenkins',
      title: 'Co-Founder & CEO',
      bio: 'People Operations leader focused on scaling distributed teams with transparent workflows.',
      initials: 'SJ',
      bg: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    },
    {
      name: 'David Kim',
      title: 'Co-Founder & CTO',
      bio: 'Distributed systems architect focused on role-based security, auditability, and speed.',
      initials: 'DK',
      bg: 'linear-gradient(135deg, #06b6d4, #0284c7)',
    },
    {
      name: 'Elena Rostova',
      title: 'Head of People & Culture',
      bio: 'Workforce strategist advocating for clear HR policies, privacy by design, and fair growth.',
      initials: 'ER',
      bg: 'linear-gradient(135deg, #ec4899, #be185d)',
    },
    {
      name: 'Marcus Vance',
      title: 'VP of Product Experience',
      bio: 'Product designer dedicated to removing cognitive overhead and crafting responsive interfaces.',
      initials: 'MV',
      bg: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    },
  ];

  const milestones = [
    {
      year: '2023',
      title: 'The Prototype',
      desc: 'Built our initial employee directory to replace fragmented spreadsheets with a clean workspace.',
    },
    {
      year: '2024',
      title: 'RBAC & Activity Audits',
      desc: 'Launched granular role permissions (Admin, HR, Viewer), audit logging, and department trees.',
    },
    {
      year: '2025',
      title: 'Reporting & Analytics',
      desc: 'Expanded the platform with department headcount analytics, attendance tracking, and CSV exports.',
    },
    {
      year: '2026',
      title: 'Version 2.4 Launch',
      desc: 'Introduced Gen-Z 3D spatial UI, Light & Dark modes, offline demo mode, and privacy controls.',
    },
  ];

  const values = [
    {
      icon: Heart,
      bg: 'rgba(236, 72, 153, 0.15)',
      color: '#f472b6',
      title: 'People First',
      desc: 'Behind every employee record is a real person. We build workflows that save time and reduce friction.',
    },
    {
      icon: ShieldCheck,
      bg: 'rgba(16, 185, 129, 0.15)',
      color: '#34d399',
      title: 'Privacy & Security',
      desc: 'Strict role-based access, password hashing, data minimization, and clear audit logs at every step.',
    },
    {
      icon: Zap,
      bg: 'rgba(99, 102, 241, 0.15)',
      color: '#818cf8',
      title: 'Speed & Craftsmanship',
      desc: 'Crisp typography, responsive 3D micro-interactions, and clean layouts with zero clutter.',
    },
    {
      icon: Users,
      bg: 'rgba(245, 158, 11, 0.15)',
      color: '#fbbf24',
      title: 'Radical Transparency',
      desc: 'Clear audit histories, honest platform capabilities, and transparent privacy and cookie controls.',
    },
  ];

  return (
    <div className="landing-page">
      {/* 1. HERO SECTION */}
      <section className="landing-hero" style={{ paddingBottom: '3.5rem' }}>
        <div className="landing-container">
          <MotionReveal variant="pop">
            <div className="landing-badge" id="about-badge">
              <Sparkles size={15} aria-hidden="true" />
              <span>Our Mission &amp; Vision</span>
            </div>

            <h1 className="landing-hero-title">
              Empowering Modern Organizations to <span>Put People First</span>
            </h1>

            <p className="landing-hero-subtitle">
              Workforce operations shouldn&apos;t feel trapped in clunky legacy tools. EmployeeHub brings speed, clarity,
              and tactile design to modern teams.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/signup" className="btn-3d-primary">
                <UserPlus size={16} aria-hidden="true" />
                <span>Join EmployeeHub</span>
              </Link>
              <Link to="/contact" className="btn-3d-secondary">
                <Mail size={16} color="var(--ws-accent)" aria-hidden="true" />
                <span>Contact Our Team</span>
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 2. MISSION & VISION 3D SPLIT CARDS */}
      <section className="landing-section" style={{ paddingTop: '1rem' }}>
        <div className="landing-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem' }}>
            <MotionReveal variant="pop">
              <Tilt3DCard className="feature-card" style={{ padding: '2.35rem' }}>
                <div className="feature-icon-wrapper" style={{ background: 'rgba(99, 102, 241, 0.16)', color: 'var(--ws-accent)' }}>
                  <Award size={24} aria-hidden="true" />
                </div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--ws-text)', marginBottom: '0.75rem' }}>
                  Our Mission
                </h2>
                <p style={{ color: 'var(--ws-text-muted)', lineHeight: '1.65', fontSize: '0.96rem' }}>
                  Eliminate administrative friction for People Ops and engineering teams by delivering a fast, intuitive
                  system for managing employee lifecycles, departments, and activity audits.
                </p>
              </Tilt3DCard>
            </MotionReveal>

            <MotionReveal variant="pop" delay={90}>
              <Tilt3DCard className="feature-card" style={{ padding: '2.35rem' }}>
                <div className="feature-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.16)', color: '#10b981' }}>
                  <Globe size={24} aria-hidden="true" />
                </div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--ws-text)', marginBottom: '0.75rem' }}>
                  Our Vision
                </h2>
                <p style={{ color: 'var(--ws-text-muted)', lineHeight: '1.65', fontSize: '0.96rem' }}>
                  A workspace where companies of all sizes operate with clarity, protect personal data responsibly, and
                  give every team member an effortless experience.
                </p>
              </Tilt3DCard>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <MotionReveal>
            <div className="landing-section-header">
              <div className="landing-section-badge">Principles</div>
              <h2 className="landing-section-title">The Values That Guide Everything We Build</h2>
              <p className="landing-section-desc">
                From our backend architecture to our 3D motion UI, these core tenets define our product.
              </p>
            </div>
          </MotionReveal>

          <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <MotionReveal key={v.title} delay={idx * 70} variant="pop">
                  <Tilt3DCard className="feature-card">
                    <div className="feature-icon-wrapper" style={{ background: v.bg, color: v.color }}>
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3 className="feature-card-title">{v.title}</h3>
                    <p className="feature-card-desc">{v.desc}</p>
                  </Tilt3DCard>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PRODUCT JOURNEY TIMELINE */}
      <section className="landing-section">
        <div className="landing-container">
          <MotionReveal>
            <div className="landing-section-header">
              <div className="landing-section-badge">Our Journey</div>
              <h2 className="landing-section-title">Milestones Along the Way</h2>
              <p className="landing-section-desc">
                How EmployeeHub evolved from a focused directory prototype into a full-stack workforce suite.
              </p>
            </div>
          </MotionReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {milestones.map((m, idx) => (
              <MotionReveal key={m.year} delay={idx * 75} variant="up">
                <Tilt3DCard className="step-card" style={{ padding: '1.85rem' }}>
                  <div
                    style={{
                      fontSize: '1.85rem',
                      fontWeight: 800,
                      background: 'var(--ws-gradient-accent)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      marginBottom: '0.5rem',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {m.year}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--ws-text)', marginBottom: '0.4rem' }}>
                    {m.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ws-text-muted)', lineHeight: '1.6' }}>{m.desc}</p>
                </Tilt3DCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TEAM */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <MotionReveal>
            <div className="landing-section-header">
              <div className="landing-section-badge">Team</div>
              <h2 className="landing-section-title">Built by Specialists in People &amp; Software</h2>
              <p className="landing-section-desc">
                Meet the team shaping EmployeeHub&apos;s architecture, design, and user experience.
              </p>
            </div>
          </MotionReveal>

          <div className="team-grid">
            {leadership.map((member, idx) => (
              <MotionReveal key={member.name} delay={idx * 75} variant="pop">
                <Tilt3DCard className="team-card">
                  <div className="team-avatar" style={{ background: member.bg }} aria-hidden="true">
                    {member.initials}
                  </div>
                  <h3 className="team-name">{member.name}</h3>
                  <div className="team-title">{member.title}</div>
                  <p className="team-bio">{member.bio}</p>
                </Tilt3DCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="landing-section" style={{ paddingBottom: '5.5rem' }}>
        <div className="landing-container">
          <MotionReveal variant="pop">
            <Tilt3DCard maxTilt={2.5} scale={1.005} className="cta-banner-card">
              <h2 className="cta-banner-title">Build a Better Workplace With Us</h2>
              <p className="cta-banner-subtitle">
                Explore EmployeeHub in Demo Mode or create an account with zero hidden fees.
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  to="/signup"
                  className="btn-3d-secondary"
                  style={{ background: '#ffffff', color: '#3730a3', borderColor: '#ffffff' }}
                >
                  <UserPlus size={18} aria-hidden="true" />
                  <span>Get Started Free</span>
                </Link>
                <Link
                  to="/contact"
                  className="btn-3d-secondary"
                  style={{
                    background: 'rgba(255, 255, 255, 0.14)',
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.35)',
                  }}
                >
                  <Mail size={18} aria-hidden="true" />
                  <span>Contact Support</span>
                </Link>
              </div>
            </Tilt3DCard>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
