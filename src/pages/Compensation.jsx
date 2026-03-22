import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDownload,
  faArrowUp,
  faArrowTrendUp,
  faStar,
  faGift,
  faBriefcase,
} from '@fortawesome/free-solid-svg-icons';

const BREAKDOWN = [
  { section: 'Fixed Components', sectionColor: 'bg-blue-50/60 text-blue-700', items: [
    { name: 'Basic Salary', dot: 'bg-blue-600', monthly: '98,000', annual: '11,76,000', pct: 42, bar: 'bg-blue-600' },
    { name: 'House Rent Allowance (HRA)', dot: 'bg-blue-400', monthly: '46,667', annual: '5,60,000', pct: 20, bar: 'bg-blue-400' },
    { name: 'Special Allowance', dot: 'bg-indigo-400', monthly: '23,333', annual: '2,80,000', pct: 10, bar: 'bg-indigo-400' },
    { name: 'Leave Travel Allowance (LTA)', dot: 'bg-slate-300', monthly: '7,000', annual: '84,000', pct: 3, bar: 'bg-slate-300' },
  ]},
  { section: 'Variable Components', sectionColor: 'bg-emerald-50/60 text-emerald-700', items: [
    { name: 'Performance Bonus', dot: 'bg-emerald-500', monthly: '21,000', annual: '2,52,000', pct: 9, bar: 'bg-emerald-500', badge: 'Target 15%' },
    { name: 'Annual Bonus', dot: 'bg-teal-400', monthly: '14,000', annual: '1,68,000', pct: 6, bar: 'bg-teal-400' },
  ]},
  { section: 'Employer Contributions', sectionColor: 'bg-amber-50/60 text-amber-700', items: [
    { name: 'Provident Fund (PF)', dot: 'bg-amber-400', monthly: '11,760', annual: '1,41,120', pct: 5, bar: 'bg-amber-400' },
    { name: 'Gratuity', dot: 'bg-orange-300', monthly: '4,625', annual: '55,500', pct: 2, bar: 'bg-orange-300' },
    { name: 'Medical Insurance', dot: 'bg-rose-400', monthly: '5,833', annual: '70,000', pct: 3, bar: 'bg-rose-400' },
  ]},
];

const HISTORY = [
  {
    id: 'det-2024',
    dot: 'bg-blue-500',
    date: 'Jan 01, 2024',
    current: true,
    event: 'Promotion to Senior Product Manager',
    sub: 'Revised by Lisa Moore · Approved by HR',
    type: 'Promotion',
    typeColor: 'bg-violet-100 text-violet-700',
    typeIcon: faArrowTrendUp,
    ctc: '₹28,00,000',
    change: '+₹3,65,000',
    changePct: '+15.0%',
    details: [
      { label: 'Basic Salary', val: '₹11,76,000' },
      { label: 'HRA', val: '₹5,60,000' },
      { label: 'Allowances', val: '₹3,64,000' },
      { label: 'Variable + Benefits', val: '₹7,00,000' },
    ],
  },
  {
    id: 'det-2023',
    dot: 'bg-slate-300',
    date: 'Jan 01, 2023',
    event: 'Annual Merit Increase',
    sub: 'Performance rating: Exceeds Expectations',
    type: 'Merit',
    typeColor: 'bg-blue-100 text-blue-700',
    typeIcon: faStar,
    ctc: '₹24,35,000',
    change: '+₹1,21,750',
    changePct: '+5.3%',
    details: [
      { label: 'Basic Salary', val: '₹10,22,000' },
      { label: 'HRA', val: '₹4,87,000' },
      { label: 'Allowances', val: '₹3,17,000' },
      { label: 'Variable + Benefits', val: '₹6,09,000' },
    ],
  },
  {
    id: 'det-2022b',
    dot: 'bg-slate-300',
    date: 'Jul 01, 2022',
    event: 'Mid-Year Performance Bonus',
    sub: 'One-time payout · Not a salary revision',
    type: 'Bonus',
    typeColor: 'bg-emerald-100 text-emerald-700',
    typeIcon: faGift,
    ctcText: 'No change',
    change: '+₹1,00,000',
    changePct: 'one-time',
    noDetails: true,
  },
  {
    id: 'det-2022',
    dot: 'bg-slate-300',
    date: 'Jan 15, 2022',
    event: 'Joined as Product Manager',
    sub: 'Offer accepted · Onboarded to Product Team',
    type: 'Joining',
    typeColor: 'bg-slate-100 text-slate-600',
    typeIcon: faBriefcase,
    ctc: '₹23,13,250',
    changeText: 'Initial offer',
    details: [
      { label: 'Basic Salary', val: '₹9,72,000' },
      { label: 'HRA', val: '₹4,63,000' },
      { label: 'Allowances', val: '₹3,02,000' },
      { label: 'Variable + Benefits', val: '₹5,76,250' },
    ],
  },
];

export function Compensation() {
  const [view, setView] = useState('monthly');
  const [openDetails, setOpenDetails] = useState({});

  const toggleDetails = (id) => {
    setOpenDetails(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const isMonthly = view === 'monthly';

  return (
    <PageLayout>
    <div className="flex-1 overflow-y-auto p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-800">Compensation &amp; Payroll</h1>
            <p className="text-slate-500 text-sm mt-1">Your salary structure, package breakdown, and revision history.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <FontAwesomeIcon icon={faDownload} className="text-slate-400 text-xs" />
            Download Payslip
          </button>
        </div>

        {/* Summary Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Annual CTC</p>
            <p className="text-2xl font-bold text-slate-800">₹28,00,000</p>
            <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
              <FontAwesomeIcon icon={faArrowUp} className="text-[10px]" /> +15% since last revision
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Monthly Gross</p>
            <p className="text-2xl font-bold text-slate-800">₹2,33,333</p>
            <p className="text-xs text-slate-400 mt-1">Before deductions</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Est. Take-Home</p>
            <p className="text-2xl font-bold text-slate-800">₹1,72,406</p>
            <p className="text-xs text-slate-400 mt-1">After tax &amp; deductions</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Next Pay Date</p>
            <p className="text-2xl font-bold text-slate-800">Apr 30</p>
            <p className="text-xs text-slate-400 mt-1">39 days away</p>
          </div>
        </div>

        {/* Breakdown + Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Salary Breakdown Table */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">Salary Breakdown</h2>
              <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => setView('monthly')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${isMonthly ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500'}`}
                >Monthly</button>
                <button
                  onClick={() => setView('annual')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${!isMonthly ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-500'}`}
                >Annual</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Component</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">{isMonthly ? 'Monthly' : 'Annual'}</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">% of CTC</th>
                  </tr>
                </thead>
                <tbody>
                  {BREAKDOWN.map(group => (
                    <>
                      <tr key={group.section} className={group.sectionColor}>
                        <td colSpan="3" className="px-6 py-2 text-xs font-semibold uppercase tracking-wider">{group.section}</td>
                      </tr>
                      {group.items.map(item => (
                        <tr key={item.name} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-3.5">
                            <div className="flex items-center gap-2.5">
                              <div className={`w-2 h-2 rounded-full ${item.dot} flex-shrink-0`}></div>
                              <span className="font-medium text-slate-800">{item.name}</span>
                              {item.badge && (
                                <span className="ml-2 text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-full">{item.badge}</span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-3.5 text-right font-semibold text-slate-800">
                            ₹{isMonthly ? item.monthly : item.annual}
                          </td>
                          <td className="px-6 py-3.5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <div className="w-16 bg-slate-100 rounded-full h-1.5">
                                <div className={`${item.bar} h-1.5 rounded-full`} style={{ width: `${item.pct}%` }}></div>
                              </div>
                              <span className="text-slate-500 text-xs w-8 text-right">{item.pct}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </>
                  ))}
                  <tr className="bg-slate-800 text-white">
                    <td className="px-6 py-4 font-bold text-sm">Total CTC</td>
                    <td className="px-6 py-4 text-right font-bold text-sm">₹{isMonthly ? '2,33,333' : '28,00,000'}</td>
                    <td className="px-6 py-4 text-right font-bold text-sm text-slate-300">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Donut + Deductions */}
          <div className="flex flex-col gap-5">
            {/* Donut Chart */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col items-center">
              <h2 className="font-semibold text-slate-800 mb-1 self-start">Distribution</h2>
              <p className="text-xs text-slate-500 mb-5 self-start">Annual CTC breakdown</p>
              <div className="relative w-40 h-40 mb-5">
                <svg className="w-full h-full" style={{ transform: 'rotate(-90deg)' }} viewBox="-2 -2 40 40" overflow="visible">
                  <circle cx="18" cy="18" fill="transparent" r="15.91549430918954" stroke="#e2e8f0" strokeDasharray="100 0" strokeDashoffset="0" strokeWidth="5.5" />
                  <circle cx="18" cy="18" fill="transparent" r="15.91549430918954" stroke="#275496" strokeDasharray="75 25" strokeDashoffset="0" strokeWidth="5.5" />
                  <circle cx="18" cy="18" fill="transparent" r="15.91549430918954" stroke="#10b981" strokeDasharray="15 85" strokeDashoffset="-75" strokeWidth="5.5" />
                  <circle cx="18" cy="18" fill="transparent" r="15.91549430918954" stroke="#f59e0b" strokeDasharray="10 90" strokeDashoffset="-90" strokeWidth="5.5" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-sm font-bold text-slate-800 leading-tight">₹28 LPA</span>
                  <span className="text-xs text-slate-500">annual</span>
                </div>
              </div>
              <div className="w-full space-y-2.5 text-sm">
                {[
                  { color: '#275496', label: 'Fixed', val: '75% · ₹21,00,000' },
                  { color: '#10b981', label: 'Variable', val: '15% · ₹4,20,000' },
                  { color: '#f59e0b', label: 'Employer', val: '10% · ₹2,80,000' },
                ].map(d => (
                  <div key={d.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded flex-shrink-0" style={{ backgroundColor: d.color }}></div>
                      <span className="text-slate-600">{d.label}</span>
                    </div>
                    <span className="font-semibold text-slate-800">{d.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deductions Summary */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
              <h2 className="font-semibold text-slate-800 mb-4">Monthly Deductions</h2>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Income Tax (TDS)</span>
                  <span className="font-medium text-rose-600">− ₹46,667</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Employee PF</span>
                  <span className="font-medium text-rose-600">− ₹11,760</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Professional Tax</span>
                  <span className="font-medium text-rose-600">− ₹2,500</span>
                </div>
                <div className="border-t border-slate-100 pt-2.5 flex justify-between items-center">
                  <span className="font-semibold text-slate-800">Net Take-Home</span>
                  <span className="font-bold text-emerald-600 text-base">₹1,72,406</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compensation History Table */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">Compensation History</h2>
              <p className="text-xs text-slate-500 mt-0.5">All packages &amp; revisions since joining</p>
            </div>
            <span className="text-xs text-slate-400 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full font-medium">4 records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Effective Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Event</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Annual CTC</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Change</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Breakdown</th>
                </tr>
              </thead>
              <tbody>
                {HISTORY.map(row => (
                  <>
                    <tr key={row.id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${row.id === 'det-2022b' ? '' : ''}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${row.dot} flex-shrink-0`}></div>
                          <span className={`font-medium ${row.current ? 'text-slate-800' : 'text-slate-700'}`}>{row.date}</span>
                          {row.current && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">Current</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className={`font-medium ${row.current ? 'text-slate-800' : 'text-slate-700'}`}>{row.event}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{row.sub}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${row.typeColor}`}>
                          <FontAwesomeIcon icon={row.typeIcon} className="text-[10px]" /> {row.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-800">
                        {row.ctcText || row.ctc}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {row.change && <span className="text-emerald-600 font-semibold">{row.change}</span>}
                        {row.changePct && <p className="text-xs text-emerald-500">{row.changePct}</p>}
                        {row.changeText && <span className="text-slate-400 text-xs font-medium">{row.changeText}</span>}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {!row.noDetails && row.details ? (
                          <button onClick={() => toggleDetails(row.id)} className="text-xs text-blue-600 hover:underline font-medium">
                            {openDetails[row.id] ? 'Hide' : 'View'}
                          </button>
                        ) : (
                          <span className="text-xs text-slate-300">—</span>
                        )}
                      </td>
                    </tr>
                    {!row.noDetails && row.details && openDetails[row.id] && (
                      <tr key={`${row.id}-details`} className="bg-blue-50/40 border-b border-blue-100">
                        <td colSpan="6" className="px-6 py-4">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {row.details.map(d => (
                              <div key={d.label} className="bg-white rounded-lg border border-slate-200 p-3 text-center">
                                <p className="text-xs text-slate-500 mb-1">{d.label}</p>
                                <p className="font-bold text-slate-800">{d.val}</p>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
    </PageLayout>
  );
}
