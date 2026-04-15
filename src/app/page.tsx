import { Mail, Phone, MapPin, ExternalLink, ChevronRight, Briefcase, GraduationCap, Award, Heart } from 'lucide-react';

const stats = [
  { value: '₹2 Cr+', label: 'Qualified Pipeline' },
  { value: 'INR 1.33 Cr', label: 'Largest Deal Closed' },
  { value: '20+', label: 'Leads Generated' },
  { value: '3+', label: 'Channel Partnerships' },
];

const experience = [
  {
    company: 'Algoworks', role: 'Pre-Sales Consultant', period: 'December 2025 — Present', location: 'India', type: 'Full-time',
    bullets: [
      'Driving pre-sales across enterprise accounts — qualifying leads, running discovery calls, and crafting tailored solution proposals',
      'Building and delivering technical demos and PoCs to prospective clients, showcasing platform capabilities aligned to business outcomes',
      'Collaborating with sales, product, and engineering teams to develop winning proposals and respond to RFPs/RFIs',
      'Identifying upsell and cross-sell opportunities within existing accounts and new prospects to grow pipeline',
      'Providing market intelligence, competitive analysis, and client feedback to product and marketing teams for GTM execution',
    ],
  },
  {
    company: 'Polestar Analytics', role: 'Consultant — Sales & Marketing', period: 'August 2024 — October 2025', location: 'Delhi NCR', type: 'Full-time',
    highlight: 'Enterprise Sales Excellence',
    bullets: [
      'Managed full-cycle sales for analytics and planning initiatives in BFSI, CPG, and Retail — created qualified pipeline worth ₹2 Cr+',
      'Secured an INR 1.33 Cr Anaplan support team project for a luxury athleisure retail brand, demonstrating trusted client relationships',
      'Closed an INR 2.3 Cr carry plan management project for a leading private equity firm, showcasing high-value deal expertise',
      'Delivered 10+ tailored demos & PoCs showcasing expertise in Power BI dashboards, data platforms, & Generative AI use cases',
      'Created marketing collateral & delivered custom demos, PoCs, and detailed client-specific case studies',
    ],
  },
  {
    company: 'OfBusiness (OFB Tech)', role: 'MBA Summer Intern — Marketing Research & Strategy', period: 'April 2023 — June 2023', location: 'Chennai', type: 'Internship',
    bullets: [
      'Built B2B GTM strategy with P&L ownership over marketing efforts, building 3+ channel & vendor partnerships',
      'Pioneered dual-channel marketing strategies, synergizing digital and physical efforts for 30% greater impact & reach',
      'Negotiated with 10+ advertising agencies, secured a deal with 20% price reduction through comparative analysis',
    ],
  },
  {
    company: 'Masai School / Nolan Edutech', role: 'Intern — B2B Ed-Tech Partnerships', period: 'May 2022 — July 2022', location: 'Bengaluru', type: 'Internship',
    bullets: [
      'Generated 20+ leads & assisted client acquisition for 800+ student database using Excel, Lusha & RocketReach',
      'Identified 3k+ prospects charting hiring demand for partnerships with startups & unicorns',
    ],
  },
  {
    company: 'Cipherschools', role: 'Intern — Founder\'s Office — HR Ops', period: 'February 2022 — April 2022', location: 'Remote', type: 'Internship',
    bullets: [
      'Spearheaded digital promotions of 10+ tech courses to 4k+ students using SendInBlue and SendGrid',
      'Performed Talent Acquisition for 5 roles across 2 domains; partnered with 3+ content creators',
    ],
  },
];

const education = [
  { degree: 'MBA — General Management', focus: 'Strategy, Marketing, OB, Research', school: 'Indian Institute of Management, Indore', period: 'Jul 2022 — Apr 2024',
    highlights: ['Senior Member, International Student Exchange Committee — managed ~INR 1 Crore+ transactions', 'Senior Member Marketing for i5 Entrepreneurial Summit — 1200+ attendees, 60+ startups', '1st of 10 teams — raised stock price 195% over 6 periods in Markstrat Simulation'] },
  { degree: 'Bachelors of International Management', focus: 'Law, Marketing, Trade, Logistics', school: 'Ecole de Management Normandie, Le Havre, France', period: 'Sep 2021 — Jan 2022',
    highlights: ['Top 5% of 130+ student batch — A grade in International Business Law'] },
  { degree: 'BA (Foundations in Management)', focus: 'Economics, Statistics, Politics & Society', school: 'Indian Institute of Management, Indore', period: 'Aug 2019 — Apr 2022',
    highlights: ['A+ in Sociology II', 'National Finalist in IIMINENCE 2.0 HR Conclave'] },
];

const skillGroups = [
  { title: 'Strategy & Planning', icon: '🎯', items: ['Strategic Planning & Forecasting', 'GTM Strategy', 'Business Model & Industry Analysis', 'Primary Research Design'] },
  { title: 'Execution & Leadership', icon: '⚡', items: ['Cross-functional Leadership', 'Project Management', 'Design Thinking', 'Marketing Communication'] },
  { title: 'Analytics & Tools', icon: '📊', items: ['Data Analysis — KPIs & Metrics', 'Power BI', 'Tableau (Intermediate)', 'SQL (Intermediate)', 'R Studio', 'Spreadsheets', 'Office Suite & Google Workspace'] },
];

const certs = ['Lean Practitioner', 'Content & Digital Marketing', 'Affiliate & Partnerships', 'Business Analysis using Spreadsheets'];

export default function Page() {
  return (
    <div>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-[1100px] mx-auto flex items-center justify-between px-6 h-14">
          <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)' }}>S<span style={{ fontWeight: 400 }}>hangamithira</span></span>
          <div className="flex items-center gap-6">
            {['Experience', 'Education', 'Skills', 'Contact'].map(s => (
              <a key={s} href={`#${s.toLowerCase()}`} className="hidden sm:block text-[13px] font-medium hover:text-[var(--blue)] transition-colors" style={{ color: 'var(--text-light)' }}>{s}</a>
            ))}
            <a href="mailto:shangaashok01@gmail.com" className="text-[13px] font-semibold px-4 py-2 rounded-lg hover:brightness-110 transition-all" style={{ background: 'var(--blue)', color: '#fff' }}>Contact Me</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="fade-up" style={{ background: 'var(--navy)', color: '#fff', paddingTop: 120, paddingBottom: 72 }}>
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-[13px] font-medium mb-3" style={{ color: 'var(--blue-light)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Pre-Sales · Strategy · Enterprise Sales</p>
              <h1 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 16 }}>Shangamithira<br />Rani Ashok</h1>
              <p style={{ fontSize: 17, color: '#94A3B8', lineHeight: 1.6, maxWidth: 520 }}>
                Pre-Sales Consultant at <strong style={{ color: '#fff' }}>Algoworks</strong>. Previously Consultant at <strong style={{ color: '#fff' }}>Polestar Analytics</strong>. MBA from <strong style={{ color: '#fff' }}>IIM Indore</strong>. I close high-value deals, build GTM strategies, and turn data into revenue.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="mailto:shangaashok01@gmail.com" className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold hover:brightness-110 transition-all" style={{ background: 'var(--blue)', color: '#fff' }}><Mail size={16} /> Get in Touch</a>
              <a href="#experience" className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium" style={{ border: '1px solid #334155', color: '#CBD5E1' }}>View Experience <ChevronRight size={16} /></a>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {stats.map(s => (
              <div key={s.label} className="rounded-xl p-4" style={{ background: 'var(--navy-light)', border: '1px solid #334155' }}>
                <p style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>{s.value}</p>
                <p style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="px-6" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <div className="max-w-[1100px] mx-auto">
          <SectionHeader icon={<Briefcase size={20} style={{ color: 'var(--blue)' }} />} label="Professional Experience" title="Where I've made impact" />
          {experience.map(exp => (
            <div key={exp.company} style={{ paddingTop: 28, paddingBottom: 28, borderBottom: '1px solid var(--border)' }}>
              <div className="flex flex-col lg:flex-row gap-4 lg:gap-12">
                <div className="lg:w-[260px] flex-shrink-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 style={{ fontSize: 18, fontWeight: 700 }}>{exp.company}</h3>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: exp.type === 'Full-time' ? 'var(--blue-dim)' : '#F1F5F9', color: exp.type === 'Full-time' ? 'var(--blue)' : 'var(--text-light)' }}>{exp.type}</span>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--blue)' }}>{exp.role}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{exp.period} · {exp.location}</p>
                  {exp.highlight && <p className="mt-2 text-[11px] font-semibold px-2.5 py-1 rounded-md inline-block" style={{ background: '#FEF3C7', color: '#92400E' }}>{exp.highlight}</p>}
                </div>
                <ul className="flex-1 flex flex-col gap-2.5">
                  {exp.bullets.map(b => (
                    <li key={b} className="flex items-start gap-2.5" style={{ fontSize: 14, color: 'var(--text-light)', lineHeight: 1.65 }}>
                      <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--blue)' }} />{b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="px-6" style={{ paddingTop: 80, paddingBottom: 80, background: 'var(--bg-alt)' }}>
        <div className="max-w-[1100px] mx-auto">
          <SectionHeader icon={<GraduationCap size={20} style={{ color: 'var(--blue)' }} />} label="Education" title="Academic background" />
          <div className="flex flex-col gap-6">
            {education.map(edu => (
              <div key={edu.degree} className="rounded-xl p-6" style={{ background: '#fff', border: '1px solid var(--border)' }}>
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-2 mb-3">
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 700 }}>{edu.degree}</h3>
                    <p style={{ fontSize: 13, color: 'var(--blue)', fontWeight: 600 }}>{edu.school}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{edu.focus}</p>
                  </div>
                  <span className="text-[12px] font-medium flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{edu.period}</span>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {edu.highlights.map(h => (
                    <li key={h} className="flex items-start gap-2" style={{ fontSize: 13, color: 'var(--text-light)', lineHeight: 1.6 }}>
                      <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--blue)' }} />{h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-6" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <div className="max-w-[1100px] mx-auto">
          <SectionHeader icon={<Award size={20} style={{ color: 'var(--blue)' }} />} label="Skills & Certifications" title="What I bring" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {skillGroups.map(cat => (
              <div key={cat.title} className="rounded-xl p-5" style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}>
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="mt-2 mb-3" style={{ fontSize: 15, fontWeight: 700 }}>{cat.title}</h3>
                <div className="flex flex-col gap-1.5">{cat.items.map(s => <span key={s} style={{ fontSize: 13, color: 'var(--text-light)' }}>• {s}</span>)}</div>
              </div>
            ))}
          </div>
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Certifications</h3>
            <div className="flex flex-wrap gap-2">{certs.map(c => <span key={c} className="text-[13px] font-medium px-3 py-1.5 rounded-lg" style={{ background: 'var(--blue-dim)', color: 'var(--blue)' }}>{c}</span>)}</div>
          </div>
        </div>
      </section>

      {/* VOLUNTEERING */}
      <section className="px-6" style={{ paddingTop: 60, paddingBottom: 80, background: 'var(--bg-alt)' }}>
        <div className="max-w-[1100px] mx-auto">
          <SectionHeader icon={<Heart size={20} style={{ color: 'var(--blue)' }} />} label="Volunteering" title="Beyond work" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { title: 'El-Amigo Initiative', role: 'Peer-Counsellor — Mental Health', period: 'Mar 2020 — Dec 2022', desc: 'Peer-counselled & facilitated interaction of 150+ students through 5+ group events, enhancing campus-community engagement.' },
              { title: 'Child Rights and You NGO', role: 'Fundraising & CSR Research Intern', period: 'Apr 2021 — Jun 2021', desc: 'Led team of 5, mobilized ₹10K+ for COVID relief; prepared presentations and contributed to Resource Generation Team research.' },
            ].map(v => (
              <div key={v.title} className="rounded-xl p-5" style={{ background: '#fff', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>{v.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--blue)', fontWeight: 600 }}>{v.role}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '4px 0 8px' }}>{v.period}</p>
                <p style={{ fontSize: 13, color: 'var(--text-light)', lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: 'var(--navy)', color: '#fff', paddingTop: 80, paddingBottom: 80 }}>
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 12 }}>Let&apos;s connect.</h2>
          <p style={{ fontSize: 16, color: '#94A3B8', marginBottom: 32, lineHeight: 1.6 }}>Open to pre-sales, sales strategy, and GTM roles. Happy to chat.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a href="mailto:shangaashok01@gmail.com" className="flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold hover:brightness-110 transition-all" style={{ background: 'var(--blue)', color: '#fff' }}><Mail size={16} /> shangaashok01@gmail.com</a>
            <a href="tel:+918008161900" className="flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-medium" style={{ border: '1px solid #334155', color: '#CBD5E1' }}><Phone size={16} /> +91 800 816 1900</a>
          </div>
          <div className="flex items-center justify-center gap-6" style={{ color: '#64748B' }}>
            <a href="https://www.linkedin.com/in/shangamithira" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm hover:text-[var(--blue-light)] transition-colors"><ExternalLink size={14} /> LinkedIn</a>
            <span className="flex items-center gap-1.5 text-sm"><MapPin size={14} /> Bengaluru, India</span>
          </div>
        </div>
      </section>

      <footer className="px-6 py-5" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-[1100px] mx-auto flex items-center justify-between">
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Shangamithira Rani Ashok</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>2026</span>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({ icon, label, title }: { icon: React.ReactNode; label: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--blue-dim)' }}>{icon}</div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--blue)' }}>{label}</p>
        <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>{title}</h2>
      </div>
    </div>
  );
}
