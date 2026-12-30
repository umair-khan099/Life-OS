import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { SkyBanner } from '../components/common/SkyBanner';
import { Sparkles } from 'lucide-react';

export function RegisterPage() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [wordForYear, setWordForYear] = useState('RISE');
  const [seedSample, setSeedSample] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        wordForYear: wordForYear.trim().toUpperCase() || 'RISE',
        seedSample,
      });
      toast.success('Your 2027 workspace is ready!');
      navigate('/today');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-[2rem] overflow-hidden bg-[#141715] border border-white/10 shadow-2xl">
        <SkyBanner className="hidden md:block min-h-[540px]" sunProgress={0.85}>
          <div className="h-full p-8 flex flex-col justify-between bg-gradient-to-t from-black/55 to-transparent">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-accent text-[#0B0D0C] flex items-center justify-center font-display font-bold text-xs">
                27
              </div>
              <span className="font-display font-bold text-white tracking-tight">LIFE OS 2027</span>
            </Link>
            <div>
              <p className="text-xs text-accent font-semibold mb-1">Private Workspace</p>
              <h2 className="font-display font-bold text-4xl leading-none tracking-tight text-white">
                Make 2027
                <br />
                your year.
              </h2>
              <p className="text-xs text-white/70 mt-3 max-w-xs">
                Every habit, task, time block, goal, savings jar, and yearly review is strictly private to your account.
              </p>
            </div>
          </div>
        </SkyBanner>

        <div className="p-8 sm:p-10 flex flex-col justify-center">
          <div className="md:hidden flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-xl bg-accent text-[#0B0D0C] flex items-center justify-center font-display font-bold text-xs">
              27
            </div>
            <span className="font-display font-bold text-white">LIFE OS 2027</span>
          </div>

          <h1 className="font-display font-bold text-3xl text-white tracking-tight">Start my year</h1>
          <p className="text-sm text-white/50 mt-1">Create your private LIFE OS 2027 account.</p>

          {error && (
            <div className="mt-4 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex"
                required
              />
              <Input
                label="Word for 2027"
                value={wordForYear}
                onChange={(e) => setWordForYear(e.target.value)}
                placeholder="RISE"
                maxLength={24}
              />
            </div>

            <Input
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
            <Input
              label="Password (min. 6 characters)"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              minLength={6}
              required
              autoComplete="new-password"
            />

            <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 cursor-pointer hover:border-accent/40 transition">
              <input
                type="checkbox"
                checked={seedSample}
                onChange={(e) => setSeedSample(e.target.checked)}
                className="mt-0.5 accent-[var(--accent)] w-4 h-4 rounded"
              />
              <span className="text-xs leading-snug">
                <strong className="text-white flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-accent" />
                  Pre-load a sample 2027 year
                </strong>
                <span className="text-white/50">
                  Explore filled habits, weekly blocks, goals & plans. Toggle off anytime.
                </span>
              </span>
            </label>

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? 'Creating workspace...' : 'Create my workspace'}
            </Button>
          </form>

          <p className="text-xs text-white/50 mt-5 text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-accent font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
