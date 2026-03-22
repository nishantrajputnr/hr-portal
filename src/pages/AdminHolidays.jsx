import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUmbrellaBeach,
  faPlus,
  faPencil,
  faTrash,
  faCheck,
  faXmark,
  faChevronDown,
} from '@fortawesome/free-solid-svg-icons';
import { HOLIDAYS, TYPE_COLORS } from '../data/holidays';

const TYPES = ['National', 'Restricted', 'Regional', 'Company Off'];

function getDayOfWeek(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', { weekday: 'long' });
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

const EMPTY_FORM = { date: '', name: '', type: 'National', note: '' };

export function AdminHolidays() {
  const [holidays, setHolidays] = useState([...HOLIDAYS]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [toast, setToast] = useState(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const sorted = [...holidays].sort((a, b) => a.date.localeCompare(b.date));

  const totalCount = holidays.length;
  const nationalCount = holidays.filter(h => h.type === 'National').length;
  const companyOffCount = holidays.filter(h => h.type === 'Company Off').length;

  // ── Add ──────────────────────────────────────────────
  function handleAddSave() {
    if (!addForm.date || !addForm.name.trim()) return;
    const newEntry = {
      date: addForm.date,
      name: addForm.name.trim(),
      day: getDayOfWeek(addForm.date),
      type: addForm.type,
      note: addForm.note.trim(),
    };
    setHolidays(prev => [...prev, newEntry]);
    setAddForm(EMPTY_FORM);
    setShowAddForm(false);
    setToast('Holiday added successfully.');
  }

  function handleAddCancel() {
    setAddForm(EMPTY_FORM);
    setShowAddForm(false);
  }

  // ── Edit ─────────────────────────────────────────────
  function startEdit(holiday) {
    setEditId(holiday.date + holiday.name);
    setEditForm({
      date: holiday.date,
      name: holiday.name,
      type: holiday.type,
      note: holiday.note,
    });
    setShowAddForm(false);
  }

  function handleEditSave(holiday) {
    if (!editForm.date || !editForm.name.trim()) return;
    setHolidays(prev =>
      prev.map(h =>
        h.date === holiday.date && h.name === holiday.name
          ? {
              date: editForm.date,
              name: editForm.name.trim(),
              day: getDayOfWeek(editForm.date),
              type: editForm.type,
              note: editForm.note.trim(),
            }
          : h
      )
    );
    setEditId(null);
  }

  function handleEditCancel() {
    setEditId(null);
  }

  // ── Delete ────────────────────────────────────────────
  function handleDelete(holiday) {
    if (!window.confirm(`Delete "${holiday.name}"?`)) return;
    setHolidays(prev => prev.filter(h => !(h.date === holiday.date && h.name === holiday.name)));
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-600 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-fade-in">
          <FontAwesomeIcon icon={faCheck} />
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
                <FontAwesomeIcon icon={faUmbrellaBeach} className="text-amber-500" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">Holiday Calendar</h1>
            </div>
            <p className="text-sm text-slate-500 ml-12">Manage company holidays for the year.</p>
          </div>
          <button
            onClick={() => { setShowAddForm(true); setEditId(null); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <FontAwesomeIcon icon={faPlus} />
            Add Holiday
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          {/* Summary bar */}
          <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-4 text-xs text-slate-500 font-medium">
            <span className="text-slate-700 font-semibold">{totalCount} holidays</span>
            <span className="text-slate-300">·</span>
            <span>{nationalCount} national</span>
            <span className="text-slate-300">·</span>
            <span>{companyOffCount} company off</span>
          </div>

          {/* Add form */}
          {showAddForm && (
            <div className="px-6 py-4 border-b border-amber-100 bg-amber-50/40">
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-3">New Holiday</p>
              <div className="grid grid-cols-[160px_1fr_180px_1fr_auto] gap-3 items-end">
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-500">Date</label>
                  <input
                    type="date"
                    value={addForm.date}
                    onChange={e => setAddForm(f => ({ ...f, date: e.target.value }))}
                    className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-500">Name</label>
                  <input
                    type="text"
                    placeholder="Holiday name"
                    value={addForm.name}
                    onChange={e => setAddForm(f => ({ ...f, name: e.target.value }))}
                    className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-500">Type</label>
                  <div className="relative">
                    <select
                      value={addForm.type}
                      onChange={e => setAddForm(f => ({ ...f, type: e.target.value }))}
                      className="w-full appearance-none border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent bg-white"
                    >
                      {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <FontAwesomeIcon icon={faChevronDown} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-500">Note</label>
                  <input
                    type="text"
                    placeholder="Optional note"
                    value={addForm.note}
                    onChange={e => setAddForm(f => ({ ...f, note: e.target.value }))}
                    className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center gap-2 pb-0.5">
                  <button
                    onClick={handleAddSave}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
                    title="Save"
                  >
                    <FontAwesomeIcon icon={faCheck} className="text-sm" />
                  </button>
                  <button
                    onClick={handleAddCancel}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
                    title="Cancel"
                  >
                    <FontAwesomeIcon icon={faXmark} className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Column headers */}
          <div className="grid grid-cols-[160px_80px_1fr_140px_1fr_auto] gap-4 px-6 py-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <span>Date</span>
            <span>Day</span>
            <span>Holiday</span>
            <span>Type</span>
            <span>Note</span>
            <span />
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-100">
            {sorted.length === 0 && (
              <div className="px-6 py-12 text-center text-slate-400 text-sm">No holidays added yet.</div>
            )}
            {sorted.map(holiday => {
              const rowKey = holiday.date + holiday.name;
              const isEditing = editId === rowKey;
              const colors = TYPE_COLORS[holiday.type] ?? { bg: 'bg-slate-100', text: 'text-slate-600' };

              if (isEditing) {
                return (
                  <div key={rowKey} className="grid grid-cols-[160px_80px_1fr_140px_1fr_auto] gap-3 px-6 py-3 items-center bg-amber-50/30">
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={e => setEditForm(f => ({ ...f, date: e.target.value }))}
                      className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                    <span className="text-xs text-slate-400 truncate">
                      {getDayOfWeek(editForm.date)}
                    </span>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                      className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                    <div className="relative">
                      <select
                        value={editForm.type}
                        onChange={e => setEditForm(f => ({ ...f, type: e.target.value }))}
                        className="w-full appearance-none border border-slate-200 rounded-lg pl-2 pr-7 py-1.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent bg-white"
                      >
                        {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <FontAwesomeIcon icon={faChevronDown} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none" />
                    </div>
                    <input
                      type="text"
                      value={editForm.note}
                      onChange={e => setEditForm(f => ({ ...f, note: e.target.value }))}
                      className="border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    />
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleEditSave(holiday)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
                        title="Save"
                      >
                        <FontAwesomeIcon icon={faCheck} className="text-xs" />
                      </button>
                      <button
                        onClick={handleEditCancel}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
                        title="Cancel"
                      >
                        <FontAwesomeIcon icon={faXmark} className="text-xs" />
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div key={rowKey} className="grid grid-cols-[160px_80px_1fr_140px_1fr_auto] gap-4 px-6 py-4 items-center hover:bg-slate-50 transition-colors">
                  <span className="text-sm font-medium text-slate-700">{formatDate(holiday.date)}</span>
                  <span className="text-xs text-slate-400">{holiday.day}</span>
                  <span className="text-sm font-semibold text-slate-800 truncate">{holiday.name}</span>
                  <span className={`inline-flex w-fit text-xs font-semibold px-2.5 py-1 rounded-full ${colors.bg} ${colors.text}`}>
                    {holiday.type}
                  </span>
                  <span className="text-sm text-slate-400 truncate">{holiday.note}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => startEdit(holiday)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                      title="Edit"
                    >
                      <FontAwesomeIcon icon={faPencil} className="text-xs" />
                    </button>
                    <button
                      onClick={() => handleDelete(holiday)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete"
                    >
                      <FontAwesomeIcon icon={faTrash} className="text-xs" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
