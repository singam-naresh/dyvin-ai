import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Mail, Globe, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { authService, DEMO_CREDENTIALS } from '../lib/auth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDomain?: string;
  initialMode?: 'signup' | 'login' | 'forgot';
  onSuccess?: (targetUrl?: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialDomain = '',
  initialMode = 'signup',
  onSuccess,
}) => {
  const [mode, setMode] = useState<'signup' | 'login' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [brandDomain, setBrandDomain] = useState(initialDomain);
  const [submitted, setSubmitted] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  const isDemoEnabled = authService.isDemoModeEnabled();

  useEffect(() => {
    setMode(initialMode);
    if (initialDomain) setBrandDomain(initialDomain);
  }, [initialMode, initialDomain]);

  useEffect(() => {
    if (isOpen) {
      const prevTitle = document.title;
      if (mode === 'signup') document.title = 'DYVIN AI | Create Your Account';
      else if (mode === 'login') document.title = 'DYVIN AI | Log In';
      else if (mode === 'forgot') document.title = 'DYVIN AI | Reset Password';
      return () => {
        document.title = prevTitle || 'DYVIN AI | AI Presence Intelligence';
      };
    }
  }, [isOpen, mode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDemoLogin = () => {
    setSubmitted(true);
    authService.loginAsDemo();
    const analyticsUrl = 'http://localhost:3000/overview';
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      if (onSuccess) {
        onSuccess(analyticsUrl);
      } else {
        window.location.href = analyticsUrl;
      }
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'forgot') {
      setForgotSent(true);
      setTimeout(() => {
        setForgotSent(false);
        setMode('login');
      }, 2500);
      return;
    }

    setSubmitted(true);
    if (email.toLowerCase() === DEMO_CREDENTIALS.email.toLowerCase()) {
      authService.loginAsDemo();
      const analyticsUrl = 'http://localhost:3000/overview';
      setTimeout(() => {
        setSubmitted(false);
        onClose();
        if (onSuccess) {
          onSuccess(analyticsUrl);
        } else {
          window.location.href = analyticsUrl;
        }
      }, 800);
      return;
    }

    if (mode === 'signup') {
      authService.signUp(email, brandDomain);
    } else {
      authService.login(email);
    }

    setTimeout(() => {
      setSubmitted(false);
      onClose();
      if (onSuccess) {
        onSuccess();
      }
    }, 1000);
  };

  const handleGoogleAuth = () => {
    setSubmitted(true);
    authService.signUp('user@google.com', brandDomain || 'acme.com');
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      if (onSuccess) {
        onSuccess();
      }
    }, 1000);
  };

  const fillDemoCredentials = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-50 bg-[#000000] text-white flex flex-col justify-between overflow-hidden select-none font-sans"
        style={{ height: '100vh', minHeight: '640px' }}
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button at top corner */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full border border-white/20 bg-black/60 text-white flex items-center justify-center hover:bg-white/20 transition-all cursor-pointer"
          aria-label="Close portal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media Layer: Full-bleed Background Video */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-black">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_132328_5f9029c8-218f-4489-82b6-29ff2849920e.png"
            className="w-full h-full object-cover object-center"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260806_133255_956f653f-5d80-4b06-abd5-0f46c98b60fa.mp4"
          />
          {/* Dual Gradient Scrim Overlay */}
          <div
            className="absolute inset-0 pointer-events-none hidden md:block"
            style={{
              background: `
                linear-gradient(to right, transparent 0%, transparent 45%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0.85) 100%),
                linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 22%, transparent 78%, rgba(0,0,0,0.65) 100%)
              `
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none block md:hidden"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.85) 100%)'
            }}
          />
        </div>

        {/* Row 1: Navbar */}
        <nav className="relative z-10 w-full px-[clamp(20px,2.4vw,34px)] py-[clamp(16px,2vw,24px)] flex items-center justify-between">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); onClose(); }}
            className="font-display font-extralight text-white uppercase tracking-[0.16em]"
            style={{ fontSize: 'clamp(20px, 1.75vw, 30px)' }}
          >
            Dyvin AI
          </a>

          {/* Mode Switchers */}
          <div className="hidden md:flex items-center gap-4 font-mono text-xs tracking-[0.18em] uppercase">
            <button
              onClick={() => setMode('signup')}
              className={`px-3 py-1.5 border ${mode === 'signup' ? 'border-white text-white bg-white/10' : 'border-white/20 text-white/60 hover:text-white'}`}
            >
              Sign Up
            </button>
            <button
              onClick={() => setMode('login')}
              className={`px-3 py-1.5 border ${mode === 'login' ? 'border-white text-white bg-white/10' : 'border-white/20 text-white/60 hover:text-white'}`}
            >
              Log In
            </button>
          </div>
        </nav>

        {/* Row 2: Right Panel (Signup / Access Body) */}
        <main className="relative z-10 flex-1 px-[clamp(20px,5vw,100px)] flex items-center justify-end md:justify-end overflow-y-auto">
          <div className="w-full max-w-[520px] md:w-[min(34vw,620px)] md:min-w-[380px] flex flex-col items-start py-8">
            
            {/* CHIP */}
            <div className="font-mono text-xs tracking-[0.2em] uppercase bg-white/[0.09] text-white px-[clamp(14px,1.1vw,20px)] py-[clamp(9px,0.8vw,14px)] leading-none rounded-none flex items-center gap-2">
              <span>[ {mode === 'signup' ? 'BRAND SIGN UP' : mode === 'login' ? 'MEMBER LOG IN' : 'PASSWORD RECOVERY'} ]</span>
              {isDemoEnabled && <span className="text-[#00d2ff]">• DEV MODE</span>}
            </div>

            {/* H1 Title */}
            <h1
              className="font-display font-extralight text-white tracking-[0.03em] leading-[0.95] mt-[clamp(20px,2.5vw,42px)]"
              style={{ fontSize: 'clamp(44px, 5vw, 90px)' }}
            >
              Dyvin AI
            </h1>

            {/* TAGLINE */}
            <div className="font-mono font-light text-white/65 uppercase tracking-[0.14em] mt-3 leading-relaxed text-xs md:text-sm">
              {mode === 'signup'
                ? 'Claim your brand intelligence workspace.'
                : mode === 'login'
                ? 'Sign in to access your AI search metrics.'
                : 'Enter email to receive a password reset link.'}
            </div>

            {/* Dev Demo Account Quick Card */}
            {isDemoEnabled && (
              <div className="w-full mt-4 p-3 bg-[#3D81E3]/15 border border-[#3D81E3]/30 rounded-none flex items-center justify-between text-xs font-mono text-[#A4F4FD]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#00d2ff]" />
                  <span>Demo: {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}</span>
                </div>
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="underline hover:text-white text-[11px] uppercase cursor-pointer"
                >
                  Auto-fill
                </button>
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit} className="w-full mt-6 flex flex-col gap-4">
              {/* Brand Domain field (for signup) */}
              {mode === 'signup' && (
                <div className="w-full">
                  <label htmlFor="auth-domain-input" className="block text-[11px] font-mono uppercase text-white/50 mb-1">
                    Brand Website / Domain
                  </label>
                  <div className="relative flex items-center">
                    <Globe className="absolute left-1 w-4 h-4 text-white/40" />
                    <input
                      id="auth-domain-input"
                      type="text"
                      value={brandDomain}
                      onChange={(e) => setBrandDomain(e.target.value)}
                      placeholder="yourbrand.com"
                      className="w-full bg-transparent border-b border-white/30 rounded-none pl-7 pb-2.5 font-display font-light text-white placeholder-white/40 focus:outline-none focus:border-white transition-colors text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Email field */}
              <div className="w-full">
                <label htmlFor="auth-email-input" className="block text-[11px] font-mono uppercase text-white/50 mb-1">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-1 w-4 h-4 text-white/40" />
                  <input
                    id="auth-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-transparent border-b border-white/30 rounded-none pl-7 pb-2.5 font-display font-light text-white placeholder-white/40 focus:outline-none focus:border-white transition-colors text-sm"
                  />
                </div>
              </div>

              {/* Password field (for signup & login) */}
              {mode !== 'forgot' && (
                <div className="w-full">
                  <div className="flex justify-between items-center mb-1">
                    <label htmlFor="auth-password-input" className="block text-[11px] font-mono uppercase text-white/50">
                      Password
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => setMode('forgot')}
                        className="text-[11px] font-mono uppercase text-white/60 hover:text-white underline"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative flex items-center">
                    <Lock className="absolute left-1 w-4 h-4 text-white/40" />
                    <input
                      id="auth-password-input"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent border-b border-white/30 rounded-none pl-7 pb-2.5 font-display font-light text-white placeholder-white/40 focus:outline-none focus:border-white transition-colors text-sm"
                    />
                  </div>
                </div>
              )}

              {forgotSent && (
                <div className="flex items-center gap-2 p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono rounded">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Password reset email dispatched! Redirecting...</span>
                </div>
              )}

              {/* Primary Action Button */}
              <button
                type="submit"
                disabled={submitted}
                className="w-full mt-2 font-mono font-normal text-xs uppercase tracking-[0.22em] bg-white text-black hover:bg-white/90 py-3.5 px-5 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <span>AUTHENTICATING...</span>
                ) : mode === 'signup' ? (
                  <><span>CONTINUE TO WORKSPACE</span> <ArrowRight className="w-4 h-4" /></>
                ) : mode === 'login' ? (
                  <><span>SIGN IN</span> <ArrowRight className="w-4 h-4" /></>
                ) : (
                  <span>SEND RESET LINK</span>
                )}
              </button>

              {/* Development Demo Login Button */}
              {isDemoEnabled && (
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  disabled={submitted}
                  className="w-full font-mono text-xs uppercase tracking-[0.18em] bg-[#00d2ff]/20 text-[#A4F4FD] hover:bg-[#00d2ff]/30 border border-[#00d2ff]/40 py-3.5 px-5 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#00d2ff]" />
                  <span>CONTINUE AS DEMO (DEV WORKSPACE)</span>
                </button>
              )}

              {/* Google OAuth Button */}
              {mode !== 'forgot' && (
                <button
                  type="button"
                  onClick={handleGoogleAuth}
                  className="w-full font-mono text-xs uppercase tracking-[0.16em] bg-white/10 hover:bg-white/20 text-white py-3 px-5 border border-white/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.545,6.477,2.545,12s4.476,10,10,10c5.753,0,9.753-4.043,9.753-9.925c0-0.697-0.066-1.373-0.187-2.036H12.545z"
                    />
                  </svg>
                  <span>CONTINUE WITH GOOGLE</span>
                </button>
              )}
            </form>

            {/* Mode Footer Switch */}
            <div className="mt-6 self-center text-xs font-mono uppercase text-white/60">
              {mode === 'signup' ? (
                <span>Already have a workspace? <button onClick={() => setMode('login')} className="text-white underline hover:text-white/80">Log In</button></span>
              ) : mode === 'login' ? (
                <span>Need a brand workspace? <button onClick={() => setMode('signup')} className="text-white underline hover:text-white/80">Sign Up</button></span>
              ) : (
                <span>Back to <button onClick={() => setMode('login')} className="text-white underline hover:text-white/80">Log In</button></span>
              )}
            </div>

          </div>
        </main>

        {/* Row 3: Legal Footer */}
        <footer className="relative z-10 w-full border-t border-white/14 px-[clamp(20px,5vw,100px)] py-[clamp(14px,1.4vw,24px)] text-center">
          <p className="font-display font-light text-white/60 text-xs leading-relaxed">
            Opening a dyvin.ai account signals that you accept our{' '}
            <a href="#privacy" className="text-white underline hover:text-white/70">Privacy Notice</a> and{' '}
            <a href="#terms" className="text-white underline hover:text-white/70">Service Contract</a>.
          </p>
        </footer>

      </motion.div>
    </AnimatePresence>
  );
};
