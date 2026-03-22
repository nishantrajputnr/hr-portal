import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFileShield,
  faFilePdf,
  faFileLines,
  faCloudArrowUp,
  faDownload,
  faTrash,
  faPlus,
  faCheck,
  faXmark,
  faChevronDown,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';

const INITIAL_DOCS = [
  { id: 1, name: 'Employee Handbook 2025',     category: 'Handbook', desc: 'Complete guide for employees.',          date: '2025-01-10', type: 'pdf' },
  { id: 2, name: 'Leave Policy',               category: 'Policy',   desc: 'Annual, sick and casual leave rules.',   date: '2025-01-10', type: 'pdf' },
  { id: 3, name: 'Code of Conduct',            category: 'Policy',   desc: 'Workplace behavior guidelines.',         date: '2025-01-15', type: 'pdf' },
  { id: 4, name: 'Work From Home Policy',      category: 'Policy',   desc: 'WFH eligibility and rules.',             date: '2025-02-01', type: 'pdf' },
  { id: 5, name: 'Expense Reimbursement Form', category: 'Form',     desc: 'Submit travel and expense claims.',      date: '2025-03-01', type: 'doc' },
  { id: 6, name: 'Offer Letter Template',      category: 'Template', desc: 'Standard offer letter format.',          date: '2025-01-05', type: 'doc' },
];

const CATEGORY_COLORS = {
  Policy:   'bg-blue-50 text-blue-700',
  Handbook: 'bg-emerald-50 text-emerald-700',
  Template: 'bg-violet-50 text-violet-700',
  Form:     'bg-amber-50 text-amber-700',
  Other:    'bg-slate-100 text-slate-600',
};

const CATEGORIES = ['Policy', 'Handbook', 'Template', 'Form', 'Other'];

function Toast({ msg, onDismiss }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white border border-emerald-200 rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-xs">
      <FontAwesomeIcon icon={faCheck} className="text-emerald-500 flex-shrink-0" />
      <p className="text-sm font-medium text-slate-800 flex-1">{msg}</p>
      <button onClick={onDismiss} className="text-slate-300 hover:text-slate-500 transition-colors">
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </div>
  );
}

export function AdminHRDocuments() {
  const [docs, setDocs] = useState(INITIAL_DOCS);
  const [form, setForm] = useState({ name: '', category: 'Policy', desc: '', file: null });
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState(null);
  const [nextId, setNextId] = useState(INITIAL_DOCS.length + 1);
  const fileInputRef = useRef(null);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  function handleFieldChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function handleFileChange(file) {
    if (!file) return;
    setForm(f => ({ ...f, file }));
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragging(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    setDragging(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileChange(file);
  }

  function handleInputFileChange(e) {
    handleFileChange(e.target.files?.[0] || null);
  }

  function inferType(file) {
    const name = file?.name?.toLowerCase() || '';
    if (name.endsWith('.pdf')) return 'pdf';
    return 'doc';
  }

  function todayString() {
    return new Date().toISOString().slice(0, 10);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (!form.file) return;

    setUploading(true);
    setTimeout(() => {
      const newDoc = {
        id: nextId,
        name: form.name.trim(),
        category: form.category,
        desc: form.desc.trim(),
        date: todayString(),
        type: inferType(form.file),
      };
      setDocs(d => [newDoc, ...d]);
      setNextId(n => n + 1);
      setForm({ name: '', category: 'Policy', desc: '', file: null });
      if (fileInputRef.current) fileInputRef.current.value = '';
      setUploading(false);
      showToast('Document uploaded successfully.');
    }, 800);
  }

  function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this document?')) return;
    setDocs(d => d.filter(doc => doc.id !== id));
  }

  function formatDate(dateStr) {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
      year: 'numeric', month: 'short', day: 'numeric',
    });
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faFileShield} className="text-violet-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">HR Documents</h1>
        </div>
        <p className="text-sm text-slate-500 ml-12">
          Upload and manage company policies, handbooks, and templates.
        </p>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="border border-slate-200 rounded-2xl shadow-sm bg-white overflow-hidden">

          {/* ── Section 1: Upload Document ── */}
          <div className="px-6 py-5 border-b border-slate-100">
            <h2 className="text-base font-semibold text-slate-800 mb-4">Upload Document</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name + Category row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Document Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleFieldChange}
                    placeholder="e.g. Remote Work Policy"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Category</label>
                  <div className="relative">
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleFieldChange}
                      className="w-full appearance-none px-3 py-2 pr-9 rounded-xl border border-slate-200 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all bg-white"
                    >
                      {CATEGORIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
                      <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  Description <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  name="desc"
                  value={form.desc}
                  onChange={handleFieldChange}
                  rows={2}
                  placeholder="Brief description of this document…"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Drop zone */}
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">File</label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`cursor-pointer flex flex-col items-center justify-center gap-2 px-4 py-8 rounded-xl border-2 border-dashed transition-all
                    ${dragging
                      ? 'border-violet-400 bg-violet-50'
                      : form.file
                        ? 'border-emerald-300 bg-emerald-50'
                        : 'border-slate-200 bg-slate-50 hover:border-violet-300 hover:bg-violet-50'
                    }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleInputFileChange}
                  />
                  {form.file ? (
                    <>
                      <FontAwesomeIcon icon={faCheck} className="text-emerald-500 text-xl" />
                      <p className="text-sm font-medium text-emerald-700">{form.file.name}</p>
                      <p className="text-xs text-slate-400">Click to change file</p>
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faCloudArrowUp} className="text-slate-400 text-2xl" />
                      <p className="text-sm text-slate-600 font-medium">Drag & drop or click to browse</p>
                      <p className="text-xs text-slate-400">Accepts PDF, DOC, DOCX</p>
                    </>
                  )}
                </div>
              </div>

              {/* Submit */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={uploading || !form.name.trim() || !form.file}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {uploading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Uploading…
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faPlus} />
                      Upload Document
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* ── Section 2: Uploaded Documents ── */}
          <div className="px-6 py-5">
            <h2 className="text-base font-semibold text-slate-800 mb-4">
              Uploaded Documents
              <span className="ml-2 text-xs font-normal text-slate-400">({docs.length})</span>
            </h2>

            {docs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <FontAwesomeIcon icon={faTriangleExclamation} className="text-slate-300 text-3xl mb-3" />
                <p className="text-sm text-slate-500">No documents uploaded yet.</p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {docs.map(doc => (
                  <li key={doc.id} className="flex items-start gap-4 py-4">
                    {/* File icon */}
                    <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
                      ${doc.type === 'pdf' ? 'bg-red-50' : 'bg-blue-50'}`}
                    >
                      <FontAwesomeIcon
                        icon={doc.type === 'pdf' ? faFilePdf : faFileLines}
                        className={doc.type === 'pdf' ? 'text-red-500' : 'text-blue-500'}
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className="text-sm font-semibold text-slate-800 truncate">{doc.name}</span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[doc.category] || CATEGORY_COLORS.Other}`}>
                          {doc.category}
                        </span>
                      </div>
                      {doc.desc && (
                        <p className="text-xs text-slate-500 truncate">{doc.desc}</p>
                      )}
                      <p className="text-xs text-slate-400 mt-0.5">Uploaded {formatDate(doc.date)}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                      <button
                        title="Download"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all"
                      >
                        <FontAwesomeIcon icon={faDownload} className="text-slate-400" />
                        Download
                      </button>
                      <button
                        title="Delete"
                        onClick={() => handleDelete(doc.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-100 text-xs font-medium text-red-500 hover:bg-red-50 hover:border-red-200 transition-all"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && <Toast msg={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
