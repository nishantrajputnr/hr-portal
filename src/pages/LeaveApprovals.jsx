import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarCheck,
  faMagnifyingGlass,
  faCheck,
  faXmark,
  faCircleCheck,
  faCircleXmark,
  faClock,
  faChevronDown,
  faChevronUp,
  faRotateLeft,
} from '@fortawesome/free-solid-svg-icons';
import { faCalendarDays } from '@fortawesome/free-regular-svg-icons';
import { EMPLOYEES } from '../data/employees';

const CURRENT_USER_ID = 'sarah-jenkins';
const DIRECT_REPORTS = EMPLOYEES.filter(e => e.managerId === CURRENT_USER_ID);

const LEAVE_TYPES = {
  annual:   { label: 'Annual Leave',    color: 'bg-blue-50 text-blue-700' },
  sick:     { label: 'Sick Leave',      color: 'bg-red-50 text-red-600' },
  casual:   { label: 'Casual Leave',    color: 'bg-amber-50 text-amber-700' },
  earned:   { label: 'Earned Leave',    color: 'bg-violet-50 text-violet-700' },
  lop:      { label: 'Loss of Pay',     color: 'bg-slate-100 text-slate-600' },
  paternity:{ label: 'Paternity Leave', color: 'bg-emerald-50 text-emerald-700' },
};

const MOCK_REQUESTS = [
  {
    id: 'lr-1',
    employeeId: 'david-lee',
    type: 'annual',
    from: '2026-03-25',
    to: '2026-03-27',
    days: 3,
    reason: 'Family vacation planned in advance.',
    status: 'pending',
    appliedOn: '2026-03-18',
  },
  {
    id: 'lr-2',
    employeeId: 'james-park',
    type: 'sick',
    from: '2026-03-20',
    to: '2026-03-21',
    days: 2,
    reason: 'Fever and cold, doctor advised rest.',
    status: 'pending',
    appliedOn: '2026-03-19',
  },
  {
    id: 'lr-3',
    employeeId: 'lisa-moore',
    type: 'casual',
    from: '2026-04-01',
    to: '2026-04-01',
    days: 1,
    reason: 'Personal work.',
    status: 'pending',
    appliedOn: '2026-03-21',
  },
  {
    id: 'lr-4',
    employeeId: 'david-lee',
    type: 'earned',
    from: '2026-02-10',
    to: '2026-02-12',
    days: 3,
    reason: 'Attending a conference in Bangalore.',
    status: 'approved',
    appliedOn: '2026-02-03',
    actionOn: '2026-02-04',
    comment: 'Approved. Please ensure the sprint is covered.',
  },
  {
    id: 'lr-5',
    employeeId: 'james-park',
    type: 'annual',
    from: '2026-01-15',
    to: '2026-01-19',
    days: 5,
    reason: 'New year vacation.',
    status: 'approved',
    appliedOn: '2026-01-02',
    actionOn: '2026-01-03',
    comment: '',
  },
  {
    id: 'lr-6',
    employeeId: 'lisa-moore',
    type: 'lop',
    from: '2026-03-05',
    to: '2026-03-05',
    days: 1,
    reason: 'Urgent personal emergency.',
    status: 'rejected',
    appliedOn: '2026-03-04',
    actionOn: '2026-03-04',
    comment: 'We have the product review on the same day. Please reschedule.',
  },
  {
    id: 'lr-7',
    employeeId: 'david-lee',
    type: 'casual',
    from: '2026-04-07',
    to: '2026-04-07',
    days: 1,
    reason: "Child's school function.",
    status: 'pending',
    appliedOn: '2026-03-22',
  },
  {
    id: 'lr-8',
    employeeId: 'lisa-moore',
    type: 'sick',
    from: '2026-02-18',
    to: '2026-02-19',
    days: 2,
    reason: "Migraine — doctor's note attached.",
    status: 'approved',
    appliedOn: '2026-02-17',
    actionOn: '2026-02-17',
    comment: 'Take care, rest well.',
  },
  // Employee-initiated revoke request
  {
    id: 'lr-9',
    employeeId: 'david-lee',
    type: 'earned',
    from: '2026-02-10',
    to: '2026-02-12',
    days: 3,
    reason: 'Attending a conference in Bangalore.',
    status: 'revoke_pending',
    appliedOn: '2026-02-03',
    actionOn: '2026-02-04',
    comment: 'Approved. Please ensure the sprint is covered.',
    revokeReason: 'Conference got cancelled — will be working from office those days.',
  },
];

function formatDate(str) {
  if (!str) return '';
  const d = new Date(str);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function dayLabel(n) { return `${n} day${n !== 1 ? 's' : ''}`; }

const STATUS_META = {
  pending:       { label: 'Pending',         icon: faClock,       color: 'bg-amber-50 text-amber-700 border-amber-200' },
  approved:      { label: 'Approved',        icon: faCircleCheck,  color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  rejected:      { label: 'Rejected',        icon: faCircleXmark,  color: 'bg-red-50 text-red-600 border-red-200' },
  revoke_pending:{ label: 'Revoke Requested',icon: faRotateLeft,   color: 'bg-orange-50 text-orange-700 border-orange-200' },
  revoked:       { label: 'Revoked',         icon: faRotateLeft,   color: 'bg-slate-100 text-slate-500 border-slate-200' },
};

function StatusBadge({ status }) {
  const m = STATUS_META[status] ?? STATUS_META.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${m.color}`}>
      <FontAwesomeIcon icon={m.icon} />
      {m.label}
    </span>
  );
}

function RequestCard({ request, employee, onApprove, onReject, onApproveRevoke, onRejectRevoke, onManagerRevoke }) {
  const [expanded, setExpanded] = useState(false);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(null);

  const leaveMeta = LEAVE_TYPES[request.type] ?? { label: request.type, color: 'bg-slate-100 text-slate-600' };
  const isPending = request.status === 'pending';
  const isRevokePending = request.status === 'revoke_pending';
  const isApproved = request.status === 'approved';
  const actionable = isPending || isRevokePending;

  function handleAction(action) {
    setLoading(action);
    setTimeout(() => {
      setLoading(null);
      if (action === 'approve') onApprove(request.id, comment);
      else if (action === 'reject') onReject(request.id, comment);
      else if (action === 'approve_revoke') onApproveRevoke(request.id, comment);
      else if (action === 'reject_revoke') onRejectRevoke(request.id, comment);
      setComment('');
      setExpanded(false);
    }, 600);
  }

  return (
    <div className={`bg-white border rounded-2xl overflow-hidden transition-all ${
      actionable ? 'border-slate-200 shadow-sm' : 'border-slate-100'
    }`}>
      {/* Revoke request banner */}
      {isRevokePending && (
        <div className="px-5 pt-3 pb-0">
          <div className="flex items-start gap-2 bg-orange-50 border border-orange-200 rounded-xl px-3 py-2.5">
            <FontAwesomeIcon icon={faRotateLeft} className="text-orange-500 mt-0.5 flex-shrink-0 text-xs" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-orange-700">Employee requested revocation</p>
              <p className="text-xs text-orange-600 mt-0.5">{request.revokeReason}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main row */}
      <div className="px-5 py-4 flex items-center gap-4">
        <img src={employee.img} alt={employee.name} className="w-10 h-10 rounded-full object-cover border border-slate-100 flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-semibold text-slate-800">{employee.name}</p>
            <span className="text-slate-300">·</span>
            <p className="text-xs text-slate-400">{employee.title}</p>
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${leaveMeta.color}`}>
              {leaveMeta.label}
            </span>
            <span className="text-xs text-slate-500">
              <FontAwesomeIcon icon={faCalendarDays} className="mr-1 text-slate-400" />
              {formatDate(request.from)}
              {request.from !== request.to && <> – {formatDate(request.to)}</>}
            </span>
            <span className="text-xs text-slate-400">· {dayLabel(request.days)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 flex-wrap justify-end">
          <StatusBadge status={request.status} />

          {/* Manager-initiated revoke on approved leaves */}
          {isApproved && (
            <button
              type="button"
              onClick={() => { onManagerRevoke(request.id); }}
              className="flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-orange-600 hover:bg-orange-50 px-2 py-1 rounded-lg border border-transparent hover:border-orange-200 transition-all"
            >
              <FontAwesomeIcon icon={faRotateLeft} className="text-[10px]" />
              Revoke
            </button>
          )}

          {actionable && (
            <button
              type="button"
              onClick={() => setExpanded(p => !p)}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <FontAwesomeIcon icon={expanded ? faChevronUp : faChevronDown} className="text-xs" />
            </button>
          )}
        </div>
      </div>

      {/* Reason row */}
      <div className="px-5 pb-4 -mt-1">
        <p className="text-xs text-slate-500 line-clamp-2">
          <span className="font-medium text-slate-400">Reason:</span> {request.reason}
        </p>
        {!actionable && request.comment && (
          <p className="text-xs text-slate-400 mt-1 italic">
            <span className="font-medium not-italic">Your note:</span> {request.comment}
          </p>
        )}
        <p className="text-[11px] text-slate-300 mt-1">
          Applied {formatDate(request.appliedOn)}
          {request.actionOn && <> · Actioned {formatDate(request.actionOn)}</>}
        </p>
      </div>

      {/* Action panel */}
      {actionable && expanded && (
        <div className="border-t border-dashed border-slate-200 bg-slate-50/60 px-5 py-4 space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Comment <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              rows={2}
              placeholder="Add a note for the employee…"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            />
          </div>
          <div className="flex items-center gap-2 justify-end">
            {isPending && (
              <>
                <button type="button" onClick={() => handleAction('reject')} disabled={!!loading}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors disabled:opacity-50">
                  {loading === 'reject' ? <span className="w-3 h-3 border-2 border-red-300 border-t-red-600 rounded-full animate-spin" /> : <FontAwesomeIcon icon={faXmark} className="text-xs" />}
                  Reject
                </button>
                <button type="button" onClick={() => handleAction('approve')} disabled={!!loading}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-500/20 disabled:opacity-50">
                  {loading === 'approve' ? <span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <FontAwesomeIcon icon={faCheck} className="text-xs" />}
                  Approve
                </button>
              </>
            )}
            {isRevokePending && (
              <>
                <button type="button" onClick={() => handleAction('reject_revoke')} disabled={!!loading}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors disabled:opacity-50">
                  {loading === 'reject_revoke' ? <span className="w-3 h-3 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" /> : <FontAwesomeIcon icon={faXmark} className="text-xs" />}
                  Keep Approved
                </button>
                <button type="button" onClick={() => handleAction('approve_revoke')} disabled={!!loading}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 transition-colors shadow-sm disabled:opacity-50">
                  {loading === 'approve_revoke' ? <span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <FontAwesomeIcon icon={faRotateLeft} className="text-xs" />}
                  Approve Revoke
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function LeaveApprovals() {
  const [requests, setRequests] = useState(MOCK_REQUESTS);
  const [filter, setFilter] = useState('pending');
  const [search, setSearch] = useState('');

  const today = new Date().toISOString().slice(0, 10);

  function handleApprove(id, comment) {
    setRequests(p => p.map(r => r.id === id ? { ...r, status: 'approved', actionOn: today, comment } : r));
  }
  function handleReject(id, comment) {
    setRequests(p => p.map(r => r.id === id ? { ...r, status: 'rejected', actionOn: today, comment } : r));
  }
  function handleApproveRevoke(id, comment) {
    setRequests(p => p.map(r => r.id === id ? { ...r, status: 'revoked', actionOn: today, comment } : r));
  }
  function handleRejectRevoke(id, comment) {
    setRequests(p => p.map(r => r.id === id ? { ...r, status: 'approved', actionOn: today, comment } : r));
  }
  function handleManagerRevoke(id) {
    setRequests(p => p.map(r => r.id === id ? { ...r, status: 'revoked', actionOn: today } : r));
  }

  const pendingCount = requests.filter(r => r.status === 'pending' || r.status === 'revoke_pending').length;

  const filtered = requests.filter(r => {
    const matchStatus = filter === 'all'
      || (filter === 'pending' && (r.status === 'pending' || r.status === 'revoke_pending'))
      || r.status === filter;
    const emp = DIRECT_REPORTS.find(e => e.id === r.employeeId);
    const matchSearch = !search || emp?.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const FILTER_TABS = [
    { key: 'pending',  label: 'Pending',  count: pendingCount },
    { key: 'approved', label: 'Approved' },
    { key: 'rejected', label: 'Rejected' },
    { key: 'revoked',  label: 'Revoked' },
    { key: 'all',      label: 'All' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faCalendarCheck} className="text-emerald-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Leave Approvals</h1>
          {pendingCount > 0 && (
            <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {pendingCount}
            </span>
          )}
        </div>
        <p className="text-sm text-slate-500 ml-12">
          Leave requests from your direct reports — {DIRECT_REPORTS.map(e => e.name).join(', ')}.
        </p>
      </div>

      {/* Filters + Search */}
      <div className="flex-shrink-0 px-8 py-4 bg-white border-b border-slate-100 flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          {FILTER_TABS.map(tab => (
            <button key={tab.key} onClick={() => setFilter(tab.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all
                ${filter === tab.key ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              {tab.label}
              {tab.count > 0 && (
                <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none
                  ${filter === tab.key ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-xs">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-slate-400 text-sm" />
          </span>
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search employee…"
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
              <FontAwesomeIcon icon={faCalendarDays} className="text-slate-300 text-xl" />
            </div>
            <p className="text-sm font-medium text-slate-500">No {filter !== 'all' ? filter : ''} leave requests</p>
            <p className="text-xs text-slate-400 mt-1">
              {filter === 'pending' ? 'All caught up!' : 'Nothing to show here.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-w-2xl mx-auto">
            {filtered.map(req => {
              const emp = DIRECT_REPORTS.find(e => e.id === req.employeeId);
              if (!emp) return null;
              return (
                <RequestCard
                  key={req.id}
                  request={req}
                  employee={emp}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onApproveRevoke={handleApproveRevoke}
                  onRejectRevoke={handleRejectRevoke}
                  onManagerRevoke={handleManagerRevoke}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
