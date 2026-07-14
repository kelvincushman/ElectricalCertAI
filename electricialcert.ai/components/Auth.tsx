/**
 * Authentication Component - Uses new Express backend API
 */

import React, { useState } from 'react';
import { apiClient } from '../services/apiClient';
import { Icon } from './common/Icon';
import { Spinner } from './Spinner';
import { ConnectionTest } from './ConnectionTest';
import { DemoMode } from './DemoMode';

type AuthMode = 'signin' | 'signup';

interface AuthProps {
  onEnterDemo?: () => void;
  onAuthSuccess?: () => void;
}

export const Auth: React.FC<AuthProps> = ({ onEnterDemo, onAuthSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [mode, setMode] = useState<AuthMode>('signin');

  const handleEmailPasswordAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      if (mode === 'signup') {
        if (password !== confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters');
          setLoading(false);
          return;
        }
        if (!firstName.trim() || !lastName.trim()) {
          setError('First name and last name are required');
          setLoading(false);
          return;
        }

        await apiClient.signUp(email, password, firstName.trim(), lastName.trim());
        setMessage('Account created successfully! Please check your email to verify your account.');

        // Optionally auto-login after signup
        if (onAuthSuccess) {
          onAuthSuccess();
        }
      } else {
        await apiClient.signIn(email, password);

        if (onAuthSuccess) {
          onAuthSuccess();
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    }

    setLoading(false);
  };

  const handleGoogleSignIn = () => {
    // Redirect to backend Google OAuth endpoint
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/v1';
    window.location.href = `${apiUrl}/auth/google`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-brand-bg">
      <ConnectionTest />
      <div className="w-full max-w-md mx-auto bg-brand-surface p-8 rounded-xl shadow-2xl">
        <div className="text-center mb-8">
          <Icon icon="bolt" className="w-16 h-16 mx-auto mb-4 text-brand-primary" />
          <h1 className="text-3xl font-bold text-brand-text">ElectricalCertAI</h1>
          <p className="text-brand-text-dim mt-2">
            {mode === 'signin' && 'Sign in to your account'}
            {mode === 'signup' && 'Create a new account'}
          </p>
        </div>

        {/* Mode Selection Tabs */}
        <div className="flex mb-6 bg-gray-700 rounded-lg p-1">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              mode === 'signin' ? 'bg-brand-primary text-white' : 'text-brand-text-dim hover:text-brand-text'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              mode === 'signup' ? 'bg-brand-primary text-white' : 'text-brand-text-dim hover:text-brand-text'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Email/Password Form */}
        <form onSubmit={handleEmailPasswordAuth} className="space-y-4">
          {mode === 'signup' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-brand-text-dim mb-2">First Name</label>
                <input
                  id="firstName"
                  className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                  type="text"
                  placeholder="John"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required={mode === 'signup'}
                  disabled={loading}
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-brand-text-dim mb-2">Last Name</label>
                <input
                  id="lastName"
                  className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                  type="text"
                  placeholder="Doe"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required={mode === 'signup'}
                  disabled={loading}
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-brand-text-dim mb-2">Email Address</label>
            <input
              id="email"
              className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-brand-text-dim mb-2">Password</label>
            <input
              id="password"
              className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              minLength={6}
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-brand-text-dim mb-2">Confirm Password</label>
              <input
                id="confirmPassword"
                className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
                minLength={6}
              />
            </div>
          )}

          <div>
            <button
              type="submit"
              className="w-full flex items-center justify-center py-3 px-4 bg-brand-primary hover:bg-blue-500 rounded-md transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed font-bold"
              disabled={loading || !email || !password || (mode === 'signup' && (!confirmPassword || !firstName || !lastName))}
            >
              {loading ? (
                <Spinner text={mode === 'signup' ? 'Creating Account...' : 'Signing In...'} />
              ) : (
                mode === 'signup' ? 'Create Account' : 'Sign In'
              )}
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-600"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-brand-surface text-brand-text-dim">Or continue with</span>
          </div>
        </div>

        {/* Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full flex items-center justify-center py-3 px-4 bg-white hover:bg-gray-100 text-gray-800 rounded-md transition-colors font-medium"
          disabled={loading}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Sign in with Google
        </button>

        {message && <p className="mt-4 text-center text-green-400">{message}</p>}
        {error && <p className="mt-4 text-center text-red-400">{error}</p>}

        {/* Connection Status */}
        {error && error.includes('connection') && (
          <div className="mt-4 p-3 bg-yellow-900/50 border border-yellow-600 rounded-md">
            <p className="text-yellow-200 text-sm">
              <strong>Connection Issue:</strong> Make sure the backend server is running on port 3001
            </p>
          </div>
        )}

        {/* Demo Mode */}
        {onEnterDemo && (
          <DemoMode onEnterDemo={onEnterDemo} />
        )}
      </div>
    </div>
  );
};
