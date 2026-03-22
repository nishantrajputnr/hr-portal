import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faThumbtack, faFilePdf, faDownload, faPlus,
  faMagnifyingGlass, faCloudArrowUp, faEye,
  faScaleBalanced, faCalendarCheck, faHouseLaptop, faShieldHalved,
  faLock, faPlane, faChartLine, faGift,
  faIdCard, faGraduationCap, faFileLines, faBuildingColumns,
  faBullhorn, faHeartPulse,
  faCircleCheck,
} from '@fortawesome/free-solid-svg-icons';
import { PageLayout } from '../components/layout/PageLayout';

const PINNED_DOCS = [
  { label: 'Offer Letter',          note: 'Issued Jan 15, 2022' },
  { label: 'Employment Contract',   note: 'Signed Jan 15, 2022' },
  { label: 'Latest Salary Slip',    note: 'March 2025' },
  { label: 'PF Statement',          note: 'FY 2024-25' },
];

const HR_POLICIES = [
  { icon: faScaleBalanced, bg: 'bg-blue-100',   iconCls: 'text-blue-600',   btnCls: 'bg-blue-50 hover:bg-blue-100 text-blue-700',   label: 'Code of Conduct',             updated: 'Updated Feb 2025' },
  { icon: faCalendarCheck, bg: 'bg-emerald-100', iconCls: 'text-emerald-600',btnCls: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700', label: 'Leave Policy',          updated: 'Updated Jan 2025' },
  { icon: faHouseLaptop,   bg: 'bg-purple-100', iconCls: 'text-purple-600', btnCls: 'bg-purple-50 hover:bg-purple-100 text-purple-700', label: 'Work From Home Policy',      updated: 'Updated Mar 2025' },
  { icon: faShieldHalved,  bg: 'bg-red-100',    iconCls: 'text-red-600',    btnCls: 'bg-red-50 hover:bg-red-100 text-red-700',      label: 'Anti-Harassment Policy',      updated: 'Updated Dec 2024' },
  { icon: faLock,          bg: 'bg-amber-100',  iconCls: 'text-amber-600',  btnCls: 'bg-amber-50 hover:bg-amber-100 text-amber-700', label: 'IT & Data Security Policy',   updated: 'Updated Jan 2025' },
  { icon: faPlane,         bg: 'bg-indigo-100', iconCls: 'text-indigo-600', btnCls: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700', label: 'Travel & Expense Policy',  updated: 'Updated Nov 2024' },
  { icon: faChartLine,     bg: 'bg-teal-100',   iconCls: 'text-teal-600',   btnCls: 'bg-teal-50 hover:bg-teal-100 text-teal-700',   label: 'Performance Review Policy',   updated: 'Updated Jan 2025' },
  { icon: faGift,          bg: 'bg-rose-100',   iconCls: 'text-rose-600',   btnCls: 'bg-rose-50 hover:bg-rose-100 text-rose-700',   label: 'Benefits & Perks Guide',      updated: 'Updated Jan 2025' },
];

const MY_DOCS = [
  { icon: faIdCard,          label: 'Aadhaar Card',                date: 'Mar 2022' },
  { icon: faIdCard,          label: 'PAN Card',                    date: 'Mar 2022' },
  { icon: faGraduationCap,   label: 'Educational Certificates',    date: 'Apr 2022' },
  { icon: faFileLines,       label: 'Previous Employment Letter',  date: 'Mar 2022' },
  { icon: faBuildingColumns, label: 'Bank Account Details',        date: 'Jan 2022' },
];

const ANNOUNCEMENTS = [
  {
    icon: faBullhorn,    bg: 'bg-blue-500',    border: 'border-blue-100 bg-blue-50',    linkCls: 'text-blue-600 hover:text-blue-700',
    title: 'Q1 2025 Appraisal Cycle Open',
    body: 'The Q1 2025 performance appraisal cycle is now open. Please submit your self-assessment by March 31.',
    meta: 'HR Team · Mar 1, 2025',
  },
  {
    icon: faHouseLaptop, bg: 'bg-purple-500',  border: 'border-purple-100 bg-purple-50', linkCls: 'text-purple-600 hover:text-purple-700',
    title: 'Updated WFH Policy Effective April 1',
    body: 'Our Work From Home policy has been updated. New guidelines take effect from April 1, 2025.',
    meta: 'HR Team · Feb 20, 2025',
  },
  {
    icon: faHeartPulse,  bg: 'bg-emerald-500', border: 'border-emerald-100 bg-emerald-50', linkCls: 'text-emerald-600 hover:text-emerald-700',
    title: 'Annual Health Check-up Camp — Apr 5',
    body: 'Annual health check-up camp will be held at the office on April 5. All employees are encouraged to participate.',
    meta: 'HR Team · Feb 15, 2025',
  },
];

export function HRDocuments() {
  return (
    <PageLayout>
      <div className="flex-1 overflow-y-auto p-6">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-800">HR Documents</h1>
            <p className="text-sm text-slate-500 mt-1">Access your employment documents, company policies, and important HR resources.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FontAwesomeIcon icon={faMagnifyingGlass} className="text-slate-400 text-xs" />
              </div>
              <input className="pl-8 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-48" placeholder="Search documents..." type="text" />
            </div>
            <button className="flex items-center gap-2 bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors shadow-sm whitespace-nowrap">
              <FontAwesomeIcon icon={faPlus} />
              Request New Document
            </button>
          </div>
        </div>

        {/* Pinned Documents */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <FontAwesomeIcon icon={faThumbtack} className="text-amber-500 text-sm" />
            <h2 className="font-semibold text-slate-800">Pinned Documents</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {PINNED_DOCS.map((doc, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col gap-3 min-w-[220px] flex-shrink-0 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={faFilePdf} className="text-red-500 text-lg" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">{doc.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">PDF Document</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500">{doc.note}</p>
                <button className="flex items-center justify-center gap-2 w-full bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 text-xs font-semibold py-2 rounded-lg transition-colors border border-slate-200 hover:border-blue-200">
                  <FontAwesomeIcon icon={faDownload} className="text-xs" />
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* HR Policies */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800">HR Policies</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">View All</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HR_POLICIES.map((p, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-full ${p.bg} flex items-center justify-center flex-shrink-0`}>
                    <FontAwesomeIcon icon={p.icon} className={p.iconCls} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 text-sm leading-tight">{p.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{p.updated}</p>
                  </div>
                </div>
                <button className={`flex items-center justify-center gap-1.5 w-full ${p.btnCls} text-xs font-semibold py-2 rounded-lg transition-colors`}>
                  <FontAwesomeIcon icon={faEye} className="text-xs" />
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* My Documents & Announcements */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {/* My Documents Table */}
          <div className="xl:col-span-3 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800">My Documents</h2>
              <button className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                <FontAwesomeIcon icon={faCloudArrowUp} className="text-xs" />
                Upload New
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    {['Document', 'Status', 'Date', 'Actions'].map(h => (
                      <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {MY_DOCS.map((doc, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2.5">
                          <FontAwesomeIcon icon={doc.icon} className="text-slate-400 text-sm" />
                          <span className="font-medium text-slate-700">{doc.label}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                          <FontAwesomeIcon icon={faCircleCheck} className="text-xs" />
                          Verified
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs">{doc.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors">View</button>
                          <span className="text-slate-200">|</span>
                          <button className="text-xs text-slate-500 hover:text-slate-700 font-medium transition-colors">Download</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Company Announcements */}
          <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800">Company Announcements</h2>
              <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">3 New</span>
            </div>
            <div className="p-5 space-y-4">
              {ANNOUNCEMENTS.map((a, i) => (
                <div key={i} className={`rounded-xl border ${a.border} p-4`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-full ${a.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <FontAwesomeIcon icon={a.icon} className="text-white text-xs" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-800 text-sm">{a.title}</p>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{a.body}</p>
                      <div className="flex items-center justify-between mt-2.5">
                        <span className="text-xs text-slate-400">{a.meta}</span>
                        <button className={`text-xs font-medium transition-colors ${a.linkCls}`}>Read more</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </PageLayout>
  );
}
