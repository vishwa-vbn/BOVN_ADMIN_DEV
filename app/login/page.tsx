'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';
import LoginLogo from '@/app/assets/images/logo.png';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      login(data.user);
      router.push('/admin/partners');
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-100 flex items-center justify-center px-4 py-8 sm:px-6">
      {/* Main container – narrower and more compact */}
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden shadow-xl border border-white/30 backdrop-blur-lg bg-white/40">

        {/* Left – Brand (hidden on mobile) */}
        <div className="hidden lg:flex flex-col items-center justify-center px-8 py-10 bg-gradient-to-br from-teal-600/5 to-cyan-600/5">
          <Image
            src={LoginLogo}
            alt="Logo"
            width={240}
            height={240}
            priority
            className="mb-6 drop-shadow-md"
          />

          <p className="text-sm text-gray-700/90 text-center font-medium max-w-xs">
            Unforgettable adventures • Exciting activities • Real rewards
          </p>

          <p className="mt-auto pt-10 text-xs text-gray-600/80">
            © {new Date().getFullYear()} Bovn Platform
          </p>
        </div>

        {/* Right – Login form */}
        <div className="px-6 py-10 sm:px-10 bg-white/90">
          <div className="w-full max-w-sm mx-auto space-y-6">
            {/* Mobile logo + title */}
            <div className="lg:hidden text-center mb-8">
              <Image
                src={LoginLogo}
                alt="Logo"
                width={140}
                height={140}
                className="mx-auto drop-shadow-md"
              />
              <h2 className="mt-4 text-2xl font-bold text-gray-900">
                Admin Sign In
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Travel operations dashboard
              </p>
            </div>

            {/* Desktop title */}
            <div className="hidden lg:block text-center">
              <h2 className="text-2xl font-bold text-gray-900">
                Admin Sign In
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Travel operations dashboard
              </p>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@..."
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-400/30 outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-400/30 outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`
                  w-full rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 
                  py-2.5 text-sm font-semibold text-white shadow
                  hover:from-teal-700 hover:to-cyan-700 transition
                  disabled:opacity-60 disabled:cursor-not-allowed
                `}
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Signing in...
                  </div>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="flex flex-col sm:flex-row justify-between text-xs text-gray-600 pt-2">
              <Link href="/reset-password" className="hover:text-teal-700 transition">
                Forgot password?
              </Link>
              <Link href="/register" className="hover:text-teal-700 transition">
                Create account →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}