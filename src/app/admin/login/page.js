'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import toast from 'react-hot-toast';
import {
  ShieldCheck,
  Mail,
  Lock,
  LogIn,
  Database,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Info,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (result?.error || !result?.ok) {
        const message =
          result?.error === 'CredentialsSignin'
            ? 'Invalid email or password. Please try again.'
            : result?.error || 'Authentication failed. Please check your credentials.';
        setError(message);
        toast.error(message);
      } else {
        toast.success('Welcome back!');
        router.push('/admin/dashboard');
        router.refresh();
      }
    } catch (err) {
      const message = err?.message || 'An unexpected error occurred during sign in.';
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeed = async () => {
    setError('');
    setIsSeeding(true);

    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();

      if (!res.ok || !data.success) {
        const message = data.error || 'Failed to initialize admin & sample data.';
        setError(message);
        toast.error(message);
        return;
      }

      toast.success(data.message || 'Default admin & sample data initialized!');
      setEmail('admin@pankajautomobiles.com');
      setPassword('admin123');
    } catch (err) {
      const message = err?.message || 'Network error while initializing data.';
      setError(message);
      toast.error(message);
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-indigo-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Storefront
          </Link>
        </div>

        <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl p-8">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mb-4">
              <ShieldCheck className="w-7 h-7 text-indigo-400" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Pankaj Automobiles
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Sign in to access the Admin Dashboard
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-300"
            >
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@pankajautomobiles.com"
                  className="w-full rounded-xl bg-slate-800/80 border border-slate-700 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-slate-800/80 border border-slate-700 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-800 space-y-4">
            <div className="rounded-xl bg-indigo-950/50 border border-indigo-500/25 p-3.5 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 font-semibold text-indigo-300 mb-1.5">
                <Info className="w-3.5 h-3.5" />
                Default Demo Credentials
              </div>
              <div className="space-y-0.5 text-slate-400">
                <p>
                  Email:{' '}
                  <code className="text-slate-200 font-mono">
                    admin@pankajautomobiles.com
                  </code>
                </p>
                <p>
                  Password:{' '}
                  <code className="text-slate-200 font-mono">admin123</code>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSeed}
              disabled={isSeeding}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-60 disabled:cursor-not-allowed px-4 py-2.5 text-xs font-medium text-slate-200 transition-all cursor-pointer"
            >
              {isSeeding ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                  Initializing Database...
                </>
              ) : (
                <>
                  <Database className="w-4 h-4 text-indigo-400" />
                  Initialize Default Admin &amp; Sample Data
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
