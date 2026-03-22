import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFlag, faBuildingColumns, faStar, faCalendarCheck } from '@fortawesome/free-solid-svg-icons';
import { faCalendar, faList } from '@fortawesome/free-solid-svg-icons';
import { HOLIDAYS, TYPE_COLORS } from '../data/holidays';
import { PageLayout } from '../components/layout/PageLayout';

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_HDR = ['M','T','W','T','F','S','S'];

const TYPE_CAL_COLORS = {
  'National':    '#fecdd3',
  'Restricted':  '#e9d5ff',
  'Regional':    '#bfdbfe',
  'Company Off': '#a7f3d0',
};

function MiniMonth({ month, holidayMap, today }) {
  const year = 2025;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let startDow = new Date(year, month, 1).getDay();
  startDow = (startDow + 6) % 7; // Mon-first

  const cells = [];
  for (let b = 0; b < startDow; b++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div>
      <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">{MONTH_NAMES[month]}</p>
      <div className="grid grid-cols-7 gap-px mb-0.5">
        {DAY_HDR.map((d, i) => (
          <div key={i} className={`text-center text-[9px] font-semibold pb-1 ${i >= 5 ? 'text-slate-300' : 'text-slate-400'}`}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-px">
        {cells.map((d, i) => {
          if (!d) return <div key={i}></div>;
          const mm = String(month + 1).padStart(2, '0');
          const dd = String(d).padStart(2, '0');
          const dateStr = `2025-${mm}-${dd}`;
          const hol = holidayMap[dateStr];
          const dow = (startDow + d - 1) % 7;
          const isWeekend = dow >= 5;
          const isToday = today.getFullYear() === 2025 && today.getMonth() === month && today.getDate() === d;
          const bgColor = hol ? TYPE_CAL_COLORS[hol.type] : undefined;
          const numCls = hol
            ? 'text-slate-700 font-bold'
            : isWeekend ? 'text-slate-300' : 'text-slate-500';
          const ringCls = isToday ? 'ring-2 ring-blue-500 ring-offset-1' : '';

          return (
            <div
              key={i}
              title={hol ? hol.name : undefined}
              className={`aspect-square flex items-center justify-center rounded text-[10px] relative group cursor-default ${ringCls}`}
              style={bgColor ? { background: bgColor } : undefined}
            >
              <span className={`${numCls} ${isToday ? 'text-blue-600 font-bold' : ''}`}>{d}</span>
              {hol && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-20 whitespace-nowrap bg-slate-800 text-white text-[9px] font-medium px-2 py-1 rounded-md pointer-events-none">
                  {hol.name}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ListRow({ h, isNext, shade }) {
  const d = new Date(h.date + 'T00:00:00');
  const today = new Date();
  const isPast = d < today;
  const tc = TYPE_COLORS[h.type];
  const base = shade ? 'bg-gray-50' : 'bg-white';

  return (
    <div className={`flex items-center gap-4 px-6 py-4 border-b border-slate-100 last:border-b-0 transition-colors ${isNext ? 'bg-blue-50' : base} ${isPast ? 'opacity-55' : ''}`}>
      <div className="flex-shrink-0 w-10 text-center">
        <p className="text-2xl font-bold text-slate-800 leading-none">{d.getDate()}</p>
        <p className="text-[10px] text-slate-400 uppercase">{h.day.slice(0,3)}</p>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-semibold text-slate-800 text-sm">{h.name}</p>
          {isNext && <span className="text-[10px] font-bold bg-blue-500 text-white px-1.5 py-0.5 rounded-full">Next</span>}
          {isPast && <span className="text-[10px] font-medium bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded-full">Past</span>}
        </div>
        <p className="text-xs text-slate-500 mt-0.5">{h.note}</p>
      </div>
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${tc.bg} ${tc.text}`}>{h.type}</span>
    </div>
  );
}

export function HolidayCalendar() {
  const [view, setView] = useState('calendar');
  const [filter, setFilter] = useState('all');

  const holidayMap = {};
  HOLIDAYS.forEach(h => { holidayMap[h.date] = h; });
  const today = new Date();

  const filteredHolidays = filter === 'all' ? HOLIDAYS : HOLIDAYS.filter(h => h.type === filter);
  let nextMarked = false;
  const listWithNext = filteredHolidays.map(h => {
    const d = new Date(h.date + 'T00:00:00');
    const isPast = d < today;
    const isNext = !isPast && !nextMarked;
    if (isNext) nextMarked = true;
    return { ...h, isNext };
  });

  return (
    <PageLayout>
      <div className="flex-1 overflow-y-auto p-6">

        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-800">Holiday Calendar</h1>
          <p className="text-sm text-slate-500 mt-1">Company holidays, national holidays &amp; restricted days for 2025.</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faFlag} className="text-rose-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">15</p>
              <p className="text-xs text-slate-500 mt-0.5">Total Holidays</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faBuildingColumns} className="text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">9</p>
              <p className="text-xs text-slate-500 mt-0.5">National Holidays</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faStar} className="text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">5 <span className="text-sm font-medium text-slate-400">left</span></p>
              <p className="text-xs text-slate-500 mt-0.5">Restricted Leaves</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-5 shadow-sm flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faCalendarCheck} className="text-white" />
            </div>
            <div>
              <p className="text-base font-bold text-white leading-tight">Holi</p>
              <p className="text-xs text-emerald-100 mt-0.5">Next · Mar 14, 2025</p>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100">
          {/* Card Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div>
              <h2 className="font-semibold text-slate-800">2025 Holidays</h2>
              <p className="text-xs text-slate-500 mt-0.5">Public holidays &amp; company-declared offs</p>
            </div>
            <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => setView('calendar')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold transition-all ${view === 'calendar' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <FontAwesomeIcon icon={faCalendar} className="text-xs" /> Calendar
              </button>
              <button
                onClick={() => setView('list')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold transition-all ${view === 'list' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <FontAwesomeIcon icon={faList} className="text-xs" /> List
              </button>
            </div>
          </div>

          {/* Calendar View */}
          {view === 'calendar' && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-slate-700">Year 2025</h3>
                <div className="flex items-center gap-4 flex-wrap">
                  {[
                    { bg: 'bg-rose-200',   label: 'National' },
                    { bg: 'bg-purple-200', label: 'Restricted' },
                    { bg: 'bg-blue-200',   label: 'Regional' },
                    { bg: 'bg-emerald-200',label: 'Company Off' },
                    { border: true,        label: 'Today' },
                  ].map((item, i) => (
                    <span key={i} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span className={`w-3.5 h-3.5 rounded inline-block ${item.bg || ''} ${item.border ? 'border-2 border-blue-500' : ''}`}></span>
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 12 }, (_, m) => {
                  const cols = 4;
                  const row = Math.floor(m / cols);
                  const col = m % cols;
                  const isShaded = (row + col) % 2 === 1;
                  return (
                    <div key={m} className={`p-5 ${isShaded ? 'bg-slate-50' : 'bg-white'}`}>
                      <MiniMonth month={m} holidayMap={holidayMap} today={today} />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* List View */}
          {view === 'list' && (
            <div>
              <div className="px-6 py-3 border-b border-slate-100 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-500 font-semibold mr-1">Filter:</span>
                {['all', 'National', 'Restricted', 'Regional', 'Company Off'].map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${filter === f ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {f === 'all' ? 'All' : f}
                  </button>
                ))}
              </div>
              <div>
                {(() => {
                  // Group by month
                  const groups = [];
                  listWithNext.forEach(h => {
                    const m = new Date(h.date + 'T00:00:00').getMonth();
                    const last = groups[groups.length - 1];
                    if (last && last.month === m) last.rows.push(h);
                    else groups.push({ month: m, rows: [h] });
                  });
                  return groups.map((g, gi) => {
                    const shade = gi % 2 === 1;
                    const headerBg = shade ? 'bg-gray-100 border-gray-200' : 'bg-slate-50 border-slate-200';
                    return (
                      <div key={g.month}>
                        <div className={`flex items-center justify-between px-6 py-2.5 border-y ${headerBg}`}>
                          <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">{MONTH_NAMES[g.month]}</span>
                          <span className="text-[11px] font-medium text-slate-400">{g.rows.length} holiday{g.rows.length !== 1 ? 's' : ''}</span>
                        </div>
                        {g.rows.map((h, i) => (
                          <ListRow key={i} h={h} isNext={h.isNext} shade={shade} />
                        ))}
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          )}
        </div>

      </div>
    </PageLayout>
  );
}
