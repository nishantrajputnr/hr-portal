import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFingerprint,
  faMagnifyingGlass,
  faCheck,
  faXmark,
  faCircleCheck,
  faCircleXmark,
  faClock,
  faChevronDown,
  faChevronUp,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import { faCalendarDays } from '@fortawesome/free-regular-svg-icons';
import { EMPLOYEES } from '../data/employees';

const CURRENT_USER_ID = 'sarah-jenkins';
const DIRECT_REPORTS = EMPLOYEES.filter(e => e.managerId === CURRENT_USER_ID);

const REQUEST_TYPE_LABELS = {
  'missed-both':     'Missed Check-in & Out',
  'missed-checkout': 'Missed Check-out',
  'late-in':         'Late Check-in',
  'early-out':       'Early Check-out',
  'work-from-home':  'WFH Not Marked',
};

const REQUEST_TYPE_COLORS = {
  'missed-both':     'bg-red-50 text-red-600',
  'missed-checkout': 'bg-orange-50 text-orange-700',
  'late-in':         'bg-amber-50 text-amber-700',
  'early-out':       'bg-purple-50 text-purple-700',
  'work-from-home':  'bg-blue-50 text-blue-700',
};

const MOCK_REQUESTS = [
  {
    id: 'rr-1',
    employeeId: 'david-lee',
    date: '2026-03-18',
    type: 'missed-both',
    markedIn: '',
    markedOut: '',
    actualIn: '09:30',
    actualOut: '19:00',
    reason: 'Was at client site, forgot to mark attendance.',
    status: 'pending',
    appliedOn: '2026-03-19',
  },
  {
    id: 'rr-2',
    employeeId: 'james-park',
    date: '2026-03-17',
    type: 'late-in',
    markedIn: '10:45',
    markedOut: '19:30',
    actualIn: '09:15',
    actualOut: '19:30',
    reason: 'Traffic jam on highway, was stuck for 1.5 hours.',
    status: 'pending',
    appliedOn: '2026-03-18',
  },
  {
    id: 'rr-3',
    employeeId: 'lisa-moore',
    date: '2026-03-15',
    type: 'missed-checkout',
    markedIn: '09:00',
    markedOut: '',
    actualIn: '09:00',
    actualOut: '18:30',
    reason: 'Phone died, forgot to check out.',
    status: 'pending',
    appliedOn: '2026-03-16',
  },
  {
    id: 'rr-4',
    employeeId: 'david-lee',
    date: '2026-03-10',
    type: 'work-from-home',
    markedIn: '',
    markedOut: '',
    actualIn: '09:00',
    actualOut: '18:00',
    reason: 'Home internet issue — worked from cafe but system not connected to office network.',
    status: 'approved',
    appliedOn: '2026-03-11',
    actionOn: '2026-03-11',
    comment: 'Noted, approved.',
  },
  {
    id: 'rr-5',
    employeeId: 'james-park',
    date: '2026-03-05',
    type: 'missed-both',
    markedIn: '',
    markedOut: '',
    actualIn: '10:00',
    actualOut: '17:00',
    reason: 'Was traveling for client meeting, biometric not available.',
    status: 'rejected',
    appliedOn: '2026-03-06',
    actionOn: '2026-03-06',
    comment: 'Please use mobile app for remote check-in next time.',
  },
  {
    id: 'rr-6',
    employeeId: 'lisa-moore',
    date: '2026-03-20',
    type: 'late-in',
    markedIn: '11:30',
    markedOut: '19:00',
    actualIn: '09:00',
    actualOut: '19:00',
    reason: 'Had a doctor appointment in the morning.',
    status: 'pending',
    appliedOn: '2026-03-21',
  },
];

function formatDate(str) {
  if (!str) return '';
  const d = new Date(str);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

const STATUS_META = {
  pending:  { label: 'Pending',  icon: faClock,        color: 'bg-amber-50 text-amber-700 border-amber-200' },
  approved: { label: 'Approved', icon: faCircleCheck,   color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  rejected: { label: 'Rejected', icon: faCircleXmark,   color: 'bg-red-50 text-red-600 border-red-200' },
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

function TimeComparison({ markedIn, markedOut, actualIn, actualOut }) {
  const dash = '—';
  return (
    <div className="flex items-center gap-2 flex-wrap text-xs">
      <span className="text-slate-400 font-medium">Marked:</span>
      <span className="text-slate-600">
        {markedIn || dash} in / {markedOut || dash} out
      </span>
      <FontAwesomeIcon icon={faArrowRight} className="text-slate-300 text-[10px]" />
      <span className="text-slate-400 font-medium">Actual:</span>
      <span className="text-slate-700 font-semibold">
        {actualIn || dash} in / {actualOut || dash} out
      </span>
    </div>
  );
}

function RequestCard({ request, employee, onApprove, onReject }) {
  const [expanded, setExpanded] = useState(false);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(null);

  const isPending = request.status === 'pending';
  const typeLabel = REQUEST_TYPE_LABELS[request.type] ?? request.type;
  const typeColor = REQUEST_TYPE_COLORS[request.type] ?? 'bg-slate-100 text-slate-600';

  function handleAction(action) {
    setLoading(action);
    setTimeout(() => {
      setLoading(null);
      if (action === 'approve') onApprove(request.id, comment);
      else if (action === 'reject') onReject(request.id, comment);
      setComment('');
      setExpanded(false);
    }, 600);
  }

  return (
    <div className={`bg-white border rounded-2xl overflow-hidden transition-all ${
      isPending ? 'border-slate-200 shadow-sm' : 'border-slate-100'
    }`}>
      {/* Main row */}
      <div className="px-5 py-4 flex items-center gap-4">
        <img
          src={employee.img}
          alt={employee.name}
          className="w-10 h-10 rounded-full object-cover border border-slate-100 flex-shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-semibold text-slate-800">{employee.name}</p>
            <span className="text-slate-300">·</span>
            <p className="text-xs text-slate-400">{employee.title}</p>
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColor}`}>
              {typeLabel}
            </span>
            <span className="text-xs text-slate-500">
              <FontAwesomeIcon icon={faCalendarDays} className="mr-1 text-slate-400" />
              {formatDate(request.date)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 flex-wrap justify-end">
          <StatusBadge status={request.status} />
          {isPending && (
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

      {/* Detail rows */}
      <div className="px-5 pb-4 -mt-1 space-y-1.5">
        <TimeComparison
          markedIn={request.markedIn}
          markedOut={request.markedOut}
          actualIn={request.actualIn}
          actualOut={request.actualOut}
        />
        <p className="text-xs text-slate-500">
          <span className="font-medium text-slate-400">Reason:</span> {request.reason}
        </p>
        {!isPending && request.comment && (
          <p className="text-xs text-slate-400 italic">
            <span className="font-medium not-italic">Your note:</span> {request.comment}
          </p>
        )}
        <p className="text-[11px] text-slate-300">
          Applied {formatDate(request.appliedOn)}
          {request.actionOn && <> · Actioned {formatDate(request.actionOn)}</>}
        </p>
      </div>

      {/* Action panel */}
      {isPending && expanded && (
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
            <button
              type="button"
              onClick={() => handleAction('reject')}
              disabled={!!loading}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors disabled:opacity-50"
            >
              {loading === 'reject'
                ? <span className="w-3 h-3 border-2 border-red-300 border-t-red-600 rounded-full animate-spin" />
                : <FontAwesomeIcon icon={faXmark} className="text-xs" />}
              Reject
            </button>
            <button
              type="button"
              onClick={() => handleAction('approve')}
              disabled={!!loading}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-500/20 disabled:opacity-50"
            >
              {loading === 'approve'
                ? <span className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : <FontAwesomeIcon icon={faCheck} className="text-xs" />}
              Approve
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminRegularization() {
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

  const pendingCount = requests.filter(r => r.status === 'pending').length;

  const filtered = requests.filter(r => {
    const matchStatus = filter === 'all' || r.status === filter;
    const emp = DIRECT_REPORTS.find(e => e.id === r.employeeId);
    const matchSearch = !search || emp?.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const FILTER_TABS = [
    { key: 'pending',  label: 'Pending',  count: pendingCount },
    { key: 'approved', label: 'Approved' },
    { key: 'rejected', label: 'Rejected' },
    { key: 'all',      label: 'All' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faFingerprint} className="text-blue-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Regularization Requests</h1>
          {pendingCount > 0 && (
            <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {pendingCount}
            </span>
          )}
        </div>
        <p className="text-sm text-slate-500 ml-12">
          Review attendance regularization requests from your team.
        </p>
      </div>

      {/* Filters + Search */}
      <div className="flex-shrink-0 px-8 py-4 bg-white border-b border-slate-100 flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          {FILTER_TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all
                ${filter === tab.key ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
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
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search employee…"
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
              <FontAwesomeIcon icon={faFingerprint} className="text-slate-300 text-xl" />
            </div>
            <p className="text-sm font-medium text-slate-500">
              No {filter !== 'all' ? filter : ''} regularization requests
            </p>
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
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
