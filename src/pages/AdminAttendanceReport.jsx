import { useState, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFileArrowDown,
  faFingerprint,
  faChevronLeft,
  faChevronRight,
  faCircleCheck,
  faCircleXmark,
  faClockRotateLeft,
  faMagnifyingGlass,
} from '@fortawesome/free-solid-svg-icons';
import { EMPLOYEES } from '../data/employees';

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

// ── Generate mock attendance per employee per month ──
function generateAttendance(employeeId, year, month) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const seed = employeeId.length + year + month;
  let present = 0, absent = 0, late = 0, halfDay = 0, leave = 0;

  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(year, month, d).getDay();
    if (dow === 0 || dow === 6) continue; // skip weekends
    const roll = ((seed * d * 7) % 100);
    if (roll < 2)       { absent++;  }
    else if (roll < 5)  { leave++;   }
    else if (roll < 10) { late++;    present++; }
    else if (roll < 13) { halfDay++; present++; }
    else                { present++; }
  }

  const workdays = present + absent + leave;
  const pct = workdays > 0 ? Math.round((present / workdays) * 100) : 0;
  const avgIn  = `${8 + (seed % 2)}:${(seed * 3) % 60 < 10 ? '0' : ''}${(seed * 3) % 60} AM`;
  const avgOut = `${5 + (seed % 3)}:${(seed * 7) % 60 < 10 ? '0' : ''}${(seed * 7) % 60} PM`;

  return { present, absent, late, halfDay, leave, workdays, pct, avgIn, avgOut };
}

function PctBadge({ pct }) {
  const color = pct >= 90 ? 'text-emerald-700 bg-emerald-50'
    : pct >= 75 ? 'text-amber-700 bg-amber-50'
    : 'text-red-600 bg-red-50';
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${color}`}>{pct}%</span>
  );
}

function Toast({ msg, onDismiss }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-xs">
      <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 flex-shrink-0" />
      <p className="text-sm font-medium text-slate-800 flex-1">{msg}</p>
      <button onClick={onDismiss} className="text-slate-300 hover:text-slate-500">
        <FontAwesomeIcon icon={faCircleXmark} />
      </button>
    </div>
  );
}

// ── CSV export ────────────────────────────────────
function buildCSV(rows, month, year) {
  const header = ['Name', 'Department', 'Location', 'Working Days', 'Present', 'Absent', 'Late', 'Half Day', 'On Leave', 'Attendance %', 'Avg Check-in', 'Avg Check-out'];
  const lines = rows.map(r => [
    r.emp.name,
    r.emp.department,
    r.emp.location,
    r.att.workdays,
    r.att.present,
    r.att.absent,
    r.att.late,
    r.att.halfDay,
    r.att.leave,
    r.att.pct + '%',
    r.att.avgIn,
    r.att.avgOut,
  ]);
  const csv = [header, ...lines].map(row => row.map(v => `"${v}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `attendance_${MONTH_NAMES[month]}_${year}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Main ─────────────────────────────────────────
export function AdminAttendanceReport() {
  const today = new Date();
  const [year,  setYear]  = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [search, setSearch] = useState('');
  const [toast, setToast]   = useState(null);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(null), 3000); }

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }
  function nextMonth() {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  const rows = useMemo(() =>
    EMPLOYEES.map(emp => ({ emp, att: generateAttendance(emp.id, year, month) })),
    [year, month]
  );

  const filtered = rows.filter(r =>
    r.emp.name.toLowerCase().includes(search.toLowerCase()) ||
    r.emp.department.toLowerCase().includes(search.toLowerCase())
  );

  // Summary stats
  const avgPct    = Math.round(rows.reduce((s, r) => s + r.att.pct, 0) / rows.length);
  const totalAbsent = rows.reduce((s, r) => s + r.att.absent, 0);
  const totalLate   = rows.reduce((s, r) => s + r.att.late, 0);
  const workdays    = rows[0]?.att.workdays ?? 0;

  function handleDownload() {
    buildCSV(filtered, month, year);
    showToast(`Attendance report downloaded for ${MONTH_NAMES[month]} ${year}.`);
  }

  return (
    <div className="flex flex-col h-full">

      {/* ── Header ─────────────────────────────── */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center">
                <FontAwesomeIcon icon={faFingerprint} className="text-indigo-600" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">Attendance Report</h1>
            </div>
            <p className="text-sm text-slate-500 ml-12">Monthly attendance summary for all employees.</p>
          </div>

          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm shadow-indigo-500/20"
          >
            <FontAwesomeIcon icon={faFileArrowDown} />
            Download CSV
          </button>
        </div>

        {/* Month picker + search */}
        <div className="flex items-center gap-4 mt-5 ml-12">
          {/* Month navigator */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
            <button onClick={prevMonth} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-slate-500">
              <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
            </button>
            <span className="px-3 text-sm font-semibold text-slate-800 min-w-[140px] text-center">
              {MONTH_NAMES[month]} {year}
            </span>
            <button onClick={nextMonth} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-slate-500">
              <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FontAwesomeIcon icon={faMagnifyingGlass} className="text-slate-400 text-xs" />
            </span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search employee or dept..."
              className="pl-8 pr-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-64 transition-all"
            />
          </div>
        </div>

        {/* Stats pills */}
        <div className="flex gap-3 mt-4 ml-12">
          {[
            { icon: faFingerprint,      label: 'Avg Attendance', val: `${avgPct}%`,       color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
            { icon: faCircleCheck,      label: 'Working Days',   val: `${workdays} days`, color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
            { icon: faCircleXmark,      label: 'Total Absences', val: totalAbsent,         color: 'text-red-600 bg-red-50 border-red-100' },
            { icon: faClockRotateLeft,  label: 'Late Arrivals',  val: totalLate,           color: 'text-amber-700 bg-amber-50 border-amber-100' },
          ].map(s => (
            <div key={s.label} className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs ${s.color}`}>
              <FontAwesomeIcon icon={s.icon} className="text-[11px]" />
              <span className="font-medium opacity-70">{s.label}</span>
              <span className="font-bold text-sm">{s.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Table ──────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Employee</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Working Days</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Present</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Absent</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Late</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Half Day</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">On Leave</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg In</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Out</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Attendance %</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={10} className="px-5 py-12 text-center text-sm text-slate-400">No employees match your search.</td>
                  </tr>
                )}
                {filtered.map(({ emp, att }) => (
                  <tr key={emp.id} className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {emp.img?.startsWith('http')
                          ? <img src={emp.img} alt={emp.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                          : <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 flex-shrink-0">{emp.name[0]}</div>
                        }
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{emp.name}</p>
                          <p className="text-xs text-slate-400">{emp.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-700 font-medium">{att.workdays}</td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm font-semibold text-emerald-700">{att.present}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-sm font-semibold ${att.absent > 0 ? 'text-red-500' : 'text-slate-400'}`}>{att.absent}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-sm font-semibold ${att.late > 0 ? 'text-amber-600' : 'text-slate-400'}`}>{att.late}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-sm font-semibold ${att.halfDay > 0 ? 'text-orange-500' : 'text-slate-400'}`}>{att.halfDay}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-sm font-semibold ${att.leave > 0 ? 'text-blue-500' : 'text-slate-400'}`}>{att.leave}</span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-600">{att.avgIn}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-600">{att.avgOut}</td>
                    <td className="px-5 py-3.5"><PctBadge pct={att.pct} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Showing <span className="font-semibold text-slate-700">{filtered.length}</span> of <span className="font-semibold text-slate-700">{rows.length}</span> employees
            </p>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              <FontAwesomeIcon icon={faFileArrowDown} className="text-[10px]" />
              Download CSV
            </button>
          </div>
        </div>
      </div>

      {toast && <Toast msg={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
