import { Mail, Phone, MapPin, ExternalLink, ArrowDown, ChevronRight, Download } from 'lucide-react';

export default function Page() {
  return (
    <div style={{ background: 'var(--surface)' }}>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="max-w-[1140px] mx-auto flex items-center justify-between px-6 lg:px-10 h-16">
          <span style={{ fontFamily: 'Manrope', fontSize: 14, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text)' }}>
            Shangamithira
          </span>
          <div className="flex items-center gap-8">
            {['Experience', 'Education', 'Expertise', 'Contact'].map(s => (
              <a key={s} href={`#${s.toLowerCase()}`} className="hidden md:block transition-colors hover:text-[var(--primary)]" style={{ fontFamily: 'Work Sans', fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>{s}</a>
            ))}
            <a href="mailto:shangaashok01@gmail.com" className="btn-gradient text-white px-5 py-2 rounded-md text-[13px] font-semibold hover:brightness-110 transition-all" style={{ fontFamily: 'Work Sans' }}>
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="fade-up px-6 lg:px-10" style={{ paddingTop: 140, paddingBottom: 80 }}>
        <div className="max-w-[1140px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end gap-12 lg:gap-20">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full" style={{ background: '#22c55e' }} />
                <span style={{ fontFamily: 'Work Sans', fontSize: 12, fontWeight: 600, color: 'var(--teal)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Available for New Roles</span>
              </div>

              <h1 style={{ fontFamily: 'Manrope', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: 20 }}>
                The Architect of<br />
                <span style={{ color: 'var(--accent)' }}>Strategic Growth.</span>
              </h1>

              <p style={{ fontSize: 17, color: 'var(--text-light)', lineHeight: 1.7, maxWidth: 520, marginBottom: 32 }}>
                Pre-Sales Consultant turning complex enterprise solutions into closed deals. I build GTM strategies, run discovery, craft proposals, and deliver demos that convert — backed by an IIM Indore MBA.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <a href="#experience" className="btn-gradient text-white px-6 py-3 rounded-md text-[14px] font-semibold hover:brightness-110 transition-all flex items-center gap-2" style={{ fontFamily: 'Work Sans' }}>
                  View Experience <ChevronRight size={16} />
                </a>
                <a href="#contact" className="px-6 py-3 rounded-md text-[14px] font-medium transition-all hover:bg-[var(--surface-low)]" style={{ fontFamily: 'Work Sans', color: 'var(--text-muted)' }}>
                  Get in Touch
                </a>
              </div>

              {/* Metric chips */}
              <div className="flex flex-wrap gap-2">
                {['₹2Cr+ Pipeline', 'INR 1.33Cr Deal Closed', '20+ Leads Gen', '3+ Channel Partners'].map(m => (
                  <span key={m} className="metric-chip text-[12px] font-semibold px-3 py-1.5 rounded-md" style={{ fontFamily: 'Work Sans' }}>{m}</span>
                ))}
              </div>
            </div>

            {/* Right — Career path */}
            <div className="lg:w-[320px] flex-shrink-0">
              <div className="rounded-lg p-6 warm-shadow" style={{ background: 'var(--card)' }}>
                <p style={{ fontFamily: 'Manrope', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>Career Path</p>
                {[
                  { co: 'Algoworks', role: 'Pre-Sales Consultant', period: 'Dec 2025 — Present', current: true },
                  { co: 'Polestar Analytics', role: 'Consultant — Sales', period: 'Aug 2024 — Oct 2025', current: false },
                  { co: 'OfBusiness', role: 'MBA Intern — Strategy', period: 'Apr — Jun 2023', current: false },
                ].map((c, i) => (
                  <div key={c.co} className="flex gap-3 mb-5 last:mb-0">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: c.current ? 'var(--accent)' : 'var(--outline)', marginTop: 4 }} />
                      {i < 2 && <div className="w-px flex-1 mt-1" style={{ background: 'var(--outline)' }} />}
                    </div>
                    <div>
                      <p style={{ fontFamily: 'Manrope', fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{c.co}</p>
                      <p style={{ fontSize: 13, fontWeight: 500, color: c.current ? 'var(--primary)' : 'var(--text-light)' }}>{c.role}</p>
                      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{c.period}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-lg p-5" style={{ background: 'var(--surface-low)' }}>
                <p style={{ fontFamily: 'Manrope', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 10 }}>Education</p>
                <p style={{ fontFamily: 'Manrope', fontSize: 14, fontWeight: 700 }}>IIM Indore</p>
                <p style={{ fontSize: 12, color: 'var(--text-light)' }}>MBA — General Management</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>Also: Ecole de Management Normandie, France</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="px-6 lg:px-10" style={{ paddingTop: 80, paddingBottom: 80, background: 'var(--surface-low)' }}>
        <div className="max-w-[1140px] mx-auto">
          <Label>Professional Experience</Label>
          <SectionTitle>Where I&apos;ve driven results</SectionTitle>

          <div className="flex flex-col gap-6">
            {[
              {
                co: 'Algoworks', role: 'Pre-Sales Consultant', period: 'December 2025 — Present', location: 'India', current: true,
                bullets: [
                  'Driving pre-sales across enterprise accounts — qualifying leads, discovery calls, and crafting tailored solution proposals',
                  'Building and delivering technical demos and PoCs aligned to client business outcomes',
                  'Collaborating with sales, product, and engineering teams on winning proposals and RFP/RFI responses',
                  'Identifying upsell and cross-sell opportunities to grow pipeline within existing and new accounts',
                  'Providing market intelligence, competitive analysis, and client feedback for GTM execution',
                ],
              },
              {
                co: 'Polestar Analytics', role: 'Consultant — Sales & Marketing', period: 'August 2024 — October 2025', location: 'Delhi NCR',
                badge: 'Enterprise Sales Excellence',
                bullets: [
                  'Managed full-cycle sales for analytics initiatives in BFSI, CPG, and Retail — created qualified pipeline worth ₹2 Cr+',
                  'Secured an INR 1.33 Cr Anaplan support project for a luxury athleisure retail brand',
                  'Closed an INR 2.3 Cr carry plan management project for a leading private equity firm',
                  'Delivered 10+ tailored demos & PoCs — Power BI dashboards, data platforms, Generative AI use cases',
                  'Created marketing collateral, custom demos, and client-specific case studies',
                ],
              },
              {
                co: 'OfBusiness (OFB Tech)', role: 'MBA Summer Intern — Marketing Research & Strategy', period: 'April — June 2023', location: 'Chennai',
                bullets: [
                  'Built B2B GTM strategy with P&L ownership, building 3+ channel & vendor partnerships',
                  'Pioneered dual-channel strategies synergizing digital and physical for 30% greater impact & reach',
                  'Negotiated with 10+ agencies, secured deal with 20% price reduction through comparative analysis',
                ],
              },
              {
                co: 'Masai School / Nolan Edutech', role: 'Intern — B2B Partnerships', period: 'May — July 2022', location: 'Bengaluru',
                bullets: [
                  'Generated 20+ leads & assisted client acquisition for 800+ student database',
                  'Identified 3k+ prospects charting hiring demand for partnerships with startups & unicorns',
                ],
              },
              {
                co: 'Cipherschools', role: 'Intern — Founder\'s Office — HR Ops', period: 'Feb — Apr 2022', location: 'Remote',
                bullets: [
                  'Spearheaded digital promotions of 10+ tech courses to 4k+ students',
                  'Talent Acquisition for 5 roles across 2 domains; partnered with 3+ content creators',
                ],
              },
            ].map(exp => (
              <div key={exp.co} className="rounded-lg p-6 lg:p-8 warm-shadow" style={{ background: 'var(--card)' }}>
                <div className="flex flex-col lg:flex-row gap-4 lg:gap-12">
                  <div className="lg:w-[240px] flex-shrink-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 style={{ fontFamily: 'Manrope', fontSize: 18, fontWeight: 700 }}>{exp.co}</h3>
                      {exp.current && <span className="w-2 h-2 rounded-full" style={{ background: '#22c55e' }} />}
                    </div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--primary)' }}>{exp.role}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{exp.period}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{exp.location}</p>
                    {exp.badge && <span className="inline-block mt-3 text-[11px] font-semibold px-2.5 py-1 rounded" style={{ background: '#FEF3C7', color: '#92400E' }}>{exp.badge}</span>}
                  </div>
                  <ul className="flex-1 flex flex-col gap-2.5">
                    {exp.bullets.map(b => (
                      <li key={b} className="flex items-start gap-3" style={{ fontSize: 14, color: 'var(--text-light)', lineHeight: 1.65 }}>
                        <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--accent)' }} />{b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="px-6 lg:px-10" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <div className="max-w-[1140px] mx-auto">
          <Label>Education</Label>
          <SectionTitle>Academic background</SectionTitle>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {[
              { degree: 'MBA — General Management', school: 'IIM Indore', period: 'Jul 2022 — Apr 2024', focus: 'Strategy, Marketing, OB, Research',
                highlights: ['International Student Exchange Committee — ~INR 1 Crore+', 'i5 Summit — 1200+ attendees, 60+ startups', '1st/10 teams in Markstrat — 195% stock growth'] },
              { degree: 'BIM — International Management', school: 'Ecole de Management Normandie, France', period: 'Sep 2021 — Jan 2022', focus: 'Law, Marketing, Trade, Logistics',
                highlights: ['Top 5% of 130+ batch', 'A grade in International Business Law'] },
              { degree: 'BA — Foundations in Management', school: 'IIM Indore', period: 'Aug 2019 — Apr 2022', focus: 'Economics, Statistics, Politics',
                highlights: ['A+ in Sociology II', 'National Finalist — IIMINENCE 2.0 HR Conclave'] },
            ].map(edu => (
              <div key={edu.degree} className="rounded-lg p-6 warm-shadow" style={{ background: 'var(--card)' }}>
                <p style={{ fontFamily: 'Manrope', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{edu.degree}</p>
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>{edu.school}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, marginBottom: 12 }}>{edu.period} · {edu.focus}</p>
                <ul className="flex flex-col gap-1.5">
                  {edu.highlights.map(h => (
                    <li key={h} className="flex items-start gap-2" style={{ fontSize: 12, color: 'var(--text-light)', lineHeight: 1.5 }}>
                      <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--accent)' }} />{h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="px-6 lg:px-10" style={{ paddingTop: 80, paddingBottom: 80, background: 'var(--surface-low)' }}>
        <div className="max-w-[1140px] mx-auto">
          <Label>Expertise</Label>
          <SectionTitle>What I bring to the table</SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {[
              { title: 'Strategy & Planning', items: ['Strategic Planning & Forecasting', 'GTM Strategy', 'Business Model & Industry Analysis', 'Primary Research Design'], metric: '98%', metricLabel: 'Proposal Accuracy' },
              { title: 'Execution & Leadership', items: ['Cross-functional Leadership', 'Project Management', 'Design Thinking', 'Marketing Communication'], metric: '+40%', metricLabel: 'Win-Rate Impact' },
              { title: 'Analytics & Tools', items: ['Power BI · Tableau · SQL', 'R Studio · Spreadsheets', 'KPIs & Metrics', 'Office Suite & Google Workspace'], metric: '10+', metricLabel: 'Custom Demos' },
            ].map(cat => (
              <div key={cat.title} className="rounded-lg p-6 warm-shadow" style={{ background: 'var(--card)' }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 style={{ fontFamily: 'Manrope', fontSize: 15, fontWeight: 700 }}>{cat.title}</h3>
                  <div className="text-right">
                    <span className="metric-chip text-[13px] font-bold px-2 py-0.5 rounded">{cat.metric}</span>
                    <p style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>{cat.metricLabel}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  {cat.items.map(s => <span key={s} style={{ fontSize: 13, color: 'var(--text-light)' }}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <span style={{ fontFamily: 'Manrope', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginRight: 8 }}>Certifications:</span>
            {['Lean Practitioner', 'Content & Digital Marketing', 'Affiliate & Partnerships', 'Business Analysis'].map(c => (
              <span key={c} className="text-[12px] font-medium px-3 py-1.5 rounded" style={{ background: 'var(--accent-dim)', color: 'var(--primary)' }}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEERING */}
      <section className="px-6 lg:px-10" style={{ paddingTop: 60, paddingBottom: 80 }}>
        <div className="max-w-[1140px] mx-auto">
          <Label>Beyond Work</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { title: 'El-Amigo Initiative', role: 'Peer-Counsellor — Mental Health', period: 'Mar 2020 — Dec 2022', desc: 'Counselled & facilitated interaction of 150+ students through 5+ group events.' },
              { title: 'Child Rights and You NGO', role: 'Fundraising & CSR Research', period: 'Apr — Jun 2021', desc: 'Led team of 5, mobilized ₹10K+ for COVID relief; contributed to Resource Generation research.' },
            ].map(v => (
              <div key={v.title} className="rounded-lg p-5" style={{ background: 'var(--surface-low)' }}>
                <p style={{ fontFamily: 'Manrope', fontSize: 15, fontWeight: 700 }}>{v.title}</p>
                <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--primary)' }}>{v.role}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: '4px 0 8px' }}>{v.period}</p>
                <p style={{ fontSize: 13, color: 'var(--text-light)', lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 lg:px-10" style={{ paddingTop: 80, paddingBottom: 80, background: 'var(--text)' }}>
        <div className="max-w-[700px] mx-auto text-center">
          <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.025em', color: '#fff', marginBottom: 12 }}>
            Let&apos;s build something <span style={{ color: 'var(--accent)' }}>together.</span>
          </h2>
          <p style={{ fontSize: 16, color: '#8b7169', marginBottom: 32, lineHeight: 1.6 }}>
            Open to pre-sales, sales strategy, GTM, and consulting roles.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a href="mailto:shangaashok01@gmail.com" className="btn-gradient text-white flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold hover:brightness-110 transition-all">
              <Mail size={16} /> shangaashok01@gmail.com
            </a>
            <a href="tel:+918008161900" className="flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-medium" style={{ border: '1px solid #57423b', color: '#dec0b6' }}>
              <Phone size={16} /> +91 800 816 1900
            </a>
          </div>

          <div className="flex items-center justify-center gap-6" style={{ color: '#8b7169' }}>
            <a href="https://www.linkedin.com/in/shangamithira" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm hover:text-[var(--accent)] transition-colors">
              <ExternalLink size={14} /> LinkedIn
            </a>
            <span className="flex items-center gap-1.5 text-sm"><MapPin size={14} /> Bengaluru, India</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-5" style={{ background: 'var(--surface)' }}>
        <div className="max-w-[1140px] mx-auto flex items-center justify-between">
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'Manrope', fontWeight: 600 }}>SHANGAMITHIRA RANI ASHOK</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>2026</span>
        </div>
      </footer>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p style={{ fontFamily: 'Manrope', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: 8 }}>{children}</p>;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 style={{ fontFamily: 'Manrope', fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text)', marginBottom: 40 }}>{children}</h2>;
}
