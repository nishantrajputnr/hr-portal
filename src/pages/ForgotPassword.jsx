import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLayerGroup,
  faEnvelope,
  faArrowLeft,
  faCircleCheck,
  faShieldHalved,
  faKey,
  faEye,
  faEyeSlash,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';

export function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleEmailSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email) { setError('Please enter your email address.'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1000);
  }

  function handleOtpChange(val, idx) {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) document.getElementById(`otp-${idx + 1}`)?.focus();
  }

  function handleOtpKeyDown(e, idx) {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0)
      document.getElementById(`otp-${idx - 1}`)?.focus();
  }

  function handleOtpSubmit(e) {
    e.preventDefault();
    setError('');
    if (otp.some(d => d === '')) { setError('Please enter the 6-digit OTP.'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(3); }, 800);
  }

  function handlePasswordSubmit(e) {
    e.preventDefault();
    setError('');
    if (newPassword.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (newPassword !== confirmPassword) { setError('Passwords do not match.'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(4); }, 1000);
  }

  const passwordStrength = (() => {
    const p = newPassword;
    if (!p) return null;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (score <= 1) return { label: 'Weak',   color: 'bg-red-500',    textColor: 'text-red-500',    width: 'w-1/4' };
    if (score === 2) return { label: 'Fair',   color: 'bg-amber-400',  textColor: 'text-amber-500',  width: 'w-2/4' };
    if (score === 3) return { label: 'Good',   color: 'bg-blue-500',   textColor: 'text-blue-500',   width: 'w-3/4' };
    return             { label: 'Strong', color: 'bg-emerald-500', textColor: 'text-emerald-600', width: 'w-full' };
  })();

  const stepMeta = [
    { icon: faEnvelope,     iconBg: 'bg-blue-50',    iconColor: 'text-blue-500'    },
    { icon: faShieldHalved, iconBg: 'bg-indigo-50',  iconColor: 'text-indigo-500'  },
    { icon: faKey,          iconBg: 'bg-emerald-50', iconColor: 'text-emerald-500' },
  ];

  const currentMeta = stepMeta[Math.min(step - 1, 2)];

  const spinnerBtn = (
    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
  );

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/20">
            <FontAwesomeIcon icon={faLayerGroup} className="text-white text-sm" />
          </div>
          <span className="text-xl font-bold text-slate-800">WorkSphere HR</span>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

          {/* ── STEP 1: Enter email ── */}
          {step === 1 && (
            <>
              <div className="mb-6">
                <div className={`w-12 h-12 rounded-xl ${currentMeta.iconBg} flex items-center justify-center mb-4`}>
                  <FontAwesomeIcon icon={currentMeta.icon} className={`${currentMeta.iconColor} text-lg`} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Forgot your password?</h2>
                <p className="text-sm text-slate-500 mt-1">Enter your work email and we'll send you a reset code.</p>
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-4">
                {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>}

                <div>
                  <label htmlFor="reset-email" className="block text-sm font-medium text-slate-700 mb-1.5">Work Email</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FontAwesomeIcon icon={faEnvelope} className="text-slate-400 text-sm" />
                    </span>
                    <input
                      id="reset-email"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="sarah@worksphere.com"
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-semibold py-3 rounded-xl transition-all text-sm shadow-md shadow-blue-500/20"
                >
                  {loading ? spinnerBtn : <><span>Send Reset Code</span><FontAwesomeIcon icon={faArrowRight} className="text-xs" /></>}
                </button>
              </form>
            </>
          )}

          {/* ── STEP 2: OTP ── */}
          {step === 2 && (
            <>
              <div className="mb-6">
                <div className={`w-12 h-12 rounded-xl ${currentMeta.iconBg} flex items-center justify-center mb-4`}>
                  <FontAwesomeIcon icon={currentMeta.icon} className={`${currentMeta.iconColor} text-lg`} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Check your email</h2>
                <p className="text-sm text-slate-500 mt-1">
                  We sent a 6-digit code to <span className="font-semibold text-slate-700">{email}</span>
                </p>
              </div>

              <form onSubmit={handleOtpSubmit} className="space-y-5">
                {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>}

                <div className="flex gap-2 justify-between">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOtpChange(e.target.value, i)}
                      onKeyDown={e => handleOtpKeyDown(e, i)}
                      className="w-12 py-3 text-center text-xl font-bold text-slate-800 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-0 transition-all"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-semibold py-3 rounded-xl transition-all text-sm shadow-md shadow-blue-500/20"
                >
                  {loading ? spinnerBtn : <><span>Verify Code</span><FontAwesomeIcon icon={faArrowRight} className="text-xs" /></>}
                </button>

                <p className="text-center text-xs text-slate-500">
                  Didn't receive it?{' '}
                  <button type="button" className="text-blue-500 hover:text-blue-600 font-semibold transition-colors">
                    Resend code
                  </button>
                </p>
              </form>
            </>
          )}

          {/* ── STEP 3: New password ── */}
          {step === 3 && (
            <>
              <div className="mb-6">
                <div className={`w-12 h-12 rounded-xl ${currentMeta.iconBg} flex items-center justify-center mb-4`}>
                  <FontAwesomeIcon icon={currentMeta.icon} className={`${currentMeta.iconColor} text-lg`} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Set new password</h2>
                <p className="text-sm text-slate-500 mt-1">Must be at least 8 characters with a mix of letters and numbers.</p>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>}

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">New Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FontAwesomeIcon icon={faKey} className="text-slate-400 text-sm" />
                    </span>
                    <input
                      type={showNew ? 'text' : 'password'}
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-11 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
                    />
                    <button type="button" onClick={() => setShowNew(v => !v)} className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors">
                      <FontAwesomeIcon icon={showNew ? faEyeSlash : faEye} className="text-sm" />
                    </button>
                  </div>
                  {passwordStrength && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">Strength</span>
                        <span className={`font-semibold ${passwordStrength.textColor}`}>{passwordStrength.label}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-300 ${passwordStrength.color} ${passwordStrength.width}`} />
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FontAwesomeIcon icon={faKey} className="text-slate-400 text-sm" />
                    </span>
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className={`w-full pl-10 pr-11 py-3 bg-white border rounded-xl text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm ${
                        confirmPassword && confirmPassword !== newPassword ? 'border-red-300' : 'border-slate-200'
                      }`}
                    />
                    <button type="button" onClick={() => setShowConfirm(v => !v)} className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors">
                      <FontAwesomeIcon icon={showConfirm ? faEyeSlash : faEye} className="text-sm" />
                    </button>
                  </div>
                  {confirmPassword && confirmPassword !== newPassword && (
                    <p className="text-xs text-red-500 mt-1">Passwords don't match</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-semibold py-3 rounded-xl transition-all text-sm shadow-md shadow-blue-500/20 mt-2"
                >
                  {loading ? spinnerBtn : <><span>Reset Password</span><FontAwesomeIcon icon={faArrowRight} className="text-xs" /></>}
                </button>
              </form>
            </>
          )}

          {/* ── STEP 4: Success ── */}
          {step === 4 && (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
                <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 text-3xl" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">Password reset!</h2>
              <p className="text-sm text-slate-500 mb-7 leading-relaxed">
                Your password has been updated successfully.<br />You can now sign in with your new password.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm shadow-md shadow-blue-500/20"
              >
                Back to Sign In
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </Link>
            </div>
          )}

          {/* Back link + step dots */}
          {step < 4 && (
            <div className="mt-7 flex items-center justify-between">
              <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-600 transition-colors">
                <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
                Back to Sign In
              </Link>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3].map(s => (
                  <div
                    key={s}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      s === step ? 'w-5 bg-blue-500' : s < step ? 'w-3 bg-blue-300' : 'w-3 bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          © 2025 WorkSphere HR ·{' '}
          <span className="hover:text-slate-600 cursor-pointer transition-colors">Privacy</span>{' '}
          ·{' '}
          <span className="hover:text-slate-600 cursor-pointer transition-colors">Terms</span>
        </p>

      </div>
    </div>
  );
}
