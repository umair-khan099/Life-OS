import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, CheckCircle2, Compass, LayoutGrid, Shield, Sun } from 'lucide-react';
import { SkyBanner } from '../components/common/SkyBanner';
import { Button } from '../components/common/Button';

const MODULES = [
  {
    icon: Sun,
    title: 'TODAY',
    desc: 'Daily habits with streaks, Top 3 priority tasks, water, sleep, mood check-in, and dynamic sunrise progress.',
  },
  {
    icon: CalendarDays,
    title: 'WEEK',
    desc: 'Interactive drag-and-drop weekly time-blocking calendar with category stats and one-tap copy last week.',
  },
  {
    icon: Compass,
    title: 'VISION',
    desc: 'Poster-art goals with milestones, manifesting words, savings jars, travel bucket list, and sealed 2027 letter.',
  },
  {
    icon: LayoutGrid,
    title: 'YEAR',
    desc: '12-month horizon view, quarterly roadmap, important dates, monthly check-ins, life radar & 27 joys.',
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-obsidian text-white">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-5 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-accent text-[#0B0D0C] flex items-center justify-center font-display font-bold text-sm">
            27
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            LIFE OS <span className="text-accent">2027</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-white/70 hover:text-white transition px-3 py-2">
            Sign in
          </Link>
          <Link to="/register">
            <Button size="sm">Start free</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-5 pt-8 pb-16 lg:pt-14">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-soft border border-accent/40 text-accent text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              3 minutes a day · Private multi-user SaaS
            </div>

            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              YOUR 2027
              <br />
              <span className="text-accent">ON ONE PAGE.</span>
            </h1>

            <p className="text-base sm:text-lg text-white/60 max-w-xl leading-relaxed">
              A calm, electric-lime personal operating system inspired by Focus 2027. Plan your day,
              time-block your week, shape your vision, and zoom out across all twelve months — with
              private cloud sync across every device.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/register">
                <Button size="lg">
                  Build my 2027 workspace
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg">
                  Sign in to account
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-3 text-xs text-white/45">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-accent" />
                HTTP-only cookie auth
              </span>
              <span>Private workspace per user</span>
              <span>10 atmospheric themes</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[2rem] p-3 bg-[#141715] border border-white/10 shadow-2xl">
              <SkyBanner className="rounded-[1.5rem] h-[340px]" sunProgress={0.78}>
                <div className="flex flex-col justify-between h-full p-6">
                  <div className="flex items-center justify-between text-xs text-white/80">
                    <span className="font-medium">Fri 1 January</span>
                    <span className="font-display font-bold text-lg">6:42 am</span>
                  </div>
                  <div>
                    <p className="text-xs text-white/75 mb-1">Rise and shine</p>
                    <p className="font-display font-bold text-4xl leading-none tracking-tight">
                      2027 is
                      <br />
                      my year
                    </p>
                    <p className="text-xs text-white/70 mt-3">Day 1 of 365 · Today's word: <strong className="text-accent">GROWTH</strong></p>
                  </div>
                </div>
              </SkyBanner>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Tabs */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-2">Four focused modules</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">Everything you need. Nothing noisy.</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card glass-card-hover rounded-3xl p-6 space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-accent-soft border border-accent/30 text-accent flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-accent tracking-tight">{title}</h3>
                <p className="text-sm text-white/60 mt-2 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <span>LIFE OS 2027 — Built with MongoDB, Express, React & Node.</span>
          <span>Tick, tap, close. Make 2027 yours.</span>
        </div>
      </footer>
    </div>
  );
}
