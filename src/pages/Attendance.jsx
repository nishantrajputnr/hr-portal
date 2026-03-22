import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFingerprint, faClock, faBuilding, faHourglassHalf, faCircleCheck,
  faCircleXmark, faChartSimple, faChevronLeft, faChevronRight,
  faPenToSquare, faArrowRightToBracket, faArrowRightFromBracket,
  faArrowsLeftRight, faLock, faPaperPlane, faXmark, faHouse,
  faRightFromBracket
} from '@fortawesome/free-solid-svg-icons';
import { PageLayout } from '../components/layout/PageLayout';

// Regularisation modal
function RegModal({ open, onClose }) {
  const [regType, setRegType] = useState('missed-checkin');
  const [submitted, setSubmitted] = useState(false);

  function handleClose() {
    setSubmitted(false);
    setRegType('missed-checkin');
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose}></div>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center p-12">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">Request Submitted!</h3>
              <p className="text-sm text-slate-500 mb-1">Your regularisation request has been sent to</p>
              <p className="text-sm font-semibold text-slate-700 mb-5">Lisa Moore (VP Product)</p>
              <p className="text-xs text-slate-400 mb-6">You'll be notified once the request is reviewed.</p>
              <button onClick={handleClose} className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-xl transition-colors">Done</button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center">
                    <FontAwesomeIcon icon={faPenToSquare} className="text-amber-600 text-sm" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 text-base">Raise Regularisation</h3>
                    <p className="text-xs text-slate-500">Request goes to your reporting manager</p>
                  </div>
                </div>
                <button onClick={handleClose} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>
              <div className="px-6 py-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Date</label>
                  <input type="date" defaultValue="2025-03-14" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent bg-slate-50" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Regularisation Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: 'missed-checkin', icon: faArrowRightToBracket, label: 'Missed Check-in', active: 'border-blue-400 text-blue-600 bg-blue-50' },
                      { key: 'missed-checkout', icon: faArrowRightFromBracket, label: 'Missed Check-out', active: 'border-purple-400 text-purple-600 bg-purple-50' },
                      { key: 'both', icon: faArrowsLeftRight, label: 'Both', active: 'border-red-400 text-red-600 bg-red-50' },
                    ].map(t => (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => setRegType(t.key)}
                        className={`px-3 py-2.5 rounded-xl border-2 text-xs font-semibold transition-colors text-center ${regType === t.key ? t.active : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}
                      >
                        <FontAwesomeIcon icon={t.icon} className="block mb-1 text-sm" />
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {(regType === 'missed-checkin' || regType === 'both') && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Actual Check-in</label>
                      <input type="time" defaultValue="09:00" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-slate-50" />
                    </div>
                  )}
                  {(regType === 'missed-checkout' || regType === 'both') && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Actual Check-out</label>
                      <input type="time" defaultValue="18:00" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-slate-50" />
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5">Reason</label>
                  <textarea rows="3" placeholder="Briefly explain why regularisation is needed..." className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400 bg-slate-50 resize-none"></textarea>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <FontAwesomeIcon icon={faLock} className="text-slate-400 text-xs flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-500 font-medium">Will be sent to</p>
                    <p className="text-sm font-semibold text-slate-700 truncate">Lisa Moore — VP Product</p>
                  </div>
                  <span className="text-xs bg-slate-200 text-slate-500 px-2 py-0.5 rounded-full font-medium">Reporting Manager</span>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
                <button onClick={handleClose} className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200 rounded-xl transition-colors">Cancel</button>
                <button onClick={() => setSubmitted(true)} className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
                  <FontAwesomeIcon icon={faPaperPlane} className="text-xs" />
                  Submit Request
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Calendar day data for March 2025
const CALENDAR_DAYS = [
  // Week 1: blanks + Mar 1-2 (weekend)
  null, null, null, null, null,
  { d: 1, type: 'weekend' }, { d: 2, type: 'weekend' },
  // Week 2
  { d: 3, type: 'late' }, { d: 4, type: 'present' }, { d: 5, type: 'absent' },
  { d: 6, type: 'present' }, { d: 7, type: 'present' },
  { d: 8, type: 'weekend' }, { d: 9, type: 'weekend' },
  // Week 3
  { d: 10, type: 'wfh' }, { d: 11, type: 'present' }, { d: 12, type: 'present' },
  { d: 13, type: 'present' }, { d: 14, type: 'late' },
  { d: 15, type: 'weekend' }, { d: 16, type: 'weekend' },
  // Week 4
  { d: 17, type: 'wfh' }, { d: 18, type: 'present' }, { d: 19, type: 'present' },
  { d: 20, type: 'present' }, { d: 21, type: 'present' },
  { d: 22, type: 'weekend' }, { d: 23, type: 'weekend' },
  // Week 5
  { d: 24, type: 'today' }, { d: 25, type: 'future' }, { d: 26, type: 'future' },
  { d: 27, type: 'future' }, { d: 28, type: 'future' },
  { d: 29, type: 'weekend' }, { d: 30, type: 'weekend' },
  // Week 6
  { d: 31, type: 'future' },
  null, null, null, null, null, null,
];

const DAY_STYLES = {
  weekend: 'bg-slate-100',
  present: 'bg-emerald-100',
  absent:  'bg-red-100',
  late:    'bg-amber-100',
  wfh:     'bg-blue-100',
  future:  '',
  today:   'bg-emerald-100 border-2 border-emerald-500 ring-2 ring-emerald-300 ring-offset-1',
};
const DAY_TEXT_STYLES = {
  weekend: 'text-slate-400',
  present: 'text-emerald-700 font-semibold',
  absent:  'text-red-600 font-semibold',
  late:    'text-amber-700 font-semibold',
  wfh:     'text-blue-700 font-semibold',
  future:  'text-slate-300',
  today:   'text-emerald-700 font-bold',
};

const LOG_ROWS = [
  { date: 'Mar 22', day: 'Monday',    checkin: '09:14 AM', checkout: '—',        hours: '6h 32m',  status: 'present', today: true,  canReg: false },
  { date: 'Mar 21', day: 'Friday',    checkin: '09:05 AM', checkout: '06:07 PM', hours: '9h 02m',  status: 'present', today: false, canReg: false },
  { date: 'Mar 20', day: 'Thursday',  checkin: '09:30 AM', checkout: '06:45 PM', hours: '9h 15m',  status: 'present', today: false, canReg: false },
  { date: 'Mar 19', day: 'Wednesday', checkin: '09:22 AM', checkout: '06:30 PM', hours: '9h 08m',  status: 'present', today: false, canReg: false },
  { date: 'Mar 18', day: 'Tuesday',   checkin: '08:55 AM', checkout: '05:50 PM', hours: '8h 55m',  status: 'present', today: false, canReg: false },
  { date: 'Mar 17', day: 'Monday',    checkin: '09:45 AM', checkout: '06:30 PM', hours: '8h 45m',  status: 'wfh',     today: false, canReg: false },
  { date: 'Mar 14', day: 'Friday',    checkin: '09:52 AM', checkout: '06:15 PM', hours: '8h 23m',  status: 'late',    today: false, canReg: true },
  { date: 'Mar 5',  day: 'Wednesday', checkin: '—',        checkout: '—',        hours: '0h 00m',  status: 'absent',  today: false, canReg: true },
];

const REG_REQUESTS = [
  { date: 'Mar 3, 2025',  type: 'Late Check-in',   typeCls: 'bg-blue-50 text-blue-700',   time: '09:00 AM',              reason: 'Metro delay due to signal failure',         manager: 'Lisa Moore', status: 'approved' },
  { date: 'Feb 28, 2025', type: 'Missed Check-out', typeCls: 'bg-purple-50 text-purple-700', time: '06:30 PM',            reason: 'Forgot to check out — was in client call',   manager: 'Lisa Moore', status: 'pending' },
  { date: 'Feb 10, 2025', type: 'Both',             typeCls: 'bg-red-50 text-red-700',     time: '09:00 AM – 06:00 PM',   reason: 'Device malfunction — biometric not working', manager: 'Lisa Moore', status: 'rejected' },
];

export function Attendance() {
  const [elapsed, setElapsed] = useState('00:00:00');
  const [regOpen, setRegOpen] = useState(false);

  useEffect(() => {
    function tick() {
      const now = new Date();
      const checkin = new Date(now);
      checkin.setHours(9, 14, 0, 0);
      let diff = Math.floor((now - checkin) / 1000);
      if (diff < 0) diff = 0;
      const h = Math.floor(diff / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;
      const pad = n => String(n).padStart(2, '0');
      setElapsed(`${pad(h)}:${pad(m)}:${pad(s)}`);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  function StatusBadge({ status }) {
    if (status === 'present') return <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>Present</span>;
    if (status === 'wfh') return <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full"><FontAwesomeIcon icon={faHouse} className="text-xs" /> WFH</span>;
    if (status === 'late') return <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full"><FontAwesomeIcon icon={faClock} className="text-xs" /> Late</span>;
    if (status === 'absent') return <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-full"><FontAwesomeIcon icon={faXmark} className="text-xs" /> Absent</span>;
    return null;
  }

  function RegStatusBadge({ status }) {
    if (status === 'approved') return <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full"><FontAwesomeIcon icon={faCircleCheck} className="text-xs" /> Approved</span>;
    if (status === 'pending') return <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full"><span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span> Pending</span>;
    if (status === 'rejected') return <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-full"><FontAwesomeIcon icon={faCircleXmark} className="text-xs" /> Rejected</span>;
    return null;
  }

  return (
    <PageLayout>
      <div className="flex-1 overflow-y-auto p-6">

        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-800">Attendance</h1>
          <p className="text-sm text-slate-500 mt-1">Track your daily check-ins, hours worked, and monthly attendance record.</p>
        </div>

        {/* Today's Check-in Card */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 mb-6 text-white shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-emerald-100 text-sm font-medium mb-1">Monday, March 22, 2025</p>
              <div className="flex items-center gap-3 mb-3">
                <h2 className="text-2xl font-bold">Today's Attendance</h2>
                <span className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                  Checked In
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-5 text-sm">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faClock} className="text-emerald-200" />
                  <span className="text-emerald-100">Check-in:</span>
                  <span className="font-semibold">09:14 AM</span>
                </div>
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faBuilding} className="text-emerald-200" />
                  <span className="text-emerald-100">Location:</span>
                  <span className="font-semibold">Office</span>
                </div>
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faHourglassHalf} className="text-emerald-200" />
                  <span className="text-emerald-100">Time worked:</span>
                  <span className="font-bold text-white text-base tabular-nums">{elapsed}</span>
                  <span className="text-emerald-200">/ 9h 00m expected</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <button disabled className="flex items-center gap-2 bg-white/20 text-white/60 font-semibold px-5 py-2.5 rounded-xl cursor-not-allowed text-sm border border-white/20">
                <FontAwesomeIcon icon={faCircleCheck} />
                Checked In
              </button>
              <button className="flex items-center gap-2 bg-white text-teal-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-emerald-50 transition-colors text-sm shadow-sm">
                <FontAwesomeIcon icon={faRightFromBracket} />
                Check Out
              </button>
            </div>
          </div>
        </div>

        {/* Summary Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { icon: faCircleCheck, iconBg: 'bg-emerald-50', iconCls: 'text-emerald-500', val: '18', label: 'Days Present' },
            { icon: faCircleXmark, iconBg: 'bg-red-50',     iconCls: 'text-red-500',     val: '1',  label: 'Days Absent' },
            { icon: faClock,       iconBg: 'bg-amber-50',   iconCls: 'text-amber-500',   val: '2',  label: 'Late Arrivals' },
            { icon: faChartSimple, iconBg: 'bg-blue-50',    iconCls: 'text-blue-500',    val: '8h 42m', label: 'Avg Hours / Day' },
          ].map((c, i) => (
            <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${c.iconBg} flex items-center justify-center`}>
                  <FontAwesomeIcon icon={c.icon} className={c.iconCls} />
                </div>
                <span className="text-xs text-slate-400 font-medium">March 2025</span>
              </div>
              <p className="text-3xl font-bold text-slate-800">{c.val}</p>
              <p className="text-sm text-slate-500 mt-1">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Calendar and Quick Stats */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 mb-6">
          {/* Monthly Attendance Calendar */}
          <div className="xl:col-span-3 bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-slate-800 text-lg">March 2025</h2>
              <div className="flex items-center gap-2">
                <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                  <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                  <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 mb-2">
              {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
                <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {CALENDAR_DAYS.map((cell, i) => {
                if (!cell) return <div key={i} className="aspect-square"></div>;
                return (
                  <div key={i} className={`aspect-square flex items-center justify-center rounded-lg ${DAY_STYLES[cell.type] || ''}`}>
                    <span className={`text-xs ${DAY_TEXT_STYLES[cell.type] || ''}`}>{cell.d}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-slate-100">
              {[
                { bg: 'bg-emerald-200', label: 'Present' },
                { bg: 'bg-red-200',     label: 'Absent' },
                { bg: 'bg-amber-200',   label: 'Late' },
                { bg: 'bg-blue-200',    label: 'WFH' },
                { bg: 'bg-slate-200',   label: 'Weekend / Holiday' },
                { border: true,         label: 'Today' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className={`w-3 h-3 rounded ${item.bg || ''} ${item.border ? 'border-2 border-emerald-500' : ''}`}></div>
                  <span className="text-xs text-slate-500">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Panel */}
          <div className="xl:col-span-2 flex flex-col gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
              <h3 className="font-semibold text-slate-700 mb-4 text-sm uppercase tracking-wide">March Overview</h3>
              <div className="space-y-3">
                {[
                  { label: 'Attendance Rate', val: '94.7%', valCls: 'text-emerald-600', barCls: 'bg-emerald-500', width: '94.7%' },
                  { label: 'On-time Arrivals', val: '88.9%', valCls: 'text-blue-600', barCls: 'bg-blue-500', width: '88.9%' },
                  { label: 'Hours Logged', val: '156h / 189h', valCls: 'text-slate-700', barCls: 'bg-teal-500', width: '82.5%' },
                ].map((row, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">{row.label}</span>
                      <span className={`font-semibold ${row.valCls}`}>{row.val}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className={`${row.barCls} h-2 rounded-full`} style={{ width: row.width }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
              <h3 className="font-semibold text-slate-700 mb-4 text-sm uppercase tracking-wide">Work Location Split</h3>
              <div className="space-y-2.5">
                {[
                  { dot: 'bg-emerald-500', label: 'Office',          val: '16 days' },
                  { dot: 'bg-blue-500',    label: 'Work From Home',  val: '2 days' },
                  { dot: 'bg-red-400',     label: 'Absent',          val: '1 day' },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2.5 h-2.5 rounded-full ${row.dot}`}></div>
                      <span className="text-sm text-slate-600">{row.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{row.val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
              <h3 className="font-semibold text-slate-700 mb-3 text-sm uppercase tracking-wide">Shift Details</h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: 'Shift', val: 'General (9 AM – 6 PM)' },
                  { label: 'Grace Period', val: '15 minutes' },
                  { label: 'Weekly Hours', val: '45 hours' },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between">
                    <span className="text-slate-500">{row.label}</span>
                    <span className="font-medium text-slate-700">{row.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Attendance Log */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 mb-6">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800">Recent Attendance Log</h2>
            <div className="flex items-center gap-3">
              <button onClick={() => setRegOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm">
                <FontAwesomeIcon icon={faPenToSquare} className="text-xs" />
                Raise Regularisation
              </button>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">View Full History</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  {['Date','Day','Check-in','Check-out','Hours','Status','Action'].map(h => (
                    <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {LOG_ROWS.map((row, i) => (
                  <tr key={i} className={`hover:bg-slate-50 transition-colors ${row.today ? 'bg-emerald-50/40' : row.status === 'late' ? 'bg-amber-50/30' : row.status === 'absent' ? 'bg-red-50/20' : ''}`}>
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {row.date}
                      {row.today && <span className="ml-1.5 text-xs font-semibold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-full">Today</span>}
                    </td>
                    <td className="px-6 py-4 text-slate-500">{row.day}</td>
                    <td className={`px-6 py-4 font-medium ${row.status === 'late' ? 'text-amber-600' : row.checkin === '—' ? 'text-red-400' : 'text-slate-700'}`}>{row.checkin}</td>
                    <td className={`px-6 py-4 ${row.checkout === '—' ? 'text-slate-400' : 'text-slate-700 font-medium'}`}>{row.checkout}</td>
                    <td className="px-6 py-4 font-semibold text-slate-700">{row.hours}</td>
                    <td className="px-6 py-4"><StatusBadge status={row.status} /></td>
                    <td className="px-6 py-4">
                      {row.canReg
                        ? <button onClick={() => setRegOpen(true)} className="text-xs font-semibold text-amber-600 hover:text-amber-700 border border-amber-200 hover:border-amber-400 bg-amber-50 hover:bg-amber-100 px-2.5 py-1 rounded-lg transition-colors">Regularise</button>
                        : <span className="text-slate-300 text-xs">—</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regularisation Requests */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">My Regularisation Requests</h2>
              <p className="text-xs text-slate-500 mt-0.5">Sent to reporting manager · Lisa Moore</p>
            </div>
            <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-2.5 py-1 rounded-full">1 Pending</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['Date','Type','Requested Time','Reason','Manager','Status'].map(h => (
                    <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {REG_REQUESTS.map((r, i) => (
                  <tr key={i} className={`hover:bg-slate-50 transition-colors ${r.status === 'pending' ? 'bg-amber-50/30' : ''}`}>
                    <td className="px-6 py-4 font-medium text-slate-800">{r.date}</td>
                    <td className="px-6 py-4"><span className={`${r.typeCls} text-xs font-semibold px-2 py-0.5 rounded-full`}>{r.type}</span></td>
                    <td className="px-6 py-4 text-slate-700">{r.time}</td>
                    <td className="px-6 py-4 text-slate-600 max-w-xs truncate">{r.reason}</td>
                    <td className="px-6 py-4 text-slate-600">{r.manager}</td>
                    <td className="px-6 py-4"><RegStatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
      <RegModal open={regOpen} onClose={() => setRegOpen(false)} />
    </PageLayout>
  );
}
