import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuilding,
  faGlobe,
  faMapPin,
  faEnvelope,
  faCircleCheck,
  faChevronDown,
  faShieldHalved,
  faUser,
} from '@fortawesome/free-solid-svg-icons';

const INDUSTRIES = [
  'Technology', 'Finance & Banking', 'Healthcare', 'Education',
  'Manufacturing', 'Retail & E-commerce', 'Real Estate',
  'Media & Entertainment', 'Logistics & Supply Chain', 'Other',
];

const COMPANY_SIZES = ['1–10', '11–50', '51–200', '201–500', '501–1000', '1000+'];

export function CompanyOnboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    companyName: '',
    industry: '',
    size: '',
    website: '',
    city: '',
    state: '',
    adminName: '',
    adminEmail: '',
  });

  function setField(field) {
    return (e) => {
      setForm(p => ({ ...p, [field]: e.target.value }));
      setErrors(p => { const n = { ...p }; delete n[field]; return n; });
    };
  }

  function validate() {
    const e = {};
    if (!form.companyName.trim()) e.companyName = 'Required';
    if (!form.industry) e.industry = 'Required';
    if (!form.size) e.size = 'Required';
    if (!form.adminName.trim()) e.adminName = 'Required';
    if (!form.adminEmail.trim()) e.adminEmail = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.adminEmail)) e.adminEmail = 'Invalid email';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1200);
  }

  // ── Success ──
  if (done) {
    return (
      <div className="flex-1 overflow-y-auto flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-10 max-w-sm w-full text-center">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 text-3xl" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Company onboarded!</h2>
          <p className="text-slate-500 text-sm mb-8 leading-relaxed">
            <span className="font-semibold text-slate-700">{form.companyName}</span> is live on WorkSphere.
            An invite email has been sent to <span className="font-semibold text-slate-700">{form.adminEmail}</span> — they'll set their password on first login.
          </p>
          <div className="bg-slate-50 rounded-xl p-4 text-left mb-8 space-y-2.5">
            {[
              { label: 'Company', value: form.companyName },
              { label: 'Industry', value: form.industry },
              { label: 'Size', value: form.size + ' employees' },
              { label: 'Admin', value: form.adminName },
              { label: 'Admin email', value: form.adminEmail },
            ].map(row => (
              <div key={row.label} className="flex items-center justify-between text-sm">
                <span className="text-slate-400">{row.label}</span>
                <span className="font-medium text-slate-800 truncate ml-4 max-w-[180px]">{row.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => { setDone(false); setForm({ companyName:'', industry:'', size:'', website:'', city:'', state:'', adminName:'', adminEmail:'' }); }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
            >
              Onboard another company
            </button>
            <Link to="/" className="block text-center text-sm text-slate-500 hover:text-slate-700 py-2 transition-colors">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Form ──
  return (
    <div className="flex flex-col h-full">
      {/* Page header */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faBuilding} className="text-blue-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Onboard Company</h1>
        </div>
        <p className="text-sm text-slate-500 ml-12">Register a new company and create their admin account.</p>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Company Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-7 pt-6 pb-2">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faBuilding} className="text-blue-600 text-sm" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Company Information</p>
                  <p className="text-xs text-slate-400">Basic details about the company</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6">

                {/* Company Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Company Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.companyName}
                    onChange={setField('companyName')}
                    placeholder="e.g. Acme Technologies Pvt. Ltd."
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
                      ${errors.companyName ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                  />
                  {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
                </div>

                {/* Industry */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Industry <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={form.industry}
                      onChange={setField('industry')}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all
                        ${errors.industry ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white'}`}
                    >
                      <option value="">Select industry</option>
                      {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                    </select>
                    <FontAwesomeIcon icon={faChevronDown} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none" />
                  </div>
                  {errors.industry && <p className="text-xs text-red-500 mt-1">{errors.industry}</p>}
                </div>

                {/* Company Size */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Company Size <span className="text-red-400">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {COMPANY_SIZES.map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => { setForm(p => ({ ...p, size: s })); setErrors(p => { const n = {...p}; delete n.size; return n; }); }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all
                          ${form.size === s
                            ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {errors.size && <p className="text-xs text-red-500 mt-1">{errors.size}</p>}
                </div>

                {/* Website */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Website <span className="text-slate-400 font-normal">(optional)</span></label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FontAwesomeIcon icon={faGlobe} className="text-slate-400 text-sm" />
                    </span>
                    <input
                      type="url"
                      value={form.website}
                      onChange={setField('website')}
                      placeholder="https://yourcompany.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">City <span className="text-slate-400 font-normal">(optional)</span></label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FontAwesomeIcon icon={faMapPin} className="text-slate-400 text-sm" />
                    </span>
                    <input
                      type="text"
                      value={form.city}
                      onChange={setField('city')}
                      placeholder="e.g. Bangalore"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* State */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">State <span className="text-slate-400 font-normal">(optional)</span></label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={setField('state')}
                    placeholder="e.g. Karnataka"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

              </div>
            </div>
          </div>

          {/* Admin Account */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-7 pt-6 pb-7">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faShieldHalved} className="text-violet-600 text-sm" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Admin Account</p>
                  <p className="text-xs text-slate-400">This person will manage the company on WorkSphere</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Admin Name */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FontAwesomeIcon icon={faUser} className="text-slate-400 text-sm" />
                    </span>
                    <input
                      type="text"
                      value={form.adminName}
                      onChange={setField('adminName')}
                      placeholder="e.g. Rohit Sharma"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
                        ${errors.adminName ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                    />
                  </div>
                  {errors.adminName && <p className="text-xs text-red-500 mt-1">{errors.adminName}</p>}
                </div>

                {/* Admin Email */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Work Email <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FontAwesomeIcon icon={faEnvelope} className="text-slate-400 text-sm" />
                    </span>
                    <input
                      type="email"
                      value={form.adminEmail}
                      onChange={setField('adminEmail')}
                      placeholder="admin@yourcompany.com"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
                        ${errors.adminEmail ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                    />
                  </div>
                  {errors.adminEmail && <p className="text-xs text-red-500 mt-1">{errors.adminEmail}</p>}
                </div>

                <div className="sm:col-span-2">
                  <div className="flex items-start gap-3 bg-violet-50 border border-violet-100 rounded-xl px-4 py-3">
                    <FontAwesomeIcon icon={faShieldHalved} className="text-violet-500 mt-0.5 flex-shrink-0 text-sm" />
                    <p className="text-xs text-violet-700 leading-relaxed">
                      An invite email will be sent to this address. The admin will set their own password on first login and will have full control over their company's WorkSphere account.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3.5 rounded-xl text-sm transition-colors shadow-md shadow-blue-500/20 mt-2"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <FontAwesomeIcon icon={faCircleCheck} />
                Create Company & Send Invite
              </>
            )}
          </button>

        </form>
        </div>
      </div>
    </div>
  );
}
