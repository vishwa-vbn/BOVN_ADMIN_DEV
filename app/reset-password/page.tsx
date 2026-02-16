// app/reset-password/page.tsx
'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import LoginLogo from '@/app/assets/images/logo.png'; // reusing same logo as login

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setMessage('Reset link sent if the email exists.');
      } else {
        setMessage('Failed to send reset link.');
      }
    } catch {
      setMessage('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/reset-password/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      if (res.ok) {
        setMessage('Password reset successful. You can now log in.');
      } else {
        setMessage('Failed to reset password.');
      }
    } catch {
      setMessage('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-100 flex items-center justify-center px-4 py-8 sm:px-6">
      {/* Main compact card – matches login style */}
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden shadow-xl border border-white/30 backdrop-blur-lg bg-white/40">

        {/* Left – Brand section (hidden on mobile) */}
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

        {/* Right – Form area */}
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
                {token ? 'Reset Password' : 'Forgot Password'}
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                {token
                  ? 'Enter your new password'
                  : 'Enter your email to receive a reset link'}
              </p>
            </div>

            {/* Desktop title */}
            <div className="hidden lg:block text-center">
              <h2 className="text-2xl font-bold text-gray-900">
                {token ? 'Reset Password' : 'Forgot Password'}
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                {token
                  ? 'Enter your new password'
                  : 'Enter your email to receive a reset link'}
              </p>
            </div>

            {message && (
              <div
                className={`rounded-lg px-3 py-2 text-sm shadow-sm ${
                  message.includes('successful')
                    ? 'bg-green-50 border border-green-200 text-green-700'
                    : 'bg-red-50 border border-red-200 text-red-700'
                }`}
              >
                {message}
              </div>
            )}

            {!token ? (
              <form onSubmit={handleForgot} className="space-y-5">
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
                      Sending...
                    </div>
                  ) : (
                    'Send Reset Link'
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleReset} className="space-y-5">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    New Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    autoComplete="new-password"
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
                      Resetting...
                    </div>
                  ) : (
                    'Reset Password'
                  )}
                </button>
              </form>
            )}

            <div className="text-center pt-2">
              <Link href="/login" className="text-sm text-gray-600 hover:text-teal-700 transition">
                ← Back to login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}