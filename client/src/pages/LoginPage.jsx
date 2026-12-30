import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { SkyBanner } from '../components/common/SkyBanner';

export function LoginPage() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login({ email, password });
      toast.success('Welcome back to 2027.');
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
        <SkyBanner className="hidden md:block min-h-[480px]" sunProgress={0.72}>
          <div className="h-full p-8 flex flex-col justify-between bg-gradient-to-t from-black/50 to-transparent">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-accent text-[#0B0D0C] flex items-center justify-center font-display font-bold text-xs">
                27
              </div>
              <span className="font-display font-bold text-white tracking-tight">LIFE OS 2027</span>
            </Link>
            <div>
              <p className="text-xs text-white/75 mb-1">Welcome back</p>
              <h2 className="font-display font-bold text-4xl leading-none tracking-tight text-white">
                3 minutes
                <br />a day.
              </h2>
              <p className="text-xs text-white/70 mt-3 max-w-xs">
                Pick up right where you left off. Your habits, weekly blocks, and vision stay private to your account.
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

          <h1 className="font-display font-bold text-3xl text-white tracking-tight">Sign in</h1>
          <p className="text-sm text-white/50 mt-1">Open your private 2027 workspace.</p>

          {error && (
            <div className="mt-4 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? 'Signing in...' : 'Open my workspace'}
            </Button>
          </form>

          <p className="text-xs text-white/50 mt-6 text-center">
            New to LIFE OS 2027?{' '}
            <Link to="/register" className="text-accent font-semibold hover:underline">
              Create your free workspace
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
