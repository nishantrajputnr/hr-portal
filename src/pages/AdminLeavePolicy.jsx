import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarCheck,
  faPencil,
  faTrash,
  faCheck,
  faXmark,
  faPlus,
  faFloppyDisk,
} from '@fortawesome/free-solid-svg-icons';
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons';

// ── Initial data ────────────────────────────────
// credit: 'monthly' | 'annually' | 'on_joining' (one-time leaves credited once on joining)
const INITIAL_LEAVE_TYPES = [
  { id: 1, name: 'Annual Leave',    days: 12,  carryForward: true,  encashable: true,  paid: true,  oneTime: false, credit: 'annually'   },
  { id: 2, name: 'Sick Leave',      days: 10,  carryForward: false, encashable: false, paid: true,  oneTime: false, credit: 'annually'   },
  { id: 3, name: 'Casual Leave',    days: 5,   carryForward: false, encashable: false, paid: true,  oneTime: false, credit: 'monthly'    },
  { id: 4, name: 'Earned Leave',    days: 15,  carryForward: true,  encashable: true,  paid: true,  oneTime: false, credit: 'monthly'    },
  { id: 5, name: 'Maternity Leave', days: 180, carryForward: false, encashable: false, paid: true,  oneTime: true,  credit: 'on_joining' },
  { id: 6, name: 'Paternity Leave', days: 15,  carryForward: false, encashable: false, paid: true,  oneTime: false, credit: 'annually'   },
  { id: 7, name: 'Marriage Leave',  days: 3,   carryForward: false, encashable: false, paid: true,  oneTime: true,  credit: 'on_joining' },
  { id: 8, name: 'Loss of Pay',     days: null,carryForward: false, encashable: false, paid: false, oneTime: false, credit: 'monthly'    },
];

let nextId = INITIAL_LEAVE_TYPES.length + 1;

// ── Toast ────────────────────────────────────────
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

// ── Boolean badge (view mode) ────────────────────
function BoolBadge({ value }) {
  return value
    ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">Yes</span>
    : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-500">No</span>;
}

// ── Toggle pill (edit mode) ──────────────────────
function TogglePill({ value, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border transition-colors
        ${value
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
          : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'}`}
    >
      {value ? 'Yes' : 'No'}
    </button>
  );
}

// ── Table row ────────────────────────────────────
function LeaveRow({ row, onEdit, onSave, onCancel, onDelete, onChange }) {
  const isEditing = row._editing;

  function handleSave() {
    onSave(row.id);
  }

  function handleCancel() {
    onCancel(row.id);
  }

  function handleDelete() {
    if (window.confirm(`Delete "${row.name || 'this leave type'}"? This cannot be undone.`)) {
      onDelete(row.id);
    }
  }

  return (
    <tr className={`border-b border-slate-100 last:border-b-0 transition-colors ${isEditing ? 'bg-emerald-50/30' : 'hover:bg-slate-50'}`}>

      {/* Leave Type Name */}
      <td className="px-5 py-3.5">
        {isEditing ? (
          <input
            type="text"
            value={row.name}
            onChange={e => onChange(row.id, 'name', e.target.value)}
            placeholder="Leave type name"
            className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-300 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        ) : (
          <span className="text-sm font-medium text-slate-800">{row.name}</span>
        )}
      </td>

      {/* Annual Quota */}
      <td className="px-5 py-3.5">
        {isEditing ? (
          <input
            type="number"
            value={row.days === null ? '' : row.days}
            onChange={e => {
              const val = e.target.value === '' ? null : parseInt(e.target.value, 10);
              onChange(row.id, 'days', isNaN(val) ? null : val);
            }}
            placeholder="Unlimited"
            min="0"
            className="w-28 px-3 py-1.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-300 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        ) : (
          <span className="text-sm text-slate-700">
            {row.days === null
              ? <span className="text-xs font-semibold bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full">Unlimited</span>
              : row.days}
          </span>
        )}
      </td>

      {/* Carry Forward */}
      <td className="px-5 py-3.5">
        {isEditing
          ? <TogglePill value={row.carryForward} onChange={v => onChange(row.id, 'carryForward', v)} />
          : <BoolBadge value={row.carryForward} />}
      </td>

      {/* Encashable */}
      <td className="px-5 py-3.5">
        {isEditing
          ? <TogglePill value={row.encashable} onChange={v => onChange(row.id, 'encashable', v)} />
          : <BoolBadge value={row.encashable} />}
      </td>

      {/* Paid */}
      <td className="px-5 py-3.5">
        {isEditing
          ? <TogglePill value={row.paid} onChange={v => onChange(row.id, 'paid', v)} />
          : <BoolBadge value={row.paid} />}
      </td>

      {/* One-Time */}
      <td className="px-5 py-3.5">
        {isEditing
          ? <TogglePill value={row.oneTime} onChange={v => onChange(row.id, 'oneTime', v)} />
          : row.oneTime
            ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">Lifetime</span>
            : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-500">Annual</span>}
      </td>

      {/* Credit Cycle */}
      <td className="px-5 py-3.5">
        {isEditing ? (
          <select
            value={row.credit}
            onChange={e => onChange(row.id, 'credit', e.target.value)}
            disabled={row.oneTime}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="monthly">Monthly</option>
            <option value="annually">Annually</option>
            <option value="on_joining">On Joining</option>
          </select>
        ) : (
          <>
            {row.credit === 'monthly'    && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">Monthly</span>}
            {row.credit === 'annually'   && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-700">Annually</span>}
            {row.credit === 'on_joining' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-500">On Joining</span>}
          </>
        )}
      </td>

      {/* Actions */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                title="Save"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                Save
              </button>
              <button
                type="button"
                onClick={handleCancel}
                title="Cancel"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-semibold transition-colors"
              >
                <FontAwesomeIcon icon={faXmark} className="text-[10px]" />
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onEdit(row.id)}
                title="Edit"
                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <FontAwesomeIcon icon={faPencil} className="text-xs" />
              </button>
              <button
                type="button"
                onClick={handleDelete}
                title="Delete"
                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <FontAwesomeIcon icon={faTrash} className="text-xs" />
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}

// ── Main component ───────────────────────────────
export function AdminLeavePolicy() {
  const [rows, setRows]       = useState(INITIAL_LEAVE_TYPES.map(r => ({ ...r, _editing: false, _original: null })));
  const [saving, setSaving]   = useState(false);
  const [toast, setToast]     = useState(null);

  // ── Row helpers ──────────────────────────────
  function handleEdit(id) {
    setRows(prev => prev.map(r =>
      r.id === id ? { ...r, _editing: true, _original: { ...r } } : r
    ));
  }

  function handleChange(id, field, value) {
    setRows(prev => prev.map(r =>
      r.id === id ? { ...r, [field]: value } : r
    ));
  }

  function handleSaveRow(id) {
    setRows(prev => prev.map(r =>
      r.id === id ? { ...r, _editing: false, _original: null } : r
    ));
  }

  function handleCancelRow(id) {
    setRows(prev => {
      const row = prev.find(r => r.id === id);
      // If it's a brand-new row (never saved before) just remove it
      if (row && row._isNew) {
        return prev.filter(r => r.id !== id);
      }
      return prev.map(r =>
        r.id === id && r._original
          ? { ...r._original, _editing: false, _original: null }
          : r
      );
    });
  }

  function handleDelete(id) {
    setRows(prev => prev.filter(r => r.id !== id));
  }

  function handleAddRow() {
    const newRow = {
      id: nextId++,
      name: '',
      days: null,
      carryForward: false,
      encashable: false,
      paid: true,
      oneTime: false,
      credit: 'annually',
      _editing: true,
      _original: null,
      _isNew: true,
    };
    setRows(prev => [...prev, newRow]);
  }

  // ── Save Policy ──────────────────────────────
  function handleSavePolicy() {
    // If any row is in edit mode, save it first
    setRows(prev => prev.map(r => r._editing ? { ...r, _editing: false, _original: null, _isNew: false } : r));

    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setToast('Leave policy saved successfully.');
      setTimeout(() => setToast(null), 3500);
    }, 700);
  }

  const SavePolicyButton = (
    <button
      type="button"
      onClick={handleSavePolicy}
      disabled={saving}
      className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm shadow-emerald-500/20"
    >
      {saving
        ? <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
        : <FontAwesomeIcon icon={faFloppyDisk} className="text-xs" />}
      Save Policy
    </button>
  );

  return (
    <div className="flex flex-col h-full">

      {/* ── Page Header ─────────────────────────── */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
                <FontAwesomeIcon icon={faCalendarCheck} className="text-emerald-600" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">Leave Policy</h1>
            </div>
            <p className="text-sm text-slate-500 ml-12">Configure leave types, quotas and rules for your company.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleAddRow}
              className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-sm border border-slate-200 transition-colors"
            >
              <FontAwesomeIcon icon={faPlus} className="text-emerald-600 text-xs" />
              Add Leave Type
            </button>
            {SavePolicyButton}
          </div>
        </div>
      </div>

      {/* ── Content ─────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Leave Type Name</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Annual Quota (days)</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Carry Forward</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Encashable</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Paid</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Frequency</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Credit Cycle</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-5 py-12 text-center text-sm text-slate-400">
                      No leave types configured. Add one to get started.
                    </td>
                  </tr>
                )}
                {rows.map(row => (
                  <LeaveRow
                    key={row.id}
                    row={row}
                    onEdit={handleEdit}
                    onSave={handleSaveRow}
                    onCancel={handleCancelRow}
                    onDelete={handleDelete}
                    onChange={handleChange}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              <span className="font-semibold text-slate-700">{rows.length}</span> leave type{rows.length !== 1 ? 's' : ''} configured
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddRow}
                className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
              >
                <FontAwesomeIcon icon={faPlus} className="text-[10px]" />
                Add Leave Type
              </button>
              <span className="text-slate-200">|</span>
              {SavePolicyButton}
            </div>
          </div>

        </div>
      </div>

      {toast && <Toast msg={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
