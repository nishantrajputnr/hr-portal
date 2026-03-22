import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUserPlus,
  faUsers,
  faPlus,
  faEnvelope,
  faCloudArrowUp,
  faFileArrowDown,
  faXmark,
  faTriangleExclamation,
  faCheck,
  faIndianRupeeSign,
} from '@fortawesome/free-solid-svg-icons';
import { EMPLOYEES } from '../data/employees';
import { Combobox } from '../components/ui/Combobox';

const MANAGERS = EMPLOYEES.map(e => ({ value: e.id, label: e.name, sub: e.title }));

const DEPARTMENTS = [
  'Engineering', 'Product', 'Design', 'Sales', 'Marketing',
  'Finance', 'HR', 'Operations', 'Legal', 'Customer Support',
];

// ── CTC Structure ─────────────────────────────────────────────────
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

const ALL_CTC_FIELDS = CTC_SECTIONS.flatMap(s => s.fields);
const BLANK_BREAKDOWN = Object.fromEntries(ALL_CTC_FIELDS.map(f => [f.key, '']));

function totalCTC(b) {
  return ALL_CTC_FIELDS.reduce((sum, f) => sum + (parseFloat(b[f.key]) || 0), 0);
}

function formatCTC(n) {
  if (!n || n === 0) return '—';
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  return `₹${Number(n).toLocaleString('en-IN')}`;
}

// CSV with flat CTC columns
const CSV_HEADERS = [
  'Full Name', 'Work Email', 'Department', 'Designation', 'Reporting Manager (Email)', 'Phone',
  'Basic', 'HRA', 'Special Allowance', 'LTA', 'Performance Bonus', 'Annual Bonus',
  'PF Employer', 'Gratuity', 'Medical Insurance',
];
const CSV_SAMPLE = [
  ['Priya Sharma', 'priya@acme.com', 'Engineering', 'Frontend Dev', 'david@company.com', '9876543210',
   '720000', '360000', '360000', '60000', '180000', '0', '86400', '34615', '0'],
  ['Arjun Mehta', 'arjun@acme.com', 'Product', 'Product Manager', 'lisa@company.com', '9876543211',
   '480000', '240000', '240000', '40000', '120000', '0', '57600', '23077', '0'],
];

function makeRow() {
  return {
    id: crypto.randomUUID(),
    name: '', email: '', department: '', designation: '', phone: '', manager: '',
    expanded: false,
    breakdown: { ...BLANK_BREAKDOWN },
  };
}


function Field({ label, required, error, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 mb-1">
        {label}
        {required
          ? <span className="text-red-400 ml-0.5">*</span>
          : <span className="text-slate-400 font-normal ml-1">(optional)</span>
        }
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  );
}

// ─────────────────────────────────────────
// SINGLE ADD
// ─────────────────────────────────────────
function SingleAdd({ onSuccess }) {
  const [form, setForm] = useState({
    name: '', email: '', department: '', designation: '', phone: '', manager: '',
  });
  const [breakdown, setBreakdown] = useState({ ...BLANK_BREAKDOWN });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => {
    setForm(p => ({ ...p, [field]: e.target.value }));
    setErrors(p => { const n = { ...p }; delete n[field]; return n; });
  };

  const setCtc = (field, value) => setBreakdown(p => ({ ...p, [field]: value }));

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess([{ ...form, breakdown }]);
      setForm({ name: '', email: '', department: '', designation: '', phone: '', manager: '' });
      setBreakdown({ ...BLANK_BREAKDOWN });
    }, 800);
  }

  const ctcTotal = totalCTC(breakdown);

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Section: Employee Details */}
        <div className="px-6 py-5 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800">Employee Details</p>
          <p className="text-xs text-slate-400 mt-0.5">An invite email will be sent to set their password</p>
        </div>

        <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Name */}
          <div className="sm:col-span-2">
            <Field label="Full Name" required error={errors.name}>
              <input
                type="text"
                value={form.name}
                onChange={set('name')}
                placeholder="e.g. Priya Sharma"
                className={`w-full px-3 py-2 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${errors.name ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
              />
            </Field>
          </div>

          {/* Email */}
          <div className="sm:col-span-2">
            <Field label="Work Email" required error={errors.email}>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FontAwesomeIcon icon={faEnvelope} className="text-slate-400 text-xs" />
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="priya@yourcompany.com"
                  className={`w-full pl-8 pr-4 py-2 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${errors.email ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                />
              </div>
            </Field>
          </div>

          {/* Department */}
          <Field label="Department">
            <Combobox
              value={form.department}
              onChange={v => { setForm(p => ({ ...p, department: v })); }}
              placeholder="Search dept."
              options={DEPARTMENTS}
            />
          </Field>

          {/* Designation */}
          <Field label="Designation / Job Title">
            <input
              type="text"
              value={form.designation}
              onChange={set('designation')}
              placeholder="e.g. Frontend Developer"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </Field>

          {/* Reporting Manager */}
          <Field label="Reporting Manager">
            <Combobox
              value={form.manager}
              onChange={v => { setForm(p => ({ ...p, manager: v })); }}
              placeholder="Search manager…"
              options={MANAGERS}
            />
          </Field>

          {/* Phone */}
          <Field label="Phone">
            <input
              type="tel"
              value={form.phone}
              onChange={set('phone')}
              placeholder="e.g. 9876543210"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </Field>
        </div>

        {/* Section: CTC Breakdown */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-700">CTC Breakdown</p>
            <p className="text-xs text-slate-400">Annual figures · optional — fill now or set later</p>
          </div>
          {ctcTotal > 0 && (
            <div className="text-right">
              <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Total CTC</p>
              <p className="text-base font-extrabold text-slate-900">{formatCTC(ctcTotal)}</p>
            </div>
          )}
        </div>

        <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-slate-100">
          {CTC_SECTIONS.map(section => (
            <div key={section.key} className="space-y-3">
              <div className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full ${section.color}`}>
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
                        onChange={e => setCtc(field.key, e.target.value)}
                        placeholder="0"
                        className="w-full pl-6 pr-2 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-700 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm shadow-blue-500/20"
          >
            {loading
              ? <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              : <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
            }
            Send Invite
          </button>
        </div>
      </div>
    </form>
  );
}

// ─────────────────────────────────────────
// BULK ADD
// ─────────────────────────────────────────
function BulkAdd({ onSuccess }) {
  const [rows, setRows] = useState([makeRow(), makeRow(), makeRow()]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [csvMode, setCsvMode] = useState(false);
  const [csvError, setCsvError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const updateRow = (id, field, value) => {
    setRows(p => p.map(r => r.id === id ? { ...r, [field]: value } : r));
    setErrors(p => { const n = { ...p }; delete n[`${id}_${field}`]; return n; });
  };

  const updateBreakdown = (id, field, value) => {
    setRows(p => p.map(r => r.id === id ? { ...r, breakdown: { ...r.breakdown, [field]: value } } : r));
  };

  const toggleExpand = (id) => setRows(p => p.map(r => r.id === id ? { ...r, expanded: !r.expanded } : r));
  const addRow = () => setRows(p => [...p, makeRow()]);
  const removeRow = (id) => setRows(p => p.filter(r => r.id !== id));

  function validateRows() {
    const e = {};
    rows.forEach(r => {
      if (!r.name.trim()) e[`${r.id}_name`] = true;
      if (!r.email.trim()) e[`${r.id}_email`] = 'Required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) e[`${r.id}_email`] = 'Invalid';
    });
    return e;
  }

  function handleTableSubmit(e) {
    e.preventDefault();
    const filled = rows.filter(r => r.name.trim() || r.email.trim());
    if (!filled.length) return;
    const errs = validateRows();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(filled); }, 1000);
  }

  // CSV helpers
  function downloadTemplate() {
    const lines = [CSV_HEADERS.join(','), ...CSV_SAMPLE.map(r => r.join(','))];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'worksphere_employees_template.csv'; a.click();
  }

  function parseCSV(text) {
    const lines = text.trim().split('\n').filter(Boolean);
    if (!lines.length) return { error: 'Empty file.' };
    const start = lines[0].toLowerCase().includes('name') ? 1 : 0;
    const parsed = [];
    for (let i = start; i < lines.length; i++) {
      const cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
      const [name, email, department, designation, manager, phone,
             basic, hra, specialAllowance, lta, performanceBonus, annualBonus,
             pfEmployer, gratuity, medicalInsurance] = cols;
      if (!name && !email) continue;
      parsed.push({
        id: crypto.randomUUID(),
        name: name || '', email: email || '', department: department || '',
        designation: designation || '', manager: manager || '', phone: phone || '',
        expanded: false,
        breakdown: {
          basic: basic || '', hra: hra || '', specialAllowance: specialAllowance || '',
          lta: lta || '', performanceBonus: performanceBonus || '', annualBonus: annualBonus || '',
          pfEmployer: pfEmployer || '', gratuity: gratuity || '', medicalInsurance: medicalInsurance || '',
        },
      });
    }
    if (!parsed.length) return { error: 'No valid rows found.' };
    return { rows: parsed };
  }

  function handleFile(file) {
    if (!file) return;
    if (!file.name.endsWith('.csv')) { setCsvError('Please upload a .csv file.'); return; }
    setCsvError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = parseCSV(e.target.result);
      if (result.error) { setCsvError(result.error); return; }
      setRows(result.rows);
      setCsvMode(false);
    };
    reader.readAsText(file);
  }

  function handleDrop(e) {
    e.preventDefault(); setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  }

  const filledCount = rows.filter(r => r.name.trim() || r.email.trim()).length;

  return (
    <div>
      {/* Mode toggle */}
      <div className="flex items-center gap-2 mb-5">
        <button type="button" onClick={() => setCsvMode(false)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border
            ${!csvMode ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}>
          <FontAwesomeIcon icon={faUsers} className="text-xs" />
          Manual Table
        </button>
        <button type="button" onClick={() => setCsvMode(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border
            ${csvMode ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}>
          <FontAwesomeIcon icon={faCloudArrowUp} className="text-xs" />
          Upload CSV
        </button>
      </div>

      {/* CSV upload */}
      {csvMode && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-800">Upload CSV File</p>
              <p className="text-xs text-slate-400 mt-0.5">Includes employee details + full CTC breakdown columns</p>
            </div>
            <button type="button" onClick={downloadTemplate}
              className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg transition-colors">
              <FontAwesomeIcon icon={faFileArrowDown} />
              Download Template
            </button>
          </div>

          <div className="p-6">
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all
                ${dragOver ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}`}
            >
              <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={e => handleFile(e.target.files[0])} />
              <FontAwesomeIcon icon={faCloudArrowUp} className="text-3xl text-slate-300 mb-3" />
              <p className="text-sm font-medium text-slate-600">Drag & drop your CSV here</p>
              <p className="text-xs text-slate-400 mt-1">or <span className="text-blue-600 font-medium">browse file</span></p>
              <p className="text-xs text-slate-300 mt-3">.csv only · max 500 rows</p>
            </div>

            {csvError && (
              <div className="mt-4 flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 text-xs px-4 py-3 rounded-xl">
                <FontAwesomeIcon icon={faTriangleExclamation} />
                {csvError}
              </div>
            )}

            <div className="mt-5 bg-slate-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">CSV Columns</p>
              <div className="flex flex-wrap gap-1.5">
                {CSV_HEADERS.map(h => (
                  <span key={h} className="text-xs bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md">{h}</span>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-3">CTC columns are optional — leave blank if not setting up compensation now. Reporting Manager column should contain the manager's work email.</p>
            </div>
          </div>
        </div>
      )}

      {/* Manual table */}
      {!csvMode && (
        <form onSubmit={handleTableSubmit}>
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-800">Add Multiple Employees</p>
                <p className="text-xs text-slate-400 mt-0.5">{filledCount} of {rows.length} rows filled · Expand a row to enter CTC</p>
              </div>
              <button type="button" onClick={addRow}
                className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg transition-colors">
                <FontAwesomeIcon icon={faPlus} />
                Add Row
              </button>
            </div>

            {/* Table header */}
            <div className="hidden sm:grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1.5fr_1fr_auto_auto] gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <span>Name *</span>
              <span>Email *</span>
              <span>Department</span>
              <span>Designation</span>
              <span>Reporting Manager</span>
              <span>Phone</span>
              <span className="text-center">CTC</span>
              <span />
            </div>

            {/* Rows */}
            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
              {rows.map((row, idx) => {
                const ctcTotal = totalCTC(row.breakdown);
                return (
                  <div key={row.id}>
                    {/* Compact row */}
                    <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-[2fr_2fr_1.5fr_1.5fr_1.5fr_1fr_auto_auto] gap-2 items-center">
                      <div className="sm:hidden text-xs text-slate-400 font-semibold mb-1">#{idx + 1}</div>

                      {/* Name */}
                      <div>
                        <input
                          type="text"
                          value={row.name}
                          onChange={e => updateRow(row.id, 'name', e.target.value)}
                          placeholder="Full name"
                          className={`w-full px-2.5 py-1.5 rounded-lg border text-sm text-slate-800 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
                            ${errors[`${row.id}_name`] ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <input
                          type="email"
                          value={row.email}
                          onChange={e => updateRow(row.id, 'email', e.target.value)}
                          placeholder="email@company.com"
                          className={`w-full px-2.5 py-1.5 rounded-lg border text-sm text-slate-800 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
                            ${errors[`${row.id}_email`] ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}
                        />
                        {errors[`${row.id}_email`] && <p className="text-xs text-red-500 mt-0.5">{errors[`${row.id}_email`]}</p>}
                      </div>

                      {/* Department */}
                      <Combobox
                        value={row.department}
                        onChange={v => updateRow(row.id, 'department', v)}
                        placeholder="Dept."
                        options={DEPARTMENTS}
                      />

                      {/* Designation */}
                      <input
                        type="text"
                        value={row.designation}
                        onChange={e => updateRow(row.id, 'designation', e.target.value)}
                        placeholder="Job title"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />

                      {/* Reporting Manager */}
                      <Combobox
                        value={row.manager}
                        onChange={v => updateRow(row.id, 'manager', v)}
                        placeholder="Manager"
                        options={MANAGERS}
                      />

                      {/* Phone */}
                      <input
                        type="tel"
                        value={row.phone}
                        onChange={e => updateRow(row.id, 'phone', e.target.value)}
                        placeholder="Phone"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />

                      {/* CTC expand toggle */}
                      <button
                        type="button"
                        onClick={() => toggleExpand(row.id)}
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border flex-shrink-0 ${
                          ctcTotal > 0
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                            : row.expanded
                              ? 'bg-blue-50 text-blue-600 border-blue-200'
                              : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50'
                        }`}
                      >
                        <FontAwesomeIcon icon={faIndianRupeeSign} className="text-[10px]" />
                        {ctcTotal > 0 ? formatCTC(ctcTotal) : row.expanded ? 'Hide' : 'Add'}
                      </button>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => removeRow(row.id)}
                        disabled={rows.length === 1}
                        className="p-1.5 text-slate-300 hover:text-red-400 disabled:opacity-30 transition-colors rounded-lg hover:bg-red-50 flex-shrink-0"
                      >
                        <FontAwesomeIcon icon={faXmark} />
                      </button>
                    </div>

                    {/* CTC Breakdown (expanded) */}
                    {row.expanded && (
                      <div className="px-5 pb-5 border-t border-dashed border-slate-200 bg-slate-50/50">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                          {CTC_SECTIONS.map(section => (
                            <div key={section.key} className="space-y-2">
                              <div className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full ${section.color}`}>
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
                                        value={row.breakdown[field.key]}
                                        onChange={e => updateBreakdown(row.id, field.key, e.target.value)}
                                        placeholder="0"
                                        className="w-full pl-6 pr-2 py-1.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 placeholder-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        {ctcTotal > 0 && (
                          <div className="mt-4 flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total CTC</span>
                            <span className="text-base font-extrabold text-slate-900">{formatCTC(ctcTotal)}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button type="button" onClick={addRow}
                className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
                <FontAwesomeIcon icon={faPlus} className="text-xs" />
                Add another row
              </button>
              <button
                type="submit"
                disabled={loading || !filledCount}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm">
                {loading
                  ? <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  : <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
                }
                Send {filledCount} Invite{filledCount !== 1 ? 's' : ''}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

// ─────────────────────────────────────────
// SUCCESS TOAST
// ─────────────────────────────────────────
function SuccessToast({ people, onDismiss }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 rounded-2xl shadow-xl p-4 flex items-start gap-3 max-w-sm">
      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
        <FontAwesomeIcon icon={faCheck} className="text-emerald-600 text-sm" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-800">
          {people.length} invite{people.length !== 1 ? 's' : ''} sent!
        </p>
        <p className="text-xs text-slate-500 mt-0.5 truncate">
          {people.slice(0, 2).map(p => p.name || p.email).join(', ')}
          {people.length > 2 ? ` +${people.length - 2} more` : ''}
        </p>
      </div>
      <button onClick={onDismiss} className="text-slate-300 hover:text-slate-500 transition-colors p-1">
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </div>
  );
}

// ─────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────
export function AddEmployees() {
  const [tab, setTab] = useState('single');
  const [toasts, setToasts] = useState([]);

  function handleSuccess(people) {
    const id = Date.now();
    setToasts(p => [...p, { id, people }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4000);
  }

  return (
    <div className="flex flex-col h-full">
      {/* Page header */}
      <div className="flex-shrink-0 px-8 py-6 border-b border-slate-200 bg-white">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faUserPlus} className="text-blue-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Add Employees</h1>
        </div>
        <p className="text-sm text-slate-500 ml-12">
          Add people to your company. Invite emails will be sent — they'll set their own password on first login.
        </p>
      </div>

      {/* Tab switcher */}
      <div className="flex-shrink-0 px-8 pt-6 pb-0">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit">
          <button
            onClick={() => setTab('single')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all
              ${tab === 'single' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <FontAwesomeIcon icon={faUserPlus} className="text-xs" />
            Single
          </button>
          <button
            onClick={() => setTab('bulk')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all
              ${tab === 'bulk' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <FontAwesomeIcon icon={faUsers} className="text-xs" />
            Bulk
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        {tab === 'single' && <SingleAdd onSuccess={handleSuccess} />}
        {tab === 'bulk'   && <BulkAdd   onSuccess={handleSuccess} />}
      </div>

      {/* Toasts */}
      {toasts.map(t => (
        <SuccessToast
          key={t.id}
          people={t.people}
          onDismiss={() => setToasts(p => p.filter(x => x.id !== t.id))}
        />
      ))}
    </div>
  );
}
