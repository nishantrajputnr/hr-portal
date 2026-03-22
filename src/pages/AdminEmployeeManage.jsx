import { useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faFloppyDisk,
  faChevronDown,
  faPlus,
  faCloudArrowUp,
  faFileLines,
  faTrash,
  faDownload,
  faCircleCheck,
  faXmark,
  faIndianRupeeSign,
  faPencil,
} from '@fortawesome/free-solid-svg-icons';
import { EMPLOYEES } from '../data/employees';
import { Combobox } from '../components/ui/Combobox';

const DEPARTMENTS = [
  'Engineering', 'Product', 'Design', 'Sales', 'Marketing',
  'Finance', 'HR', 'Operations', 'Legal', 'Customer Support',
];

const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Intern'];

const DOC_TYPES = [
  'Offer Letter', 'Appointment Letter', 'Salary Revision Letter',
  'Appraisal Letter', 'PF Document', 'NDA', 'Other',
];

const COMP_REVISION_TYPES = [
  { value: 'increment',  label: 'Annual Increment' },
  { value: 'promotion',  label: 'Promotion' },
  { value: 'correction', label: 'Correction' },
  { value: 'joining',    label: 'Joining CTC' },
];

// Mock compensation history per employee
const MOCK_COMP = {
  'sarah-chen':    [{ id: 1, date: '2024-01-01', ctc: 1800000, type: 'increment',  reason: 'Annual appraisal FY24' },
                    { id: 2, date: '2022-06-01', ctc: 1500000, type: 'joining',    reason: 'Joining CTC' }],
  'david-lee':     [{ id: 1, date: '2023-07-01', ctc: 3600000, type: 'promotion',  reason: 'Promoted to VP' },
                    { id: 2, date: '2021-03-01', ctc: 2800000, type: 'joining',    reason: 'Joining CTC' }],
  'sarah-jenkins': [{ id: 1, date: '2024-01-01', ctc: 2800000, type: 'promotion',  reason: 'Promoted to Senior PM' },
                    { id: 2, date: '2021-06-01', ctc: 2200000, type: 'joining',    reason: 'Joining CTC' }],
};

// Mock docs per employee
const MOCK_DOCS = {
  'sarah-chen': [
    { id: 1, name: 'Offer Letter - 2022.pdf',     type: 'Offer Letter',  date: '2022-06-01', size: '240 KB' },
    { id: 2, name: 'Salary Revision FY24.pdf',    type: 'Salary Revision Letter', date: '2024-01-05', size: '180 KB' },
  ],
  'sarah-jenkins': [
    { id: 1, name: 'Appointment Letter.pdf',      type: 'Appointment Letter', date: '2021-06-01', size: '310 KB' },
  ],
};

function formatCTC(n) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  return `₹${n.toLocaleString('en-IN')}`;
}

function Select({ value, onChange, options, placeholder }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white transition-all"
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(o => (
          <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
        ))}
      </select>
      <FontAwesomeIcon icon={faChevronDown} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none" />
    </div>
  );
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

// ─────────────────────────────────────────
// TAB: PROFILE
// ─────────────────────────────────────────
function ProfileTab({ emp, onSave }) {
  const [form, setForm] = useState({
    name:           emp.name,
    email:          emp.email,
    phone:          emp.phone || '',
    title:          emp.title,
    department:     emp.department,
    location:       emp.location || '',
    employmentType: emp.employmentType || 'Full-time',
    manager:        emp.manager || '',
    joinDate:       emp.joinDate || '',
  });
  const [loading, setLoading] = useState(false);

  const set = f => e => setForm(p => ({ ...p, [f]: e.target.value }));

  function handleSave(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onSave('Profile updated successfully.'); }, 700);
  }

  return (
    <form onSubmit={handleSave}>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-7 pt-6 pb-2 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800">Personal & Job Details</p>
          <p className="text-xs text-slate-400 mt-0.5">Changes will reflect immediately across the platform</p>
        </div>

        <div className="px-7 py-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Full Name</label>
            <input type="text" value={form.name} onChange={set('name')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Work Email</label>
            <input type="email" value={form.email} onChange={set('email')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Phone <span className="text-slate-400 font-normal">(optional)</span></label>
            <input type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Designation <span className="text-slate-400 font-normal">(optional)</span></label>
            <input type="text" value={form.title} onChange={set('title')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Department <span className="text-slate-400 font-normal">(optional)</span></label>
            <Combobox
              value={form.department}
              onChange={v => setForm(p => ({ ...p, department: v }))}
              placeholder="Search dept."
              options={DEPARTMENTS}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Location <span className="text-slate-400 font-normal">(optional)</span></label>
            <input type="text" value={form.location} onChange={set('location')} placeholder="e.g. Mumbai"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Employment Type <span className="text-slate-400 font-normal">(optional)</span></label>
            <Select value={form.employmentType} onChange={set('employmentType')} options={EMPLOYMENT_TYPES} />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Date of Joining <span className="text-slate-400 font-normal">(optional)</span></label>
            <input type="date" value={form.joinDate} onChange={set('joinDate')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Reporting Manager <span className="text-slate-400 font-normal">(optional)</span></label>
            <Combobox
              value={form.manager}
              onChange={v => setForm(p => ({ ...p, manager: v }))}
              placeholder="Search manager…"
              options={EMPLOYEES.filter(e => e.id !== emp.id).map(e => ({ value: e.id, label: e.name, sub: e.title }))}
            />
          </div>

        </div>

        <div className="px-7 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button type="submit" disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
            {loading
              ? <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              : <FontAwesomeIcon icon={faFloppyDisk} className="text-xs" />
            }
            Save Changes
          </button>
        </div>
      </div>
    </form>
  );
}

// ── Shared CTC structure ──
const CTC_SECTIONS = [
  {
    key: 'fixed', label: 'Fixed Components', color: 'text-blue-700 bg-blue-50 border-blue-200',
    fields: [
      { key: 'basic',            label: 'Basic Salary' },
      { key: 'hra',              label: 'HRA' },
      { key: 'specialAllowance', label: 'Special Allowance' },
      { key: 'lta',              label: 'LTA' },
    ],
  },
  {
    key: 'variable', label: 'Variable Components', color: 'text-violet-700 bg-violet-50 border-violet-200',
    fields: [
      { key: 'performanceBonus', label: 'Performance Bonus' },
      { key: 'annualBonus',      label: 'Annual Bonus' },
    ],
  },
  {
    key: 'employer', label: 'Employer Contributions', color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    fields: [
      { key: 'pfEmployer',       label: 'PF (Employer)' },
      { key: 'gratuity',         label: 'Gratuity' },
      { key: 'medicalInsurance', label: 'Medical Insurance' },
    ],
  },
];

const ALL_COMP_FIELDS = CTC_SECTIONS.flatMap(s => s.fields);
const BLANK_BREAKDOWN = Object.fromEntries(ALL_COMP_FIELDS.map(f => [f.key, '']));

function totalBreakdown(b) {
  return ALL_COMP_FIELDS.reduce((sum, f) => sum + (parseFloat(b[f.key]) || 0), 0);
}

// Mock current breakdown
const MOCK_CURRENT_BREAKDOWN = {
  'sarah-chen':     { basic:720000,  hra:360000, specialAllowance:360000, lta:60000,  performanceBonus:180000, annualBonus:0,      pfEmployer:86400,  gratuity:34615, medicalInsurance:0 },
  'david-lee':      { basic:1440000, hra:720000, specialAllowance:720000, lta:120000, performanceBonus:360000, annualBonus:120000, pfEmployer:172800, gratuity:69231, medicalInsurance:0 },
  'sarah-jenkins':  { basic:1120000, hra:560000, specialAllowance:560000, lta:90000,  performanceBonus:280000, annualBonus:90000,  pfEmployer:134400, gratuity:53846, medicalInsurance:0 },
};

// ─────────────────────────────────────────
// TAB: COMPENSATION
// ─────────────────────────────────────────
function CompensationTab({ emp, onSave }) {
  const currentBreakdown = MOCK_CURRENT_BREAKDOWN[emp.id] ?? {};
  const currentTotal     = totalBreakdown(currentBreakdown);

  const [history,  setHistory]  = useState(MOCK_COMP[emp.id] ?? []);
  const [showForm, setShowForm] = useState(false);
  const [form,     setForm]     = useState({ date: '', type: 'increment', reason: '', breakdown: { ...BLANK_BREAKDOWN } });
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState({});

  const newTotal = totalBreakdown(form.breakdown);
  const diff     = newTotal > 0 ? newTotal - currentTotal : null;

  const setMeta = f => e => { setForm(p => ({ ...p, [f]: e.target.value })); setErrors(p => { const n = {...p}; delete n[f]; return n; }); };
  const setBD   = (key, val) => setForm(p => ({ ...p, breakdown: { ...p.breakdown, [key]: val } }));

  function handleAdd(e) {
    e.preventDefault();
    const errs = {};
    if (!form.date) errs.date = 'Required';
    if (newTotal === 0) errs.breakdown = 'Fill at least one component';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setHistory(p => [{ id: Date.now(), date: form.date, ctc: newTotal, breakdown: form.breakdown, type: form.type, reason: form.reason }, ...p]);
      setForm({ date: '', type: 'increment', reason: '', breakdown: { ...BLANK_BREAKDOWN } });
      setShowForm(false);
      setLoading(false);
      onSave('Compensation revised successfully.');
    }, 700);
  }

  const TYPE_LABELS = Object.fromEntries(COMP_REVISION_TYPES.map(t => [t.value, t.label]));
  const TYPE_COLORS = { increment: 'bg-emerald-50 text-emerald-700', promotion: 'bg-blue-50 text-blue-700', correction: 'bg-amber-50 text-amber-700', joining: 'bg-violet-50 text-violet-700' };

  return (
    <div className="space-y-5">

      {/* Current CTC summary */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 flex items-center justify-between border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Current Annual CTC</p>
            <p className="text-4xl font-extrabold text-slate-900">{currentTotal ? formatCTC(currentTotal) : '—'}</p>
            {history[0] && <p className="text-xs text-slate-400 mt-1">Effective {new Date(history[0].date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>}
          </div>
          <button onClick={() => setShowForm(v => !v)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
            <FontAwesomeIcon icon={showForm ? faXmark : faPencil} className="text-xs" />
            {showForm ? 'Cancel' : 'Revise CTC'}
          </button>
        </div>

        {/* Current breakdown */}
        {currentTotal > 0 && (
          <div className="px-6 py-4 grid grid-cols-3 gap-6 bg-slate-50">
            {CTC_SECTIONS.map(section => (
              <div key={section.key}>
                <span className={`inline-flex text-xs font-semibold px-2 py-0.5 rounded-full border mb-2 ${section.color}`}>{section.label}</span>
                <div className="space-y-1">
                  {section.fields.map(f => {
                    const val = currentBreakdown[f.key] || 0;
                    if (!val) return null;
                    return (
                      <div key={f.key} className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">{f.label}</span>
                        <span className="text-xs font-medium text-slate-700">{formatCTC(val)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Revision form */}
      {showForm && (
        <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-blue-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-blue-50 border-b border-blue-100">
            <p className="text-sm font-semibold text-blue-800">Add Compensation Revision</p>
          </div>
          <div className="px-6 pt-5 pb-4">

            {/* Meta row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">Effective Date <span className="text-red-400">*</span></label>
                <input type="date" value={form.date} onChange={setMeta('date')}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${errors.date ? 'border-red-300 bg-red-50' : 'border-slate-200'}`} />
                {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">Revision Type <span className="text-slate-400 font-normal">(optional)</span></label>
                <div className="relative">
                  <select value={form.type} onChange={setMeta('type')}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white transition-all">
                    {COMP_REVISION_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                  <FontAwesomeIcon icon={faChevronDown} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">Reason / Notes <span className="text-slate-400 font-normal">(optional)</span></label>
                <input type="text" value={form.reason} onChange={setMeta('reason')} placeholder="e.g. Annual appraisal FY25"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
              </div>
            </div>

            {/* CTC Breakdown */}
            <div className="border-t border-slate-100 pt-5">
              {errors.breakdown && <p className="text-xs text-red-500 mb-3">{errors.breakdown}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {CTC_SECTIONS.map(section => (
                  <div key={section.key}>
                    <span className={`inline-flex text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${section.color}`}>{section.label}</span>
                    <div className="space-y-3">
                      {section.fields.map(field => (
                        <div key={field.key}>
                          <label className="block text-xs text-slate-400 mb-1">{field.label}</label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <FontAwesomeIcon icon={faIndianRupeeSign} className="text-slate-400 text-[10px]" />
                            </span>
                            <input type="number" value={form.breakdown[field.key]} onChange={e => setBD(field.key, e.target.value)}
                              placeholder="0"
                              className="w-full pl-7 pr-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              {newTotal > 0 && (
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">New Total CTC</span>
                    <span className="text-2xl font-extrabold text-slate-900">{formatCTC(newTotal)}</span>
                  </div>
                  {diff !== null && diff !== 0 && (
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${diff > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                      {diff > 0 ? '+' : ''}{formatCTC(diff)} ({diff > 0 ? '+' : ''}{((diff / currentTotal) * 100).toFixed(1)}%)
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
            <button type="submit" disabled={loading}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
              {loading ? <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <FontAwesomeIcon icon={faPlus} className="text-xs" />}
              Save Revision
            </button>
          </div>
        </form>
      )}

      {/* History */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800">Revision History</p>
        </div>
        {history.length === 0 && <p className="px-6 py-10 text-center text-sm text-slate-400">No compensation records yet.</p>}
        <div className="divide-y divide-slate-100">
          {history.map((h, i) => (
            <div key={h.id} className="px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
                <p className="text-sm font-bold text-slate-800">{formatCTC(h.ctc)}</p>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_COLORS[h.type] ?? 'bg-slate-100 text-slate-600'}`}>
                  {TYPE_LABELS[h.type] ?? h.type}
                </span>
                {i === 0 && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Current</span>}
                <p className="text-xs text-slate-400 ml-auto">{new Date(h.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
              {h.reason && <p className="text-xs text-slate-400 mt-1 ml-5">{h.reason}</p>}
              {h.breakdown && (
                <div className="mt-2 ml-5 grid grid-cols-3 gap-x-6 gap-y-0.5">
                  {ALL_COMP_FIELDS.filter(f => h.breakdown[f.key] > 0).map(f => (
                    <div key={f.key} className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">{f.label}</span>
                      <span className="text-xs font-medium text-slate-600">{formatCTC(h.breakdown[f.key])}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// TAB: DOCUMENTS
// ─────────────────────────────────────────
function DocumentsTab({ emp, onSave }) {
  const [docs, setDocs] = useState(MOCK_DOCS[emp.id] ?? []);
  const [docType, setDocType] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  function handleFile(file) {
    if (!file) return;
    if (!docType) { alert('Please select a document type first.'); return; }
    setUploading(true);
    setTimeout(() => {
      setDocs(p => [...p, {
        id: Date.now(),
        name: file.name,
        type: docType,
        date: new Date().toISOString().slice(0, 10),
        size: `${(file.size / 1024).toFixed(0)} KB`,
      }]);
      setUploading(false);
      onSave(`"${file.name}" uploaded successfully.`);
    }, 800);
  }

  function removeDoc(id) {
    setDocs(p => p.filter(d => d.id !== id));
  }

  const DOC_ICON_COLORS = {
    'Offer Letter': 'bg-blue-50 text-blue-600',
    'Appointment Letter': 'bg-violet-50 text-violet-600',
    'Salary Revision Letter': 'bg-emerald-50 text-emerald-600',
    'Appraisal Letter': 'bg-amber-50 text-amber-600',
    'PF Document': 'bg-cyan-50 text-cyan-600',
    'NDA': 'bg-rose-50 text-rose-600',
    'Other': 'bg-slate-100 text-slate-600',
  };

  return (
    <div className="space-y-5">
      {/* Upload area */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800">Upload Document</p>
          <p className="text-xs text-slate-400 mt-0.5">Select type first, then upload the file</p>
        </div>
        <div className="px-6 py-5 space-y-4">
          {/* Doc type selector */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Document Type</label>
            <div className="flex flex-wrap gap-2">
              {DOC_TYPES.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setDocType(t === docType ? '' : t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all
                    ${docType === t ? 'bg-blue-600 border-blue-600 text-white shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Drop zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
            onClick={() => fileRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all
              ${!docType ? 'opacity-40 pointer-events-none border-slate-200' : dragOver ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}`}
          >
            <input ref={fileRef} type="file" className="hidden" onChange={e => handleFile(e.target.files[0])} />
            {uploading
              ? <span className="w-6 h-6 border-2 border-blue-400/40 border-t-blue-500 rounded-full animate-spin inline-block" />
              : <>
                  <FontAwesomeIcon icon={faCloudArrowUp} className="text-2xl text-slate-300 mb-2" />
                  <p className="text-sm font-medium text-slate-500">
                    {docType ? `Drop ${docType} here` : 'Select a type above'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">or <span className="text-blue-600 font-medium">browse file</span></p>
                </>
            }
          </div>
        </div>
      </div>

      {/* Uploaded docs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-800">Uploaded Documents</p>
          <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">{docs.length} files</span>
        </div>

        {docs.length === 0 && (
          <p className="px-6 py-10 text-center text-sm text-slate-400">No documents uploaded yet.</p>
        )}

        <div className="divide-y divide-slate-100">
          {docs.map(doc => (
            <div key={doc.id} className="px-6 py-4 flex items-center gap-4">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${DOC_ICON_COLORS[doc.type] ?? 'bg-slate-100 text-slate-600'}`}>
                <FontAwesomeIcon icon={faFileLines} className="text-sm" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">{doc.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{doc.type} · {doc.size} · {new Date(doc.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Download">
                  <FontAwesomeIcon icon={faDownload} className="text-sm" />
                </button>
                <button onClick={() => removeDoc(doc.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                  <FontAwesomeIcon icon={faTrash} className="text-sm" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────
const TABS = [
  { key: 'profile',       label: 'Profile' },
  { key: 'compensation',  label: 'Compensation' },
  { key: 'documents',     label: 'Documents' },
];

export function AdminEmployeeManage() {
  const { id } = useParams();
  const emp = EMPLOYEES.find(e => e.id === id);
  const [tab, setTab] = useState('profile');
  const [toast, setToast] = useState(null);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  if (!emp) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400">
        <p className="text-lg font-semibold mb-2">Employee not found</p>
        <Link to="/admin/employees" className="text-sm text-blue-600 hover:underline">← Back to list</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-8 py-5 bg-white border-b border-slate-200">
        <Link to="/admin/employees" className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-600 mb-4 transition-colors w-fit">
          <FontAwesomeIcon icon={faArrowLeft} className="text-[10px]" />
          Back to employees
        </Link>
        <div className="flex items-center gap-4">
          <img src={emp.img} alt={emp.name} className="w-12 h-12 rounded-full object-cover border border-slate-100 flex-shrink-0" />
          <div>
            <h1 className="text-lg font-bold text-slate-900">{emp.name}</h1>
            <p className="text-sm text-slate-400">{emp.title} · {emp.department}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mt-5 border-b border-slate-100 -mb-px">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 text-sm font-semibold border-b-2 transition-all
                ${tab === t.key ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        {tab === 'profile'      && <ProfileTab      emp={emp} onSave={showToast} />}
        {tab === 'compensation' && <CompensationTab emp={emp} onSave={showToast} />}
        {tab === 'documents'    && <DocumentsTab    emp={emp} onSave={showToast} />}
      </div>

      {toast && <Toast msg={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
