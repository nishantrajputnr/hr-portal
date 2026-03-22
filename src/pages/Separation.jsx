import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDoorOpen,
  faCircleCheck,
  faCircleXmark,
  faClock,
  faTriangleExclamation,
  faCalendarDays,
  faArrowRight,
  faRotateLeft,
} from '@fortawesome/free-solid-svg-icons';

const REASONS = [
  'Resignation',
  'Personal Reasons',
  'Higher Education',
  'Health',
  'Relocation',
  'Other',
];

// Logged-in employee
const CURRENT_EMPLOYEE = {
  id: 'sarah-chen',
  name: 'Sarah Chen',
  title: 'Frontend Developer',
  managerId: 'david-lee',
  managerName: 'David Lee',
};

function diffDays(from, to) {
  const a = new Date(from), b = new Date(to);
  return Math.max(0, Math.round((b - a) / 86400000));
}

function fmt(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ── Status stepper ────────────────────────────────
function Step({ label, sub, state }) {
  // state: 'done' | 'active' | 'pending' | 'rejected' | 'skipped'
  const circle = {
    done:     'bg-emerald-500 border-emerald-500 text-white',
    active:   'bg-blue-500 border-blue-500 text-white animate-pulse',
    pending:  'bg-white border-slate-300 text-slate-400',
    rejected: 'bg-red-500 border-red-500 text-white',
    skipped:  'bg-slate-100 border-slate-200 text-slate-400',
  }[state];

  const icon = {
    done:     faCircleCheck,
    active:   faClock,
    pending:  faClock,
    rejected: faCircleXmark,
    skipped:  faArrowRight,
  }[state];

  const labelColor = {
    done:    'text-emerald-700',
    active:  'text-blue-700',
    pending: 'text-slate-500',
    rejected:'text-red-600',
    skipped: 'text-slate-400',
  }[state];

  return (
    <div className="flex flex-col items-center gap-1.5 flex-1">
      <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${circle}`}>
        <FontAwesomeIcon icon={icon} className="text-sm" />
      </div>
      <p className={`text-xs font-semibold text-center ${labelColor}`}>{label}</p>
      {sub && <p className="text-[10px] text-slate-400 text-center">{sub}</p>}
    </div>
  );
}

function StepConnector({ done }) {
  return (
    <div className={`h-0.5 flex-1 mt-5 mx-1 rounded-full transition-colors ${done ? 'bg-emerald-400' : 'bg-slate-200'}`} />
  );
}

// ── Main ─────────────────────────────────────────
export function Separation() {
  const [request, setRequest] = useState(null);
  const [form, setForm] = useState({ lastWorkingDate: '', reason: '', note: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  function noticeDays() {
    if (!form.lastWorkingDate) return null;
    return diffDays(today, form.lastWorkingDate);
  }

  function validate() {
    const e = {};
    if (!form.lastWorkingDate) e.lastWorkingDate = 'Required';
    else if (form.lastWorkingDate <= today) e.lastWorkingDate = 'Must be a future date';
    if (!form.reason) e.reason = 'Required';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRequest({
        id: 'sep-new',
        status: CURRENT_EMPLOYEE.managerId ? 'pending_manager' : 'pending_admin',
        lastWorkingDate: form.lastWorkingDate,
        noticePeriod: noticeDays(),
        reason: form.reason,
        note: form.note,
        createdAt: today,
      });
    }, 800);
  }

  function handleWithdraw() {
    setRequest(null);
    setForm({ lastWorkingDate: '', reason: '', note: '' });
    setErrors({});
  }

  // ── Status tracker ──────────────────────────────
  if (request) {
    const { status } = request;
    const hasManager = !!CURRENT_EMPLOYEE.managerId;

    const step1State = 'done';
    let step2State = 'skipped';
    if (hasManager) {
      if (status === 'pending_manager') step2State = 'active';
      else if (status === 'pending_admin' || status === 'approved') step2State = 'done';
      else if (status === 'rejected') step2State = 'rejected';
    }
    let step3State = 'pending';
    if (status === 'pending_admin') step3State = 'active';
    else if (status === 'approved') step3State = 'done';
    else if (status === 'rejected' && !hasManager) step3State = 'rejected';
    else if (status === 'rejected' && step2State === 'done') step3State = 'rejected';

    const canWithdraw = status === 'pending_manager' || status === 'pending_admin';

    return (
      <div className="flex flex-col h-full">
        <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center">
                  <FontAwesomeIcon icon={faDoorOpen} className="text-rose-500" />
                </div>
                <h1 className="text-xl font-bold text-slate-900">Separation Request</h1>
              </div>
              <p className="text-sm text-slate-500 ml-12">Track the status of your separation request.</p>
            </div>
            {canWithdraw && (
              <button
                onClick={handleWithdraw}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 text-sm font-semibold transition-colors"
              >
                <FontAwesomeIcon icon={faRotateLeft} className="text-xs" />
                Withdraw Request
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="max-w-2xl mx-auto space-y-5">

            {/* Stepper */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-8 py-6">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-6">Approval Progress</p>
              <div className="flex items-start">
                <Step label="Submitted" sub={fmt(request.createdAt)} state={step1State} />
                <StepConnector done={step2State === 'done' || step2State === 'skipped'} />
                <Step
                  label="Manager Approval"
                  sub={hasManager ? CURRENT_EMPLOYEE.managerName : 'N/A'}
                  state={step2State}
                />
                <StepConnector done={step3State === 'done'} />
                <Step label="Admin Approval" sub="Company Admin" state={step3State} />
              </div>

              {status === 'approved' && (
                <div className="mt-6 flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3">
                  <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 flex-shrink-0" />
                  <p className="text-sm font-semibold text-emerald-800">Separation confirmed. Your last working day is {fmt(request.lastWorkingDate)}.</p>
                </div>
              )}
              {status === 'rejected' && (
                <div className="mt-6 flex items-center gap-3 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                  <FontAwesomeIcon icon={faTriangleExclamation} className="text-red-400 flex-shrink-0" />
                  <p className="text-sm font-semibold text-red-700">Your separation request was rejected.</p>
                </div>
              )}
            </div>

            {/* Summary card */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-7 py-5">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Request Summary</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Last Working Date', value: fmt(request.lastWorkingDate) },
                  { label: 'Notice Period', value: `${request.noticePeriod} days` },
                  { label: 'Reason', value: request.reason },
                  { label: 'Submitted On', value: fmt(request.createdAt) },
                ].map(row => (
                  <div key={row.label}>
                    <p className="text-xs text-slate-400 mb-0.5">{row.label}</p>
                    <p className="text-sm font-semibold text-slate-800">{row.value}</p>
                  </div>
                ))}
                {request.note && (
                  <div className="col-span-2">
                    <p className="text-xs text-slate-400 mb-0.5">Additional Note</p>
                    <p className="text-sm text-slate-600 italic">{request.note}</p>
                  </div>
                )}
              </div>
            </div>

            {status === 'rejected' && (
              <button
                onClick={handleWithdraw}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
              >
                Raise New Request
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Form ─────────────────────────────────────────
  return (
    <div className="flex flex-col h-full">
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faDoorOpen} className="text-rose-500" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Separation Request</h1>
        </div>
        <p className="text-sm text-slate-500 ml-12">Submit a request to initiate your separation from the company.</p>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Info banner */}
            <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
              <FontAwesomeIcon icon={faTriangleExclamation} className="text-blue-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-blue-700 leading-relaxed">
                {CURRENT_EMPLOYEE.managerId
                  ? `Your request will first go to ${CURRENT_EMPLOYEE.managerName} for approval, followed by the Company Admin.`
                  : 'Your request will go directly to the Company Admin for approval.'}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-7 pt-6 pb-7">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faDoorOpen} className="text-rose-500 text-sm" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Separation Details</p>
                  <p className="text-xs text-slate-400">Fill in the details for your separation request</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Last Working Date */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Last Working Date <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FontAwesomeIcon icon={faCalendarDays} className="text-slate-400 text-sm" />
                    </span>
                    <input
                      type="date"
                      value={form.lastWorkingDate}
                      min={today}
                      onChange={e => { setForm(p => ({ ...p, lastWorkingDate: e.target.value })); setErrors(p => { const n = {...p}; delete n.lastWorkingDate; return n; }); }}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
                        ${errors.lastWorkingDate ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                    />
                  </div>
                  {errors.lastWorkingDate && <p className="text-xs text-red-500 mt-1">{errors.lastWorkingDate}</p>}
                </div>

                {/* Notice Period */}
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Notice Period</label>
                  <div className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500">
                    {noticeDays() !== null ? `${noticeDays()} days` : '— select last working date'}
                  </div>
                </div>

                {/* Reason */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Reason for Separation <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={form.reason}
                    onChange={e => { setForm(p => ({ ...p, reason: e.target.value })); setErrors(p => { const n = {...p}; delete n.reason; return n; }); }}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all
                      ${errors.reason ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white'}`}
                  >
                    <option value="">Select a reason</option>
                    {REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.reason && <p className="text-xs text-red-500 mt-1">{errors.reason}</p>}
                </div>

                {/* Note */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Additional Note <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    value={form.note}
                    onChange={e => setForm(p => ({ ...p, note: e.target.value }))}
                    placeholder="Any additional context you'd like to share..."
                    rows={3}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
                  />
                </div>

              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 disabled:bg-rose-400 text-white font-semibold py-3.5 rounded-xl text-sm transition-colors shadow-md shadow-rose-500/20"
            >
              {loading
                ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : <><FontAwesomeIcon icon={faDoorOpen} />Submit Separation Request</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
