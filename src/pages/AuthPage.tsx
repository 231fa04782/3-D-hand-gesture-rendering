import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Github, Chrome, User } from 'lucide-react';
import { apiCall, setAuthToken } from '../lib/api';

export const AuthPage = ({ type }: { type: 'login' | 'signup' }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (type === 'signup') {
        const res = await apiCall('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name, email, password })
        });
        setAuthToken(res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        navigate('/dashboard');
      } else {
        const res = await apiCall('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password })
        });
        setAuthToken(res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFakeLogin = async (provider: 'google' | 'github') => {
    setIsLoading(true);
    setError('');
    try {
      const mockData = provider === 'google' 
        ? { name: 'Google Explorer', email: 'guest.google@example.com', picture: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png', provider }
        : { name: 'GitHub Coder', email: 'guest.github@example.com', picture: 'https://cdn-icons-png.flaticon.com/512/25/25231.png', provider };

      const res = await apiCall('/auth/fake', {
        method: 'POST',
        body: JSON.stringify(mockData)
      });
      setAuthToken(res.token);
      localStorage.setItem('user', JSON.stringify(res.user));
      navigate('/dashboard');
    } catch (err: any) {
      setError(`Mock ${provider} login failed`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden bg-black text-white">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/10 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 blur-[100px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-panel p-10 border-white/10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold mb-2">
              {type === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-white/50">
              {type === 'login' ? 'Enter your credentials to continue' : 'Join the future of 3D interaction'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {type === 'signup' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon-cyan transition-colors"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon-cyan transition-colors"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-neon-cyan transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              disabled={isLoading}
              className="w-full py-4 bg-neon-cyan text-black font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  {type === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs font-bold text-white/30 uppercase tracking-widest">Or continue with</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <button 
              type="button"
              onClick={() => handleFakeLogin('github')}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              <Github className="w-5 h-5" />
              <span className="text-sm font-medium">GitHub</span>
            </button>
            <button 
              type="button" 
              onClick={() => handleFakeLogin('google')}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              <Chrome className="w-5 h-5" />
              <span className="text-sm font-medium">Google</span>
            </button>
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-white/50">
              {type === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
              <Link
                to={type === 'login' ? '/signup' : '/login'}
                className="text-neon-cyan font-bold hover:underline"
              >
                {type === 'login' ? 'Sign Up' : 'Log In'}
              </Link>
            </p>
            <Link to="/demo" className="inline-block mt-4 text-xs font-bold text-white/30 hover:text-white transition-colors uppercase tracking-widest">
               Continue as Guest
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
