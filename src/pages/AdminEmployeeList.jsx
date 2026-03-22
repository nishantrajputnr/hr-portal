import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faMagnifyingGlass,
  faSliders,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import { EMPLOYEES } from '../data/employees';

const DEPT_COLORS = {
  Engineering: 'bg-blue-50 text-blue-700',
  Product:     'bg-amber-50 text-amber-700',
  Sales:       'bg-emerald-50 text-emerald-700',
  Design:      'bg-pink-50 text-pink-700',
  HR:          'bg-violet-50 text-violet-700',
  Finance:     'bg-cyan-50 text-cyan-700',
};

export function AdminEmployeeList() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');

  const departments = [...new Set(EMPLOYEES.map(e => e.department))];

  const filtered = EMPLOYEES.filter(e => {
    const matchSearch = !search ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.title.toLowerCase().includes(search.toLowerCase());
    const matchDept = !deptFilter || e.department === deptFilter;
    return matchSearch && matchDept;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-8 py-6 bg-white border-b border-slate-200">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faUsers} className="text-blue-600" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Manage Employees</h1>
        </div>
        <p className="text-sm text-slate-500 ml-12">Edit employee details, revise compensation, or manage documents.</p>
      </div>

      {/* Filters */}
      <div className="flex-shrink-0 px-8 py-4 bg-white border-b border-slate-100 flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-slate-400 text-sm" />
          </span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, email, title…"
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faSliders} className="text-slate-400 text-sm" />
          <div className="flex gap-2">
            <button
              onClick={() => setDeptFilter('')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border
                ${!deptFilter ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
            >
              All
            </button>
            {departments.map(d => (
              <button
                key={d}
                onClick={() => setDeptFilter(d === deptFilter ? '' : d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border
                  ${deptFilter === d ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Table head */}
          <div className="grid grid-cols-[2fr_2fr_1.5fr_1fr_auto] gap-4 px-6 py-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <span>Employee</span>
            <span>Email</span>
            <span>Department</span>
            <span>Location</span>
            <span />
          </div>

          <div className="divide-y divide-slate-100">
            {filtered.length === 0 && (
              <div className="px-6 py-12 text-center text-slate-400 text-sm">No employees found.</div>
            )}
            {filtered.map(emp => (
              <div key={emp.id} className="grid grid-cols-[2fr_2fr_1.5fr_1fr_auto] gap-4 px-6 py-4 items-center hover:bg-slate-50 transition-colors">
                {/* Name + avatar */}
                <div className="flex items-center gap-3 min-w-0">
                  <img src={emp.img} alt={emp.name} className="w-9 h-9 rounded-full object-cover flex-shrink-0 border border-slate-100" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{emp.name}</p>
                    <p className="text-xs text-slate-400 truncate">{emp.title}</p>
                  </div>
                </div>

                {/* Email */}
                <p className="text-sm text-slate-500 truncate">{emp.email}</p>

                {/* Department */}
                <span className={`inline-flex w-fit text-xs font-semibold px-2.5 py-1 rounded-full ${DEPT_COLORS[emp.department] ?? 'bg-slate-100 text-slate-600'}`}>
                  {emp.department}
                </span>

                {/* Location */}
                <p className="text-sm text-slate-400 truncate">{emp.location}</p>

                {/* Action */}
                <Link
                  to={`/admin/employees/${emp.id}`}
                  className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                >
                  Manage
                  <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
