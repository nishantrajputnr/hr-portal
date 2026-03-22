import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLayerGroup,
  faLock,
  faEye,
  faEyeSlash,
  faCircleCheck,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';

// Simulate token → user lookup
const TOKEN_MAP = {
  'invite-rohit-abc123': { name: 'Rohit Sharma',   email: 'rohit@acmetech.com',   company: 'Acme Technologies' },
  'invite-priya-def456': { name: 'Priya Mehta',    email: 'priya@acmetech.com',   company: 'Acme Technologies' },
  'invite-demo-xyz000':  { name: 'Demo User',      email: 'demo@worksphere.com',  company: 'WorkSphere Demo'   },
};

const RULES = [
  { label: 'At least 8 characters',       test: (p) => p.length >= 8 },
  { label: 'One uppercase letter',         test: (p) => /[A-Z]/.test(p) },
  { label: 'One number',                   test: (p) => /\d/.test(p) },
  { label: 'One special character',        test: (p) => /[^A-Za-z0-9]/.test(p) },
];

function StrengthBar({ password }) {
  const passed = RULES.filter(r => r.test(password)).length;
  const colors = ['bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-emerald-500'];
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  if (!password) return null;
  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < passed ? colors[passed - 1] : 'bg-slate-200'}`} />
        ))}
      </div>
      {passed > 0 && (
        <p className={`text-xs font-semibold ${['text-red-500','text-orange-500','text-yellow-600','text-emerald-600'][passed-1]}`}>
          {labels[passed - 1]}
        </p>
      )}
    </div>
  );
}

export function SetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || 'invite-demo-xyz000';
  const user = TOKEN_MAP[token] || null;

  const [password, setPassword]     = useState('');
  const [confirm, setConfirm]       = useState('');
  const [showPwd, setShowPwd]       = useState(false);
  const [showCfm, setShowCfm]       = useState(false);
  const [errors, setErrors]         = useState({});
  const [loading, setLoading]       = useState(false);
  const [done, setDone]             = useState(false);

  function validate() {
    const e = {};
    if (!password) {
      e.password = 'Password is required';
    } else {
      const failed = RULES.filter(r => !r.test(password));
      if (failed.length) e.password = failed[0].label + ' required';
    }
    if (!confirm) e.confirm = 'Please confirm your password';
    else if (confirm !== password) e.confirm = 'Passwords do not match';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1000);
  }

  // ── Invalid token ────────────────────────────────
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-10 max-w-sm w-full text-center">
          <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <FontAwesomeIcon icon={faLock} className="text-red-400 text-xl" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Invalid or expired link</h2>
          <p className="text-sm text-slate-500 mb-6">This invite link is no longer valid. Please contact your HR admin to resend the invite.</p>
          <Link to="/login" className="text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  // ── Success ──────────────────────────────────────
  if (done) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-10 max-w-sm w-full text-center">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 text-3xl" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Password set!</h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Welcome to <span className="font-semibold text-slate-700">WorkSphere</span>, {user.name.split(' ')[0]}. Your account is ready.
          </p>
          <Link
            to="/login"
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
          >
            Continue to Login
          </Link>
        </div>
      </div>
    );
  }

  // ── Set password form ────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">

        {/* Logo */}
        <div className="flex items-center gap-3 justify-center">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <FontAwesomeIcon icon={faLayerGroup} className="text-white text-sm" />
          </div>
          <p className="text-xl font-bold text-slate-900">WorkSphere HR</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">

          {/* Welcome banner */}
          <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-6">
            <FontAwesomeIcon icon={faShieldHalved} className="text-blue-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-slate-800">You have been invited to {user.company}</p>
              <p className="text-xs text-slate-500 mt-0.5">Set a password for <span className="font-medium text-slate-700">{user.email}</span></p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                New Password <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <FontAwesomeIcon icon={faLock} className="text-slate-400 text-sm" />
                </span>
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setErrors(p => { const n = {...p}; delete n.password; return n; }); }}
                  placeholder="Create a strong password"
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
                    ${errors.password ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(v => !v)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <FontAwesomeIcon icon={showPwd ? faEyeSlash : faEye} className="text-sm" />
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
              <StrengthBar password={password} />
            </div>

            {/* Password rules checklist */}
            {password && (
              <ul className="space-y-1">
                {RULES.map(rule => {
                  const ok = rule.test(password);
                  return (
                    <li key={rule.label} className={`flex items-center gap-2 text-xs transition-colors ${ok ? 'text-emerald-600' : 'text-slate-400'}`}>
                      <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 transition-all
                        ${ok ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300'}`}>
                        {ok && <FontAwesomeIcon icon={faCircleCheck} className="text-white text-[8px]" />}
                      </span>
                      {rule.label}
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Confirm Password <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <FontAwesomeIcon icon={faLock} className="text-slate-400 text-sm" />
                </span>
                <input
                  type={showCfm ? 'text' : 'password'}
                  value={confirm}
                  onChange={e => { setConfirm(e.target.value); setErrors(p => { const n = {...p}; delete n.confirm; return n; }); }}
                  placeholder="Re-enter your password"
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
                    ${errors.confirm ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowCfm(v => !v)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <FontAwesomeIcon icon={showCfm ? faEyeSlash : faEye} className="text-sm" />
                </button>
              </div>
              {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-xl text-sm transition-colors shadow-md shadow-blue-500/20 mt-2"
            >
              {loading
                ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : 'Set Password & Activate Account'}
            </button>

          </form>
        </div>

        <p className="text-center text-xs text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
