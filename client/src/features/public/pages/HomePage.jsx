import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Users,
  Building2,
  ShieldCheck,
  Activity,
  FileSpreadsheet,
  Zap,
  ArrowRight,
  CheckCircle2,
  LogIn,
  UserPlus,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  Shield,
  Layers,
} from 'lucide-react';
import { Tilt3DCard, MotionReveal } from '../../../components/common/Motion3D.jsx';

export default function HomePage() {
  const [activeMockupTab, setActiveMockupTab] = useState('directory');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const sampleEmployees = [
    {
      id: 'EMP-101',
      name: 'Sarah Connor',
      role: 'Staff Software Engineer',
      dept: 'Engineering',
      status: 'Active',
      email: 's.connor@company.com',
      avatarBg: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    },
    {
      id: 'EMP-102',
      name: 'Marcus Vance',
      role: 'Product Design Lead',
      dept: 'Product',
      status: 'Active',
      email: 'm.vance@company.com',
      avatarBg: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    },
    {
      id: 'EMP-103',
      name: 'Elena Rostova',
      role: 'People Operations VP',
      dept: 'Human Resources',
      status: 'On Leave',
      email: 'e.rostova@company.com',
      avatarBg: 'linear-gradient(135deg, #ec4899, #db2777)',
    },
    {
      id: 'EMP-104',
      name: 'David Kim',
      role: 'Infrastructure Architect',
      dept: 'Engineering',
      status: 'Active',
      email: 'd.kim@company.com',
      avatarBg: 'linear-gradient(135deg, #06b6d4, #0891b2)',
    },
  ];

  const sampleDepartments = [
    { name: 'Engineering & Technology', head: 'David Kim', budget: '$1,450,000', members: 48, color: '#6366f1' },
    { name: 'Product Experience & UI/UX', head: 'Marcus Vance', budget: '$720,000', members: 22, color: '#8b5cf6' },
    { name: 'Human Resources & Talent', head: 'Elena Rostova', budget: '$480,000', members: 12, color: '#ec4899' },
    { name: 'Corporate Operations', head: 'Sarah Connor', budget: '$350,000', members: 9, color: '#10b981' },
  ];

  const sampleAuditLogs = [
    { action: 'ROLE_ELEVATION', details: 'Promoted Marcus Vance to Admin role', time: '2 mins ago', user: 'admin@company.com' },
    { action: 'EMPLOYEE_CREATED', details: 'Added new profile for Sarah Connor (#EMP-101)', time: '14 mins ago', user: 'hr@company.com' },
    { action: 'DEPARTMENT_UPDATED', details: 'Increased Engineering headcount budget by 12%', time: '1 hour ago', user: 'admin@company.com' },
    { action: 'SECURITY_LOGIN', details: 'Successful 2FA session verified', time: '2 hours ago', user: 'viewer@company.com' },
  ];

  const capabilityStats = [
    { value: '3 Tiers', label: 'Admin, HR & Viewer Roles' },
    { value: 'Real-Time', label: 'Activity & Audit Logging' },
    { value: 'CSV', label: 'Exportable Team Reports' },
    { value: 'Hybrid', label: 'Demo & Live API Support' },
  ];

  const features = [
    {
      icon: Users,
      color: '#818cf8',
      bg: 'rgba(99, 102, 241, 0.16)',
      title: 'Employee Directory',
      desc: 'Rich employee profiles, instant search, department filters, and contact cards with status histories.',
    },
    {
      icon: Building2,
      color: '#c084fc',
      bg: 'rgba(168, 85, 247, 0.16)',
      title: 'Department Architecture',
      desc: 'Organize company departments, assign department heads, monitor headcount allocations, and track budgets.',
    },
    {
      icon: ShieldCheck,
      color: '#34d399',
      bg: 'rgba(16, 185, 129, 0.16)',
      title: 'Role-Based Security',
      desc: 'Granular multi-tier permissions for Admins, HR Managers, and Viewers to protect workspace data.',
    },
    {
      icon: Activity,
      color: '#fbbf24',
      bg: 'rgba(245, 158, 11, 0.16)',
      title: 'Audit Trail',
      desc: 'Every creation, update, deletion, and role change is timestamped with actor details for clear accountability.',
    },
    {
      icon: FileSpreadsheet,
      color: '#60a5fa',
      bg: 'rgba(59, 130, 246, 0.16)',
      title: 'Reports & CSV Exports',
      desc: 'Generate real-time analytics summaries and downloadable CSV rosters for payroll and leadership review.',
    },
    {
      icon: Zap,
      color: '#f472b6',
      bg: 'rgba(236, 72, 153, 0.16)',
      title: 'Offline & Hybrid Mode',
      desc: 'Switch between local browser demo storage and the Express + MongoDB production API seamlessly.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Create Work Account',
      desc: 'Sign up with your work email and Gmail OTP verification or test immediately with Demo Mode.',
    },
    {
      num: '02',
      title: 'Organize Structure',
      desc: 'Set up company departments, assign team leads, configure budgets, and add employee profiles.',
    },
    {
      num: '03',
      title: 'Scale & Audit',
      desc: 'Manage leave approvals, track attendance, inspect audit logs, and export CSV reports.',
    },
  ];

  const useCases = [
    {
      title: 'HR & People Operations',
      desc: 'Maintain a centralized employee directory, track leave requests and attendance, and keep department rosters organized in one place.',
      initials: 'HR',
      roleTitle: 'HR Manager Role',
      roleSub: 'Directory & Department Workflows',
      bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    },
    {
      title: 'System Administrators',
      desc: 'Configure user roles (Admin, HR, Viewer), inspect activity logs for changes, and manage workspace security settings.',
      initials: 'AD',
      roleTitle: 'Admin Role',
      roleSub: 'Access Control & Audit Review',
      bg: 'linear-gradient(135deg, #10b981, #06b6d4)',
    },
    {
      title: 'Team Members & Leads',
      desc: 'Browse the read-only directory, view announcements, and manage personal profile and privacy settings with clear controls.',
      initials: 'VW',
      roleTitle: 'Viewer Role',
      roleSub: 'Read-Only Directory Access',
      bg: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    },
  ];

  const faqs = [
    {
      q: 'How does EmployeeHub simplify team and workforce management?',
      a: 'EmployeeHub provides a unified system where HR managers and administrators can track employee lifecycles, configure department hierarchies with budgets, enforce role-based security (Admin, HR, Viewer), and review audit histories.',
    },
    {
      q: 'Can I test the platform without setting up a backend database?',
      a: 'Yes! EmployeeHub includes an interactive offline Demo Mode that simulates full CRUD operations, role switching, and analytics directly in your browser. You can switch to the live MongoDB + Express API anytime.',
    },
    {
      q: 'What roles and permissions are supported?',
      a: 'The system natively supports three distinct security tiers: Admin (full configuration, user role management, and audit inspection), HR Manager (employee and department management, report exports), and Viewer (read-only directory browsing).',
    },
    {
      q: 'Can I export employee rosters and payroll reports?',
      a: 'Yes, the Reports feature allows administrators and HR managers to instantly export filtered employee data and organizational metrics into formatted CSV files.',
    },
  ];

  return (
    <div className="landing-page">
      {/* 1. 3D SPATIAL HERO SECTION */}
      <section className="landing-hero">
        <div className="landing-container">
          <MotionReveal variant="pop">
            <div className="landing-badge" id="hero-badge">
              <Sparkles size={15} aria-hidden="true" />
              <span>Gen-Z Spatial Workforce Suite &bull; v2.4</span>
            </div>

            <h1 className="landing-hero-title">
              Modern Employee Management, Built for <span>High-Velocity</span> Teams
            </h1>

            <p className="landing-hero-subtitle">
              Centralize your employee directory, organize department hierarchies, enforce granular role security, and
              track activity audits in one expressive, responsive platform.
            </p>

            <div className="landing-hero-actions">
              <Link to="/signup" className="btn-3d-primary" id="hero-cta-signup">
                <UserPlus size={18} aria-hidden="true" />
                <span>Get Started Free</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <Link to="/signin" className="btn-3d-secondary" id="hero-cta-signin">
                <LogIn size={18} color="var(--ws-accent)" aria-hidden="true" />
                <span>Live Demo / Sign In</span>
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="landing-trust-bar">
              <div className="landing-trust-item">
                <CheckCircle2 size={16} color="#10b981" aria-hidden="true" />
                <span>No Hidden Fees &bull; Free Demo Access</span>
              </div>
              <div className="landing-trust-item">
                <Shield size={16} color="var(--ws-accent)" aria-hidden="true" />
                <span>Role-Based Access Control</span>
              </div>
              <div className="landing-trust-item">
                <Zap size={16} color="#f59e0b" aria-hidden="true" />
                <span>Demo Storage &amp; Live API Ready</span>
              </div>
            </div>
          </MotionReveal>

          {/* INTERACTIVE 3D DASHBOARD SHOWCASE */}
          <MotionReveal variant="pop" delay={120}>
            <div className="mockup-3d-stage">
              <div className="floating-3d-chip top-left">
                <Layers size={15} color="var(--ws-accent)" aria-hidden="true" />
                <span>3D Workspace Ready</span>
              </div>
              <div className="floating-3d-chip bottom-right">
                <ShieldCheck size={15} color="#10b981" aria-hidden="true" />
                <span>2FA Gmail OTP Protected</span>
              </div>

              <Tilt3DCard maxTilt={3.5} scale={1.006} className="mockup-wrapper" id="live-dashboard-preview">
                <div className="mockup-header-bar">
                  <div className="mockup-dots" aria-hidden="true">
                    <span className="mockup-dot" style={{ backgroundColor: '#ef4444' }} />
                    <span className="mockup-dot" style={{ backgroundColor: '#f59e0b' }} />
                    <span className="mockup-dot" style={{ backgroundColor: '#10b981' }} />
                  </div>

                  {/* Tabs for switching mockup view */}
                  <div
                    role="tablist"
                    aria-label="Workspace preview tabs"
                    style={{
                      display: 'flex',
                      gap: '0.4rem',
                      background: 'var(--ws-bg-subtle)',
                      padding: '0.28rem',
                      borderRadius: '12px',
                      border: '1px solid var(--ws-border)',
                    }}
                  >
                    {[
                      { id: 'directory', label: 'Staff Directory' },
                      { id: 'departments', label: 'Departments' },
                      { id: 'audits', label: 'Audit Activity' },
                    ].map((tab) => {
                      const active = activeMockupTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveMockupTab(tab.id)}
                          style={{
                            border: 'none',
                            background: active ? 'linear-gradient(135deg, #6366f1, #4f46e5)' : 'transparent',
                            color: active ? '#ffffff' : 'var(--ws-text-muted)',
                            padding: '0.38rem 0.85rem',
                            borderRadius: '9px',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                          }}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ fontSize: '0.76rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700 }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                    Interactive Sample Preview
                  </div>
                </div>

                <div className="mockup-content">
                  {/* Tab 1: Directory Preview */}
                  {activeMockupTab === 'directory' && (
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '1rem',
                          flexWrap: 'wrap',
                          gap: '0.75rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <div
                            style={{
                              background: 'var(--ws-bg-subtle)',
                              border: '1px solid var(--ws-border)',
                              borderRadius: '10px',
                              padding: '0.4rem 0.75rem',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              fontSize: '0.825rem',
                              color: 'var(--ws-text-secondary)',
                            }}
                          >
                            <Search size={14} color="var(--ws-text-muted)" aria-hidden="true" />
                            <span>Filter by name, department, role...</span>
                          </div>
                          <div
                            style={{
                              background: 'var(--ws-bg-subtle)',
                              border: '1px solid var(--ws-border)',
                              borderRadius: '10px',
                              padding: '0.4rem 0.75rem',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                              fontSize: '0.825rem',
                              color: 'var(--ws-text-secondary)',
                            }}
                          >
                            <Filter size={14} color="var(--ws-text-muted)" aria-hidden="true" />
                            <span>All Departments</span>
                          </div>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--ws-text-muted)', fontWeight: 600 }}>
                          Showing 4 sample records
                        </span>
                      </div>

                      <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--ws-border)', color: 'var(--ws-text-muted)' }}>
                              <th style={{ padding: '0.65rem 0.85rem', fontWeight: 700 }}>Employee</th>
                              <th style={{ padding: '0.65rem 0.85rem', fontWeight: 700 }}>Role</th>
                              <th style={{ padding: '0.65rem 0.85rem', fontWeight: 700 }}>Department</th>
                              <th style={{ padding: '0.65rem 0.85rem', fontWeight: 700 }}>Status</th>
                              <th style={{ padding: '0.65rem 0.85rem', fontWeight: 700, textAlign: 'right' }}>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sampleEmployees.map((emp) => (
                              <tr key={emp.id} style={{ borderBottom: '1px solid var(--ws-border)' }}>
                                <td style={{ padding: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                  <div
                                    style={{
                                      width: '34px',
                                      height: '34px',
                                      borderRadius: '10px',
                                      background: emp.avatarBg,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      fontWeight: 800,
                                      color: '#fff',
                                      fontSize: '0.75rem',
                                      flexShrink: 0,
                                    }}
                                  >
                                    {emp.name.split(' ').map((n) => n[0]).join('')}
                                  </div>
                                  <div>
                                    <div style={{ fontWeight: 700, color: 'var(--ws-text)' }}>{emp.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--ws-text-muted)' }}>{emp.email}</div>
                                  </div>
                                </td>
                                <td style={{ padding: '0.85rem', color: 'var(--ws-text-secondary)' }}>{emp.role}</td>
                                <td style={{ padding: '0.85rem' }}>
                                  <span
                                    style={{
                                      padding: '0.22rem 0.65rem',
                                      borderRadius: '8px',
                                      backgroundColor: 'var(--ws-badge-bg)',
                                      color: 'var(--ws-badge-text)',
                                      fontSize: '0.75rem',
                                      fontWeight: 700,
                                    }}
                                  >
                                    {emp.dept}
                                  </span>
                                </td>
                                <td style={{ padding: '0.85rem' }}>
                                  <span
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.35rem',
                                      padding: '0.22rem 0.65rem',
                                      borderRadius: '9999px',
                                      fontSize: '0.75rem',
                                      fontWeight: 700,
                                      backgroundColor: emp.status === 'Active' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(245, 158, 11, 0.14)',
                                      color: emp.status === 'Active' ? '#10b981' : '#d97706',
                                    }}
                                  >
                                    <span
                                      style={{
                                        width: '6px',
                                        height: '6px',
                                        borderRadius: '50%',
                                        backgroundColor: emp.status === 'Active' ? '#10b981' : '#f59e0b',
                                      }}
                                    />
                                    {emp.status}
                                  </span>
                                </td>
                                <td style={{ padding: '0.85rem', textAlign: 'right' }}>
                                  <Link
                                    to="/signin"
                                    style={{
                                      fontSize: '0.78rem',
                                      color: 'var(--ws-accent)',
                                      fontWeight: 700,
                                      textDecoration: 'none',
                                    }}
                                  >
                                    View Details &rarr;
                                  </Link>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Tab 2: Departments Preview */}
                  {activeMockupTab === 'departments' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                      {sampleDepartments.map((dept, idx) => (
                        <div
                          key={idx}
                          style={{
                            background: 'var(--ws-bg-subtle)',
                            border: '1px solid var(--ws-border)',
                            borderRadius: '14px',
                            padding: '1.25rem',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <div style={{ fontWeight: 800, color: 'var(--ws-text)', fontSize: '0.95rem' }}>{dept.name}</div>
                            <Building2 size={16} color={dept.color} aria-hidden="true" />
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--ws-text-muted)', marginBottom: '0.75rem' }}>
                            Lead: <strong style={{ color: 'var(--ws-text-secondary)' }}>{dept.head}</strong>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', paddingTop: '0.5rem', borderTop: '1px solid var(--ws-border)' }}>
                            <span style={{ color: 'var(--ws-text-muted)' }}>Headcount: {dept.members} staff</span>
                            <span style={{ color: '#10b981', fontWeight: 700 }}>{dept.budget}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tab 3: Audit Activity Preview */}
                  {activeMockupTab === 'audits' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {sampleAuditLogs.map((log, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '0.85rem 1rem',
                            borderRadius: '12px',
                            background: 'var(--ws-bg-subtle)',
                            border: '1px solid var(--ws-border)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div
                              style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '9px',
                                backgroundColor: 'var(--ws-badge-bg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Activity size={14} color="var(--ws-accent)" aria-hidden="true" />
                            </div>
                            <div>
                              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--ws-text)' }}>{log.details}</div>
                              <div style={{ fontSize: '0.76rem', color: 'var(--ws-text-muted)' }}>Triggered by: {log.user}</div>
                            </div>
                          </div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--ws-text-muted)', whiteSpace: 'nowrap', fontWeight: 600 }}>{log.time}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Tilt3DCard>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 2. CAPABILITY HIGHLIGHTS 3D BENTO STRIP */}
      <section className="landing-stats-strip">
        <div className="landing-container">
          <div className="landing-stats-grid">
            {capabilityStats.map((stat, idx) => (
              <MotionReveal key={stat.value} delay={idx * 70} variant="pop">
                <Tilt3DCard className="stat-3d-tile" maxTilt={9}>
                  <div className="landing-stat-number">{stat.value}</div>
                  <div className="landing-stat-label">{stat.label}</div>
                </Tilt3DCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE FEATURES 3D BENTO SECTION */}
      <section className="landing-section" id="features">
        <div className="landing-container">
          <MotionReveal>
            <div className="landing-section-header">
              <div className="landing-section-badge">Platform Capabilities</div>
              <h2 className="landing-section-title">Everything You Need to Run Modern People Operations</h2>
              <p className="landing-section-desc">
                From employee lifecycle tracking to role-based audit trails, EmployeeHub brings clarity and speed to
                your everyday workflow.
              </p>
            </div>
          </MotionReveal>

          <div className="features-grid">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <MotionReveal key={f.title} delay={idx * 65} variant="pop">
                  <Tilt3DCard className="feature-card" maxTilt={7}>
                    <div className="feature-icon-wrapper" style={{ background: f.bg, color: f.color }}>
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3 className="feature-card-title">{f.title}</h3>
                    <p className="feature-card-desc">{f.desc}</p>
                  </Tilt3DCard>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <MotionReveal>
            <div className="landing-section-header">
              <div className="landing-section-badge">Fast &amp; Intuitive</div>
              <h2 className="landing-section-title">Get Started in Three Simple Steps</h2>
              <p className="landing-section-desc">
                Zero complicated configurations. Launch your team&apos;s workforce portal in minutes.
              </p>
            </div>
          </MotionReveal>

          <div className="steps-grid">
            {steps.map((s, idx) => (
              <MotionReveal key={s.num} delay={idx * 80} variant="up">
                <Tilt3DCard className="step-card" maxTilt={6}>
                  <div className="step-number">{s.num}</div>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-desc">{s.desc}</p>
                </Tilt3DCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BUILT FOR EVERY TEAM */}
      <section className="landing-section">
        <div className="landing-container">
          <MotionReveal>
            <div className="landing-section-header">
              <div className="landing-section-badge">Use Cases</div>
              <h2 className="landing-section-title">Designed for People Ops, Engineering &amp; Operations</h2>
              <p className="landing-section-desc">
                Practical workflows tailored to the teams that manage directories, permissions, and reporting.
              </p>
            </div>
          </MotionReveal>

          <div className="testimonials-grid">
            {useCases.map((uc, idx) => (
              <MotionReveal key={uc.title} delay={idx * 80} variant="pop">
                <Tilt3DCard className="testimonial-card" maxTilt={6}>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ws-text)', marginBottom: '0.65rem' }}>
                      {uc.title}
                    </h3>
                    <p className="testimonial-quote">{uc.desc}</p>
                  </div>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar" style={{ background: uc.bg }} aria-hidden="true">
                      {uc.initials}
                    </div>
                    <div>
                      <div className="testimonial-name">{uc.roleTitle}</div>
                      <div className="testimonial-role">{uc.roleSub}</div>
                    </div>
                  </div>
                </Tilt3DCard>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <MotionReveal>
            <div className="landing-section-header">
              <div className="landing-section-badge">Got Questions?</div>
              <h2 className="landing-section-title">Frequently Asked Questions</h2>
              <p className="landing-section-desc">
                Answers about security, demo mode, and platform capabilities.
              </p>
            </div>
          </MotionReveal>

          <div className="faq-container">
            {faqs.map((faq, idx) => {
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

          <div style={{ textAlign: 'center', marginTop: '2.5rem', color: 'var(--ws-text-muted)', fontSize: '0.94rem' }}>
            Still have questions?{' '}
            <Link to="/contact" style={{ color: 'var(--ws-accent)', fontWeight: 700, textDecoration: 'underline' }}>
              Contact our support team
            </Link>
          </div>
        </div>
      </section>

      {/* 7. 3D BOTTOM CTA BANNER */}
      <section className="landing-section" style={{ paddingTop: '3rem', paddingBottom: '5.5rem' }}>
        <div className="landing-container">
          <MotionReveal variant="pop">
            <Tilt3DCard maxTilt={2.5} scale={1.005} className="cta-banner-card">
              <h2 className="cta-banner-title">Ready to Upgrade Your Workplace Directory?</h2>
              <p className="cta-banner-subtitle">
                Start in offline demo mode or connect your backend API in seconds—completely free with zero hidden fees.
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  to="/signup"
                  className="btn-3d-secondary"
                  id="bottom-cta-signup"
                  style={{ background: '#ffffff', color: '#3730a3', borderColor: '#ffffff' }}
                >
                  <UserPlus size={18} aria-hidden="true" />
                  <span>Create Free Account</span>
                </Link>

                <Link
                  to="/signin"
                  className="btn-3d-secondary"
                  id="bottom-cta-signin"
                  style={{
                    background: 'rgba(255, 255, 255, 0.14)',
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.35)',
                  }}
                >
                  <LogIn size={18} aria-hidden="true" />
                  <span>Sign In to Dashboard</span>
                </Link>
              </div>
            </Tilt3DCard>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
