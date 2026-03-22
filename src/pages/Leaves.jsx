import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus, faXmark, faPaperPlane, faLock, faCloudArrowUp,
  faChevronLeft, faChevronRight, faCheck, faBell, faRotateLeft,
} from '@fortawesome/free-solid-svg-icons';
import { faCalendarDays, faClock, faFaceSmile } from '@fortawesome/free-regular-svg-icons';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { PageLayout } from '../components/layout/PageLayout';

const LISA_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuASA1bsLdeKxjgBifFr1MKCFGHmzZswjZyf_RHPc-9FVmh2gdjFq6uDQyofriNXsXF7DAT1UJxADU6VwKVB-i1b0vgi8AGYbE4qDSWSm_TfTQybft8dgAprnQAhXvXT-qVVxUIdghHPAwamJdgeL4MEaFvxG4jyjIUPT2PeEYxy4mcNyfm6G79dCYHrE7IrRQxEqkL5RRwx8cT07h3ZBzO2AoO73f6FJSz8WTJvhvQ5R5Mw9urPeVNZgaCGqaoIcU2jI8TpOtvJWC5x';

const LEAVE_TYPES = [
  { key: 'annual',  icon: faCalendarDays, iconCls: 'text-green-500',  label: 'Annual',   bal: '8 left' },
  { key: 'sick',    icon: faBriefcase,    iconCls: 'text-amber-500',  label: 'Sick',     bal: '7 left' },
  { key: 'casual',  icon: faFaceSmile,    iconCls: 'text-purple-500', label: 'Casual',   bal: '4 left' },
  { key: 'comp',    icon: faBriefcase,    iconCls: 'text-blue-500',   label: 'Comp Off', bal: '3 left' },
];

const LEAVE_BALANCES = [
  { label: 'Annual',   stroke: '#22c55e', dash: '60, 100', center: '12', sub: '12 used · 8 left' },
  { label: 'Sick',     stroke: '#f59e0b', dash: '30, 100', center: '3',  sub: '3 used · 7 left' },
  { label: 'Casual',   stroke: '#a855f7', dash: '20, 100', center: '1',  sub: '1 used · 4 left' },
  { label: 'Comp Off', stroke: '#3b82f6', dash: '0, 100',  center: '0',  sub: '0 used · 3 left' },
];

const INITIAL_REQUESTS = [
  { id: 'r1', type: 'Annual Leave', dates: 'Nov 25 – Nov 28', status: 'pending',  detail: '4 working days · Awaiting Lisa Moore', pendingDays: 5 },
  { id: 'r2', type: 'Sick Leave',   dates: 'Oct 13',          status: 'approved', detail: '1 day · Approved by Lisa Moore' },
  { id: 'r3', type: 'Annual Leave', dates: 'Aug 14 – Aug 18', status: 'approved', detail: '5 days · Summer vacation' },
  { id: 'r4', type: 'Casual Leave', dates: 'Jul 4',           status: 'declined', detail: 'Sprint deadline conflict' },
];

const STATUS_STYLE = {
  pending:          { border: 'border-amber-200 bg-amber-50',   badge: 'bg-amber-100 text-amber-700',   label: 'Pending' },
  approved:         { border: 'border-green-200 bg-green-50',   badge: 'bg-green-100 text-green-700',   label: 'Approved' },
  declined:         { border: 'border-red-200 bg-red-50',       badge: 'bg-red-100 text-red-700',       label: 'Declined' },
  revoke_requested: { border: 'border-orange-200 bg-orange-50', badge: 'bg-orange-100 text-orange-700', label: 'Revoke Requested' },
};

// Calendar cells for October 2023 (Sun-first)
// Oct 1 is a Sunday (dow=0)
const CAL_CELLS = [
  { d: 30, prev: true }, { d: 31, prev: true },
  { d: 1 }, { d: 2 }, { d: 3 },
  { d: 4, event: { name: 'Sarah Lee', cls: 'bg-green-500' } },
  { d: 5, event: { name: 'Sarah Lee', cls: 'bg-green-500' } },
  { d: 6, event: { name: 'Sarah Lee', cls: 'bg-green-500' } },
  { d: 7 }, { d: 8 }, { d: 9 }, { d: 10 }, { d: 11 },
  { d: 12, event: { name: 'M. Chen', cls: 'bg-amber-500' } },
  { d: 13 }, { d: 14 }, { d: 15 }, { d: 16 }, { d: 17 },
  { d: 18, event: { name: 'D. Park', cls: 'bg-green-500' } },
  { d: 19, event: { name: 'D. Park', cls: 'bg-green-500' } },
  { d: 20, event: { name: 'D. Park', cls: 'bg-green-500' } },
  { d: 21 }, { d: 22 }, { d: 23 }, { d: 24 }, { d: 25 },
  { d: 26 }, { d: 27 }, { d: 28 }, { d: 29 }, { d: 30 }, { d: 31 },
  { d: 1, next: true }, { d: 2, next: true },
];

function RequestLeaveModal({ open, onClose }) {
  const [leaveType, setLeaveType] = useState('annual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function calcDays() {
    if (!startDate || !endDate) return null;
    const s = new Date(startDate), e = new Date(endDate);
    if (e < s) return null;
    let days = 0, cur = new Date(s);
    while (cur <= e) {
      const d = cur.getDay();
      if (d !== 0 && d !== 6) days++;
      cur.setDate(cur.getDate() + 1);
    }
    return days;
  }

  const days = calcDays();

  function handleSubmit() {
    if (!startDate || !endDate) { alert('Please select both start and end dates.'); return; }
    setSubmitted(true);
  }

  function handleClose() {
    setSubmitted(false);
    setLeaveType('annual');
    setStartDate('');
    setEndDate('');
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={handleClose}></div>
      <div className="absolute inset-0 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg pointer-events-auto">
          {submitted ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <FontAwesomeIcon icon={faCheck} className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Request Submitted!</h3>
              <p className="text-slate-500 text-sm mb-1">Your leave request has been sent to <span className="font-medium text-slate-700">Lisa Moore</span> for approval.</p>
              <p className="text-slate-400 text-xs mb-8">You'll be notified once a decision is made.</p>
              <button onClick={handleClose} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-xl text-sm font-medium transition-colors">Done</button>
            </div>
          ) : (
            <>
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">Request Leave</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Submit a new leave request for manager approval</p>
                </div>
                <button onClick={handleClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
                  <FontAwesomeIcon icon={faXmark} className="text-lg" />
                </button>
              </div>
              <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
                {/* Leave Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Leave Type</label>
                  <div className="grid grid-cols-4 gap-2">
                    {LEAVE_TYPES.map(t => (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => setLeaveType(t.key)}
                        className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 cursor-pointer transition-all text-center ${leaveType === t.key ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-blue-50'}`}
                      >
                        <FontAwesomeIcon icon={t.icon} className={`text-lg ${t.iconCls}`} />
                        <span className={`text-xs font-medium ${leaveType === t.key ? 'text-blue-700' : 'text-slate-500'}`}>{t.label}</span>
                        <span className={`text-[10px] ${leaveType === t.key ? 'text-blue-400' : 'text-slate-400'}`}>{t.bal}</span>
                      </button>
                    ))}
                  </div>
                </div>
                {/* Date Range */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">From Date</label>
                    <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">To Date</label>
                    <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                  </div>
                </div>
                {days !== null && (
                  <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-xl px-4 py-2.5">
                    <FontAwesomeIcon icon={faClock} className="text-blue-500" />
                    <span className="text-sm text-blue-700 font-medium">Duration: {days} working day{days !== 1 ? 's' : ''}</span>
                  </div>
                )}
                {/* Reason */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Reason <span className="text-slate-400 font-normal ml-1">(optional)</span></label>
                  <textarea rows="3" placeholder="Briefly describe the reason for your leave..." className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>
                {/* Reporting Manager */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Reporting Manager</label>
                  <div className="flex items-center gap-3 border border-slate-200 rounded-lg px-3 py-2.5 bg-slate-50">
                    <img src={LISA_IMG} className="w-8 h-8 rounded-full object-cover" alt="Lisa Moore" />
                    <div>
                      <p className="text-sm font-medium text-slate-800">Lisa Moore</p>
                      <p className="text-xs text-slate-500">VP Product · Will receive notification</p>
                    </div>
                    <FontAwesomeIcon icon={faLock} className="text-slate-300 ml-auto" />
                  </div>
                </div>
                {/* Attach Document */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Attach Document <span className="text-slate-400 font-normal ml-1">(for sick leave)</span></label>
                  <label className="block border-2 border-dashed border-slate-200 rounded-xl p-5 text-center hover:border-blue-300 hover:bg-blue-50/50 transition-colors cursor-pointer">
                    <input type="file" className="sr-only" accept=".pdf,.png,.jpg,.jpeg" />
                    <FontAwesomeIcon icon={faCloudArrowUp} className="text-2xl text-slate-300 mb-2 block mx-auto" />
                    <p className="text-sm text-slate-500">Drag &amp; drop or <span className="text-blue-600 font-medium">browse files</span></p>
                    <p className="text-xs text-slate-400 mt-1">PDF, PNG, JPG · Max 5MB</p>
                  </label>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-slate-100 flex gap-3">
                <button onClick={handleClose} className="flex-1 border border-slate-200 rounded-xl py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">Cancel</button>
                <button onClick={handleSubmit} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 text-sm font-medium transition-colors flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faPaperPlane} className="text-xs" /> Submit Request
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function Leaves() {
  const [modalOpen, setModalOpen] = useState(false);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [nudged, setNudged] = useState(new Set());
  const [toast, setToast] = useState(null);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  function handleNudge(id) {
    setNudged(p => new Set([...p, id]));
    showToast('Reminder sent to Lisa Moore');
  }

  function handleRevoke(id) {
    setRequests(p => p.map(r => r.id === id ? { ...r, status: 'revoke_requested' } : r));
    showToast('Revocation request sent to Lisa Moore');
  }

  return (
    <PageLayout placeholder="Search people, documents...">
      <div className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-slate-800">My Leaves</h1>
              <p className="text-slate-500 text-sm mt-1">Track your leave balances and requests</p>
            </div>
            <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors shadow-sm">
              <FontAwesomeIcon icon={faPlus} className="text-xs" />
              Request Leave
            </button>
          </div>

          {/* Leave Balances */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-6">
            <h2 className="text-base font-semibold text-slate-800 mb-6">My Leave Balances</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {LEAVE_BALANCES.map((b, i) => (
                <div key={i} className="text-center flex flex-col items-center">
                  <div className="w-24 h-24 mb-3">
                    <svg className="circular-chart w-full h-full" viewBox="0 0 36 36">
                      <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e2e8f0" strokeWidth="3.8" />
                      <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={b.stroke} strokeWidth="2.8" strokeLinecap="round" strokeDasharray={b.dash} />
                      <text x="18" y="20.35" fill="#1e293b" fontFamily="Inter,sans-serif" fontSize="0.5em" textAnchor="middle" fontWeight="600">{b.center}</text>
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{b.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{b.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Team Leave Calendar */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-semibold text-slate-800">Team Leave Calendar</h2>
                  <p className="text-sm text-slate-500">October 2023</p>
                </div>
                <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                  <button className="px-3 py-1.5 bg-white text-slate-500 hover:bg-slate-50 border-r border-slate-200">
                    <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
                  </button>
                  <button className="px-4 py-1.5 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 border-r border-slate-200">Today</button>
                  <button className="px-3 py-1.5 bg-white text-slate-500 hover:bg-slate-50">
                    <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                  </button>
                </div>
              </div>
              <div className="flex-1">
                <div className="grid grid-cols-7 text-xs font-medium text-slate-500 text-center pb-2">
                  {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="calendar-grid text-slate-700">
                  {CAL_CELLS.map((cell, i) => (
                    <div key={i} className="calendar-cell relative text-sm" style={{ color: cell.prev || cell.next ? '#94a3b8' : undefined }}>
                      {cell.d}
                      {cell.event && (
                        <div className={`absolute top-6 left-1 right-1 ${cell.event.cls} text-white text-xs px-1 py-0.5 rounded truncate`}>
                          {cell.event.name}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600"><span className="w-3 h-3 bg-green-500 rounded inline-block"></span>Annual</div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600"><span className="w-3 h-3 bg-amber-500 rounded inline-block"></span>Sick</div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600"><span className="w-3 h-3 bg-purple-500 rounded inline-block"></span>Casual</div>
                </div>
              </div>
            </div>

            {/* My Leave Requests */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-slate-800">My Requests</h2>
                <button onClick={() => setModalOpen(true)} className="text-xs text-blue-600 font-medium hover:underline">+ New</button>
              </div>
              <div className="space-y-3">
                {requests.map(r => {
                  const style = STATUS_STYLE[r.status] ?? STATUS_STYLE.pending;
                  const canNudge = r.status === 'pending' && (r.pendingDays ?? 0) > 2 && !nudged.has(r.id);
                  const justNudged = r.status === 'pending' && nudged.has(r.id);
                  const canRevoke = r.status === 'approved';
                  return (
                    <div key={r.id} className={`border rounded-xl p-3.5 ${style.border}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{r.type}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{r.dates}</p>
                        </div>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${style.badge}`}>{style.label}</span>
                      </div>
                      <p className="text-xs text-slate-500">{r.detail}</p>
                      {(canNudge || justNudged || canRevoke) && (
                        <div className="flex gap-2 mt-2.5 pt-2.5 border-t border-white/60">
                          {canNudge && (
                            <button onClick={() => handleNudge(r.id)}
                              className="flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 px-2.5 py-1 rounded-lg transition-colors">
                              <FontAwesomeIcon icon={faBell} className="text-[10px]" />
                              Nudge Manager
                            </button>
                          )}
                          {justNudged && (
                            <span className="flex items-center gap-1 text-xs font-medium text-slate-400 px-2.5 py-1">
                              <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                              Nudged
                            </span>
                          )}
                          {canRevoke && (
                            <button onClick={() => handleRevoke(r.id)}
                              className="flex items-center gap-1 text-xs font-semibold text-orange-700 bg-orange-100 hover:bg-orange-200 px-2.5 py-1 rounded-lg transition-colors">
                              <FontAwesomeIcon icon={faRotateLeft} className="text-[10px]" />
                              Request Revoke
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <RequestLeaveModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-xs">
          <FontAwesomeIcon icon={faCheck} className="text-emerald-500 flex-shrink-0" />
          <p className="text-sm font-medium text-slate-800 flex-1">{toast}</p>
        </div>
      )}
    </PageLayout>
  );
}
