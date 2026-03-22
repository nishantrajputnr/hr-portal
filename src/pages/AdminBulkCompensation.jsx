import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faIndianRupeeSign,
  faChevronDown,
  faChevronUp,
  faCircleCheck,
  faXmark,
  faCheck,
  faMinus,
  faMagnifyingGlass,
} from '@fortawesome/free-solid-svg-icons';
import { EMPLOYEES } from '../data/employees';

// ── CTC Structure ──────────────────────────────
const CTC_SECTIONS = [
  {
    key: 'fixed',
    label: 'Fixed Components',
    color: 'text-blue-600 bg-blue-50',
    fields: [
      { key: 'basic',            label: 'Basic Salary' },
      { key: 'hra',              label: 'HRA' },
      { key: 'specialAllowance', label: 'Special Allowance' },
      { key: 'lta',              label: 'LTA' },
    ],
  },
  {
    key: 'variable',
    label: 'Variable Components',
    color: 'text-violet-600 bg-violet-50',
    fields: [
      { key: 'performanceBonus', label: 'Performance Bonus' },
      { key: 'annualBonus',      label: 'Annual Bonus' },
    ],
  },
  {
    key: 'employer',
    label: 'Employer Contributions',
    color: 'text-emerald-600 bg-emerald-50',
    fields: [
      { key: 'pfEmployer',       label: 'PF (Employer)' },
      { key: 'gratuity',         label: 'Gratuity' },
      { key: 'medicalInsurance', label: 'Medical Insurance' },
    ],
  },
];

const ALL_FIELDS = CTC_SECTIONS.flatMap(s => s.fields);

const BLANK_BREAKDOWN = Object.fromEntries(ALL_FIELDS.map(f => [f.key, '']));

const REVISION_TYPES = [
  { value: 'increment',  label: 'Annual Increment' },
  { value: 'promotion',  label: 'Promotion' },
  { value: 'correction', label: 'Correction' },
  { value: 'joining',    label: 'Joining CTC' },
];

const MOCK_CURRENT = {
  'sarah-chen':     { basic:720000,  hra:360000, specialAllowance:360000, lta:60000,  performanceBonus:180000, annualBonus:0,      pfEmployer:86400,  gratuity:34615, medicalInsurance:0 },
  'david-lee':      { basic:1440000, hra:720000, specialAllowance:720000, lta:120000, performanceBonus:360000, annualBonus:120000, pfEmployer:172800, gratuity:69231, medicalInsurance:0 },
  'maria-rodriguez':{ basic:480000,  hra:240000, specialAllowance:240000, lta:40000,  performanceBonus:120000, annualBonus:0,      pfEmployer:57600,  gratuity:23077, medicalInsurance:0 },
  'james-park':     { basic:1280000, hra:640000, specialAllowance:640000, lta:100000, performanceBonus:320000, annualBonus:100000, pfEmployer:153600, gratuity:61538, medicalInsurance:0 },
  'lisa-moore':     { basic:1360000, hra:680000, specialAllowance:680000, lta:110000, performanceBonus:340000, annualBonus:110000, pfEmployer:163200, gratuity:65385, medicalInsurance:0 },
  'sarah-jenkins':  { basic:1120000, hra:560000, specialAllowance:560000, lta:90000,  performanceBonus:280000, annualBonus:90000,  pfEmployer:134400, gratuity:53846, medicalInsurance:0 },
};

function totalCTC(b) {
  return ALL_FIELDS.reduce((sum, f) => sum + (parseFloat(b[f.key]) || 0), 0);
}

function formatCTC(n) {
  if (!n || isNaN(n) || n === 0) return '—';
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  return `₹${Number(n).toLocaleString('en-IN')}`;
}

function Toast({ msg, onDismiss }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-xs">
      <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 flex-shrink-0" />
      <p className="text-sm font-medium text-slate-800 flex-1">{msg}</p>
      <button onClick={onDismiss} className="text-slate-300 hover:text-slate-500 transition-colors">
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </div>
  );
}

function BreakdownGrid({ breakdown, onChange, disabled }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
      {CTC_SECTIONS.map(section => (
        <div key={section.key} className="space-y-2">
          <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${section.color}`}>
            {section.label}
          </div>
          <div className="space-y-2">
            {section.fields.map(field => (
              <div key={field.key}>
                <label className="block text-xs text-slate-400 mb-1">{field.label}</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                    <FontAwesomeIcon icon={faIndianRupeeSign} className="text-slate-400 text-[10px]" />
                  </span>
                  <input
                    type="number"
                    value={breakdown[field.key]}
                    onChange={e => onChange(field.key, e.target.value)}
                    disabled={disabled}
                    placeholder="0"
                    className="w-full pl-6 pr-2 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-700 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-slate-50 disabled:cursor-not-allowed"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminBulkCompensation() {
  const [rows, setRows] = useState(
    EMPLOYEES.map(e => ({
      id:        e.id,
      selected:  false,
      expanded:  false,
      date:      '',
      type:      'increment',
      reason:    '',
      breakdown: { ...BLANK_BREAKDOWN },
    }))
  );
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [toast,   setToast]   = useState(null);
  const [search,  setSearch]  = useState('');

  const filteredEmployees = EMPLOYEES.filter(e => {
    if (!search) return true;
    const q = search.toLowerCase();
    return e.name.toLowerCase().includes(q) || e.title.toLowerCase().includes(q) || e.department.toLowerCase().includes(q);
  });

  const selected    = rows.filter(r => r.selected);
  const allSelected = rows.length > 0 && rows.every(r => r.selected);
  const someSelected = rows.some(r => r.selected) && !allSelected;

  function toggleAll() {
    const next = !allSelected;
    setRows(p => p.map(r => ({ ...r, selected: next, expanded: next ? true : r.expanded })));
  }

  function toggleRow(id) {
    setRows(p => p.map(r =>
      r.id === id ? { ...r, selected: !r.selected, expanded: !r.selected ? true : r.expanded } : r
    ));
  }

  function toggleExpand(id) {
    setRows(p => p.map(r => r.id === id ? { ...r, expanded: !r.expanded } : r));
  }

  function updateRow(id, field, value) {
    setRows(p => p.map(r => r.id === id ? { ...r, [field]: value } : r));
    setErrors(p => { const n = { ...p }; delete n[`${id}_${field}`]; return n; });
  }

  function updateBreakdown(id, field, value) {
    setRows(p => p.map(r => r.id === id ? { ...r, breakdown: { ...r.breakdown, [field]: value } } : r));
  }

  function validate() {
    const e = {};
    selected.forEach(r => {
      if (!r.date) e[`${r.id}_date`] = true;
      if (totalCTC(r.breakdown) === 0) e[`${r.id}_breakdown`] = true;
    });
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!selected.length) return;
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRows(p => p.map(r => r.selected
        ? { ...r, selected: false, expanded: false, date: '', type: 'increment', reason: '', breakdown: { ...BLANK_BREAKDOWN } }
        : r
      ));
      setToast(`Compensation revised for ${selected.length} employee${selected.length > 1 ? 's' : ''}.`);
      setTimeout(() => setToast(null), 3500);
    }, 900);
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
                <FontAwesomeIcon icon={faIndianRupeeSign} className="text-emerald-600" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">Bulk Compensation Revision</h1>
            </div>
            <p className="text-sm text-slate-500 ml-12">Select employees, fill CTC breakdown, and save all at once.</p>
          </div>

          {selected.length > 0 && (
            <button onClick={handleSubmit} disabled={loading}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm shadow-emerald-500/20">
              {loading
                ? <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : <FontAwesomeIcon icon={faCheck} className="text-xs" />}
              Save {selected.length} Revision{selected.length > 1 ? 's' : ''}
            </button>
          )}
        </div>

        {/* Search */}
        <div className="mt-4 ml-12 max-w-sm">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FontAwesomeIcon icon={faMagnifyingGlass} className="text-slate-400 text-sm" />
            </span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, title, department…"
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

            {/* Table head */}
            <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 px-5 py-3 bg-slate-50 border-b border-slate-100 items-center">
              <button type="button" onClick={toggleAll}
                className={`w-4 h-4 rounded border flex items-center justify-center transition-all flex-shrink-0
                  ${allSelected || someSelected ? 'bg-blue-600 border-blue-600' : 'border-slate-300 hover:border-blue-400'}`}>
                {allSelected  && <FontAwesomeIcon icon={faCheck} className="text-white text-[9px]" />}
                {someSelected && <FontAwesomeIcon icon={faMinus} className="text-white text-[9px]" />}
              </button>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Employee</span>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Current CTC</span>
              <span />
            </div>

            <div className="divide-y divide-slate-100">
              {filteredEmployees.length === 0 && (
                <div className="px-6 py-12 text-center text-slate-400 text-sm">No employees match your search.</div>
              )}
              {filteredEmployees.map((emp) => {
                const row = rows.find(r => r.id === emp.id);
                if (!row) return null;
                const current  = MOCK_CURRENT[emp.id] ?? {};
                const currentTotal = totalCTC(current);
                const newTotal     = totalCTC(row.breakdown);
                const diff         = newTotal > 0 ? newTotal - currentTotal : null;

                return (
                  <div key={emp.id}>
                    {/* Compact row */}
                    <div className={`grid grid-cols-[auto_1fr_auto_auto] gap-4 px-5 py-4 items-center transition-colors
                      ${row.selected ? 'bg-blue-50/30' : 'hover:bg-slate-50'}`}>

                      <button type="button" onClick={() => toggleRow(emp.id)}
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-all flex-shrink-0
                          ${row.selected ? 'bg-blue-600 border-blue-600' : 'border-slate-300 hover:border-blue-400'}`}>
                        {row.selected && <FontAwesomeIcon icon={faCheck} className="text-white text-[9px]" />}
                      </button>

                      <div className="flex items-center gap-3 min-w-0">
                        <img src={emp.img} alt={emp.name} className="w-9 h-9 rounded-full object-cover flex-shrink-0 border border-slate-100" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800">{emp.name}</p>
                          <p className="text-xs text-slate-400">{emp.title} · {emp.department}</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-semibold text-slate-700">{formatCTC(currentTotal)}</p>
                        {diff !== null && (
                          <p className={`text-xs font-medium mt-0.5 ${diff > 0 ? 'text-emerald-600' : diff < 0 ? 'text-red-500' : 'text-slate-400'}`}>
                            → {formatCTC(newTotal)} ({diff > 0 ? '+' : ''}{((diff / currentTotal) * 100).toFixed(1)}%)
                          </p>
                        )}
                      </div>

                      <button type="button" onClick={() => toggleExpand(emp.id)}
                        className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors rounded-lg hover:bg-slate-100">
                        <FontAwesomeIcon icon={row.expanded ? faChevronUp : faChevronDown} className="text-xs" />
                      </button>
                    </div>

                    {/* Expanded breakdown */}
                    {row.expanded && (
                      <div className={`px-5 pb-5 border-t border-dashed ${row.selected ? 'border-blue-200 bg-blue-50/20' : 'border-slate-100 bg-slate-50/50'}`}>

                        {!row.selected && (
                          <p className="text-xs text-slate-400 pt-3 pb-1 italic">Select this employee to edit their CTC.</p>
                        )}

                        {/* Meta fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 pb-2">
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Effective Date <span className="text-red-400">*</span></label>
                            <input type="date" value={row.date} onChange={e => updateRow(emp.id, 'date', e.target.value)}
                              disabled={!row.selected}
                              className={`w-full px-3 py-2 rounded-xl border text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-slate-100 disabled:cursor-not-allowed
                                ${errors[`${emp.id}_date`] ? 'border-red-300 bg-red-50' : 'border-slate-200'}`} />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Revision Type <span className="text-slate-400 font-normal">(optional)</span></label>
                            <div className="relative">
                              <select value={row.type} onChange={e => updateRow(emp.id, 'type', e.target.value)}
                                disabled={!row.selected}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white transition-all disabled:bg-slate-100 disabled:cursor-not-allowed">
                                {REVISION_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                              </select>
                              <FontAwesomeIcon icon={faChevronDown} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] pointer-events-none" />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Reason / Notes <span className="text-slate-400 font-normal">(optional)</span></label>
                            <input type="text" value={row.reason} onChange={e => updateRow(emp.id, 'reason', e.target.value)}
                              disabled={!row.selected} placeholder="e.g. Annual appraisal FY25"
                              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-slate-100 disabled:cursor-not-allowed" />
                          </div>
                        </div>

                        {errors[`${emp.id}_breakdown`] && (
                          <p className="text-xs text-red-500 mb-2">Please fill at least one CTC component.</p>
                        )}

                        {/* CTC Breakdown grid */}
                        <BreakdownGrid
                          breakdown={row.breakdown}
                          onChange={(field, val) => updateBreakdown(emp.id, field, val)}
                          disabled={!row.selected}
                        />

                        {/* Total */}
                        {newTotal > 0 && (
                          <div className="mt-4 flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">New Total CTC</span>
                            <span className="text-lg font-extrabold text-slate-900">{formatCTC(newTotal)}</span>
                            {diff !== null && diff !== 0 && (
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${diff > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                                {diff > 0 ? '+' : ''}{((diff / currentTotal) * 100).toFixed(1)}%
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {selected.length > 0 && (
              <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">{selected.length}</span> employee{selected.length > 1 ? 's' : ''} selected
                </p>
                <button type="submit" disabled={loading}
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
                  {loading
                    ? <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    : <FontAwesomeIcon icon={faCheck} className="text-xs" />}
                  Save {selected.length} Revision{selected.length > 1 ? 's' : ''}
                </button>
              </div>
            )}
          </div>
        </form>
      </div>

      {toast && <Toast msg={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
