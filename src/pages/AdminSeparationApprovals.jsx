import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUserMinus,
  faCircleCheck,
  faXmark,
  faCalendarDays,
  faClock,
  faCheck,
  faCircleXmark,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import { EMPLOYEES } from '../data/employees';

function getAvatar(employeeId) {
  const emp = EMPLOYEES.find(e => e.id === employeeId);
  return emp?.img || null;
}

function fmt(d) {
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

const INITIAL_REQUESTS = [
  {
    id: 'sep-4',
    employeeId: 'sarah-chen',
    employeeName: 'Sarah Chen',
    employeeTitle: 'Frontend Developer',
    department: 'Engineering',
    lastWorkingDate: '2026-04-25',
    noticePeriod: 34,
    reason: 'Resignation',
    note: 'Moving to a different city.',
    submittedOn: '2026-03-15',
    managerApprovedOn: '2026-03-16',
    managerName: 'David Lee',
    status: 'pending_admin',
  },
  {
    id: 'sep-5',
    employeeId: 'maria-rodriguez',
    employeeName: 'Maria Rodriguez',
    employeeTitle: 'HR Specialist',
    department: 'Human Resources',
    lastWorkingDate: '2026-05-01',
    noticePeriod: 40,
    reason: 'Personal Reasons',
    note: '',
    submittedOn: '2026-03-12',
    managerApprovedOn: '2026-03-14',
    managerName: 'James Park',
    status: 'pending_admin',
  },
  {
    id: 'sep-6',
    employeeId: 'lisa-moore',
    employeeName: 'Lisa Moore',
    employeeTitle: 'UX Designer',
    department: 'Design',
    lastWorkingDate: '2026-04-15',
    noticePeriod: 24,
    reason: 'Higher Education',
    note: 'Accepted into a masters program.',
    submittedOn: '2026-03-10',
    managerApprovedOn: '2026-03-11',
    managerName: 'Sarah Jenkins',
    status: 'approved',
    adminApprovedOn: '2026-03-12',
  },
];

const REASON_COLORS = {
  'Resignation':       'bg-rose-50 text-rose-700',
  'Better Opportunity':'bg-violet-50 text-violet-700',
  'Personal Reasons':  'bg-orange-50 text-orange-700',
  'Higher Education':  'bg-blue-50 text-blue-700',
  'Health':            'bg-red-50 text-red-700',
  'Relocation':        'bg-teal-50 text-teal-700',
  'Other':             'bg-slate-100 text-slate-600',
};

function Toast({ msg, onDismiss }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-xs">
      <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 flex-shrink-0" />
      <p className="text-sm font-medium text-slate-800 flex-1">{msg}</p>
      <button onClick={onDismiss} className="text-slate-300 hover:text-slate-500"><FontAwesomeIcon icon={faXmark} /></button>
    </div>
  );
}

function RequestCard({ req, onApprove, onReject }) {
  const [rejecting, setRejecting] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const avatar = getAvatar(req.employeeId);
  const isPending = req.status === 'pending_admin';

  return (
    <div className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${isPending ? 'border-slate-200' : 'border-slate-100'}`}>
      <div className="px-6 py-5">
        {/* Employee info */}
        <div className="flex items-start gap-4 mb-4">
          {avatar
            ? <img src={avatar} alt={req.employeeName} className="w-11 h-11 rounded-full object-cover border-2 border-slate-100 flex-shrink-0" />
            : <div className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm flex-shrink-0">{req.employeeName[0]}</div>
          }
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-semibold text-slate-900 text-sm">{req.employeeName}</p>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${REASON_COLORS[req.reason] || 'bg-slate-100 text-slate-600'}`}>
                {req.reason}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{req.employeeTitle} · {req.department}</p>
          </div>
          {req.status === 'approved' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 flex-shrink-0">
              <FontAwesomeIcon icon={faCircleCheck} className="text-[10px]" />Separation Confirmed
            </span>
          )}
          {req.status === 'rejected' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-600 flex-shrink-0">
              <FontAwesomeIcon icon={faCircleXmark} className="text-[10px]" />Rejected
            </span>
          )}
        </div>

        {/* L1 approved badge */}
        <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-1.5 w-fit mb-3">
          <FontAwesomeIcon icon={faShieldHalved} className="text-emerald-500 text-xs" />
          <p className="text-xs text-emerald-700 font-medium">
            Manager approved by <span className="font-semibold">{req.managerName}</span> on {fmt(req.managerApprovedOn)}
          </p>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-3">
          <span className="flex items-center gap-1.5">
            <FontAwesomeIcon icon={faCalendarDays} className="text-slate-400" />
            LWD: <span className="font-medium text-slate-700">{fmt(req.lastWorkingDate)}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <FontAwesomeIcon icon={faClock} className="text-slate-400" />
            Notice: <span className="font-medium text-slate-700">{req.noticePeriod} days</span>
          </span>
          <span>Submitted: {fmt(req.submittedOn)}</span>
          {req.adminApprovedOn && (
            <span>Approved: {fmt(req.adminApprovedOn)}</span>
          )}
        </div>

        {req.note && (
          <p className="text-xs text-slate-500 italic bg-slate-50 rounded-lg px-3 py-2 mb-3">"{req.note}"</p>
        )}
        {req.rejectedReason && (
          <p className="text-xs text-red-600 bg-red-50 rounded-lg px-3 py-2 mb-3">Rejection reason: {req.rejectedReason}</p>
        )}

        {/* Actions */}
        {isPending && !rejecting && (
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => onApprove(req.id)}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-colors"
            >
              <FontAwesomeIcon icon={faCheck} />
              Approve Separation
            </button>
            <button
              onClick={() => setRejecting(true)}
              className="flex items-center gap-1.5 px-4 py-2 border border-red-200 text-red-500 hover:bg-red-50 rounded-xl text-xs font-semibold transition-colors"
            >
              <FontAwesomeIcon icon={faXmark} />
              Reject
            </button>
          </div>
        )}

        {isPending && rejecting && (
          <div className="pt-1 space-y-2">
            <textarea
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
              placeholder="Reason for rejection..."
              rows={2}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent resize-none"
            />
            <div className="flex gap-2">
              <button
                onClick={() => { onReject(req.id, rejectReason); setRejecting(false); setRejectReason(''); }}
                className="flex items-center gap-1.5 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                <FontAwesomeIcon icon={faXmark} />
                Confirm Rejection
              </button>
              <button
                onClick={() => { setRejecting(false); setRejectReason(''); }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminSeparationApprovals() {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [tab, setTab] = useState('pending');
  const [toast, setToast] = useState(null);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  function handleApprove(id) {
    const today = new Date().toISOString().split('T')[0];
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'approved', adminApprovedOn: today } : r));
    showToast('Separation approved. Employee will be notified.');
  }

  function handleReject(id, reason) {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected', rejectedReason: reason || 'No reason provided.' } : r));
    showToast('Separation request rejected.');
  }

  const pending  = requests.filter(r => r.status === 'pending_admin');
  const approved = requests.filter(r => r.status === 'approved');
  const rejected = requests.filter(r => r.status === 'rejected');

  const visible = tab === 'pending'  ? pending
    : tab === 'approved' ? approved
    : tab === 'rejected' ? rejected
    : requests;

  const TABS = [
    { key: 'pending',  label: 'Pending',  count: pending.length },
    { key: 'approved', label: 'Approved', count: approved.length },
    { key: 'rejected', label: 'Rejected', count: rejected.length },
    { key: 'all',      label: 'All',      count: requests.length },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faUserMinus} className="text-rose-500" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Separation Approvals</h1>
        </div>
        <p className="text-sm text-slate-500 ml-12">Level 2 — Final approval for all employee separations.</p>

        {/* Stats */}
        <div className="flex gap-3 mt-4 ml-12">
          {[
            { label: 'Pending Final Approval', val: pending.length,  color: 'text-orange-600 bg-orange-50 border-orange-100' },
            { label: 'Confirmed This Month',   val: approved.length, color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
            { label: 'Rejected',               val: rejected.length, color: 'text-red-600 bg-red-50 border-red-100' },
          ].map(s => (
            <div key={s.label} className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold ${s.color}`}>
              <span className="text-base font-bold">{s.val}</span>
              <span className="font-medium opacity-80">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-4 ml-12">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                tab === t.key ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {t.label}
              {t.count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${tab === t.key ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {visible.length === 0 && (
            <div className="text-center py-16 text-slate-400 text-sm">No separation requests here.</div>
          )}
          {visible.map(req => (
            <RequestCard key={req.id} req={req} onApprove={handleApprove} onReject={handleReject} />
          ))}
        </div>
      </div>

      {toast && <Toast msg={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
