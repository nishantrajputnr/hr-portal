import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLayerGroup,
  faUsers,
  faFingerprint,
  faDollarSign,
  faFileShield,
  faUmbrellaBeach,
  faSitemap,
  faArrowRight,
  faCheckCircle,
  faBars,
  faXmark,
  faChartLine,
  faBell,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';

const FEATURES = [
  {
    icon: faUsers,
    color: 'bg-blue-50 text-blue-600',
    title: 'People Management',
    desc: 'Centralized employee directory, org charts, and profile management for your entire workforce.',
  },
  {
    icon: faUmbrellaBeach,
    color: 'bg-violet-50 text-violet-600',
    title: 'Leave Tracking',
    desc: 'Streamline leave requests, approvals, and balances with automated policy enforcement.',
  },
  {
    icon: faFingerprint,
    color: 'bg-emerald-50 text-emerald-600',
    title: 'Attendance',
    desc: 'Track check-ins, work hours, and attendance patterns with detailed reporting.',
  },
  {
    icon: faDollarSign,
    color: 'bg-amber-50 text-amber-600',
    title: 'Compensation',
    desc: 'Manage salary structures, components, and compensation history transparently.',
  },
  {
    icon: faFileShield,
    color: 'bg-rose-50 text-rose-600',
    title: 'HR Documents',
    desc: 'Secure document repository for offer letters, policies, and compliance records.',
  },
  {
    icon: faSitemap,
    color: 'bg-cyan-50 text-cyan-600',
    title: 'Org Structure',
    desc: 'Visualize your company hierarchy and manage reporting relationships with ease.',
  },
];

const STATS = [
  { value: '500+', label: 'Companies onboarded' },
  { value: '1.2L+', label: 'Employees managed' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '4.8★', label: 'Customer rating' },
];

const TRUST = [
  'No setup fees',
  'Free onboarding support',
  'Data hosted in India',
  'GDPR compliant',
  'Role-based access control',
  'Email-based invite flow',
];

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <FontAwesomeIcon icon={faLayerGroup} className="text-white text-sm" />
            </div>
            <span className="text-lg font-bold text-slate-800 tracking-tight">WorkSphere HR</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#why-us" className="hover:text-slate-900 transition-colors">Why Us</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors px-3 py-2"
            >
              Sign In
            </Link>
            <Link
              to="/login"
              className="text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-slate-600 hover:text-slate-900 p-2"
            onClick={() => setMobileMenuOpen(v => !v)}
          >
            <FontAwesomeIcon icon={mobileMenuOpen ? faXmark : faBars} className="text-lg" />
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 space-y-3">
            <a href="#features" className="block text-sm font-medium text-slate-600 py-1" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#why-us" className="block text-sm font-medium text-slate-600 py-1" onClick={() => setMobileMenuOpen(false)}>Why Us</a>
            <a href="#pricing" className="block text-sm font-medium text-slate-600 py-1" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
            <div className="pt-2 flex flex-col gap-2">
              <Link to="/login" className="text-sm font-medium text-slate-600 border border-slate-200 rounded-lg px-4 py-2.5 text-center">Sign In</Link>
              <Link to="/login" className="text-sm font-semibold bg-blue-600 text-white rounded-lg px-4 py-2.5 text-center">Get Started Free</Link>
            </div>
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white pt-20 pb-28">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-50 rounded-full opacity-40 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Built for growing Indian companies
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6 max-w-3xl mx-auto">
            HR made simple,{' '}
            <span className="text-blue-600">for teams that matter</span>
          </h1>

          <p className="text-lg text-slate-500 max-w-xl mx-auto mb-10 leading-relaxed">
            One platform to manage your people, leaves, attendance, payroll, and documents —
            from day one to day done.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/login"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/20 text-sm"
            >
              Start for free
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </Link>
            <a
              href="#features"
              className="flex items-center gap-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm shadow-sm"
            >
              See all features
            </a>
          </div>

          <p className="text-xs text-slate-400 mt-4">No credit card required · Free 30-day trial</p>

          {/* Dashboard preview */}
          <div className="mt-16 mx-auto max-w-5xl">
            <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
              {/* Fake browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border-b border-slate-100">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 mx-4">
                  <div className="bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-400 text-center max-w-xs mx-auto">
                    app.worksphere.in/dashboard
                  </div>
                </div>
              </div>
              {/* Dashboard mockup */}
              <div className="bg-slate-50 p-4 flex gap-3" style={{ minHeight: 320 }}>
                {/* Sidebar mock */}
                <div className="w-40 bg-[#1e293b] rounded-xl p-3 flex-shrink-0 hidden sm:block">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-5 h-5 rounded bg-blue-500 flex-shrink-0" />
                    <div className="h-2 w-20 bg-white/30 rounded" />
                  </div>
                  {['Dashboard', 'People', 'Leaves', 'Attendance', 'Compensation'].map((item, i) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg mb-1 ${i === 0 ? 'bg-white/10' : ''}`}
                    >
                      <div className={`w-3 h-3 rounded ${i === 0 ? 'bg-blue-400' : 'bg-slate-600'}`} />
                      <div className={`h-1.5 rounded ${i === 0 ? 'w-14 bg-white/70' : 'w-12 bg-slate-600'}`} />
                    </div>
                  ))}
                </div>
                {/* Main content mock */}
                <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { label: 'Total Employees', val: '248', color: 'bg-blue-500' },
                    { label: 'On Leave Today', val: '12', color: 'bg-violet-500' },
                    { label: 'Present Today', val: '231', color: 'bg-emerald-500' },
                    { label: 'Pending Requests', val: '7', color: 'bg-amber-500' },
                    { label: 'Open Positions', val: '4', color: 'bg-cyan-500' },
                    { label: 'Avg Attendance', val: '94%', color: 'bg-rose-500' },
                  ].map(card => (
                    <div key={card.label} className="bg-white rounded-xl p-3 shadow-sm border border-slate-100">
                      <div className={`w-6 h-6 rounded-lg ${card.color} mb-2`} />
                      <div className="text-xl font-bold text-slate-800">{card.val}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{card.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-slate-100 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map(s => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-slate-900 mb-1">{s.value}</div>
              <div className="text-sm text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">Everything you need</p>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">One platform, zero chaos</h2>
            <p className="text-slate-500 max-w-md mx-auto">
              From hiring to retiring — manage every HR process in one place, without spreadsheets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div
                key={f.title}
                className="group p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all bg-white"
              >
                <div className={`w-11 h-11 rounded-xl ${f.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <FontAwesomeIcon icon={f.icon} className="text-lg" />
                </div>
                <h3 className="text-base font-semibold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section id="why-us" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            <div>
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">Why WorkSphere</p>
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                Built for small teams,<br />scales with you
              </h2>
              <p className="text-slate-500 mb-8 leading-relaxed">
                We know HR is the last thing a 20-person company wants to spend time on.
                WorkSphere handles the paperwork so you can focus on your people.
              </p>

              <ul className="space-y-3">
                {TRUST.map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                to="/login"
                className="inline-flex items-center gap-2 mt-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 text-sm"
              >
                Get started for free
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </Link>
            </div>

            {/* Right side — value props */}
            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  icon: faChartLine,
                  color: 'bg-blue-50 text-blue-600',
                  title: 'Admin onboards your team',
                  desc: 'You get one admin account. Add your employees, send email invites — they set their own passwords.',
                },
                {
                  icon: faBell,
                  color: 'bg-violet-50 text-violet-600',
                  title: 'Automated notifications',
                  desc: 'Leave approvals, attendance reminders, birthday wishes — all automated. No manual follow-ups.',
                },
                {
                  icon: faShieldHalved,
                  color: 'bg-emerald-50 text-emerald-600',
                  title: 'Secure & isolated per company',
                  desc: "Your data is completely isolated. Employees only see what they're supposed to see.",
                },
              ].map(card => (
                <div key={card.title} className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <FontAwesomeIcon icon={card.icon} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm mb-1">{card.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">Pricing</p>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Simple, honest pricing</h2>
          <p className="text-slate-500 mb-12 max-w-sm mx-auto">Pay per employee. No hidden charges. Cancel anytime.</p>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Starter */}
            <div className="border border-slate-200 rounded-2xl p-8 text-left hover:shadow-md transition-shadow">
              <p className="text-sm font-semibold text-slate-500 mb-2">Starter</p>
              <div className="text-4xl font-extrabold text-slate-900 mb-1">Free</div>
              <p className="text-sm text-slate-400 mb-6">Up to 25 employees</p>
              <ul className="space-y-2.5 text-sm text-slate-600 mb-8">
                {['Employee directory', 'Leave management', 'Attendance tracking', 'Holiday calendar', '1 admin account'].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-emerald-500 text-xs" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/login" className="block text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 rounded-xl text-sm transition-colors">
                Get started
              </Link>
            </div>

            {/* Growth */}
            <div className="border-2 border-blue-600 rounded-2xl p-8 text-left relative bg-blue-600 text-white shadow-xl shadow-blue-500/20">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
              <p className="text-sm font-semibold text-blue-100 mb-2">Growth</p>
              <div className="text-4xl font-extrabold mb-1">₹49<span className="text-xl font-medium text-blue-200">/emp/mo</span></div>
              <p className="text-sm text-blue-200 mb-6">Unlimited employees</p>
              <ul className="space-y-2.5 text-sm text-blue-100 mb-8">
                {['Everything in Starter', 'Compensation management', 'HR Documents', 'Org chart', 'Multiple admins', 'Email support'].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-white text-xs" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/login" className="block text-center bg-white text-blue-600 hover:bg-blue-50 font-semibold py-2.5 rounded-xl text-sm transition-colors">
                Start free trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">Ready to simplify HR?</h2>
          <p className="text-blue-100 mb-10 text-lg">
            Join 500+ companies already managing their people on WorkSphere.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-bold px-8 py-4 rounded-xl transition-all shadow-lg text-base"
          >
            Get started for free
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
          <p className="text-blue-200 text-sm mt-4">No setup fee · Free onboarding call included</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center">
              <FontAwesomeIcon icon={faLayerGroup} className="text-white text-xs" />
            </div>
            <span className="text-sm font-semibold text-slate-200">WorkSphere HR</span>
          </div>
          <p className="text-xs text-center">© 2025 WorkSphere HR. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
