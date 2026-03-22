import { Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUmbrellaBeach,
  faStar,
  faChampagneGlasses,
  faCheck,
  faCalendarPlus,
  faComments,
} from '@fortawesome/free-solid-svg-icons';
import {
  faCalendarCheck,
  faCalendarDays,
  faFaceSmile,
  faFileLines,
} from '@fortawesome/free-regular-svg-icons';
import { SARAH_IMG } from '../data/employees';

const teamImgs = {
  sarahJ: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdVHsZSNN6Zvi7JEK9crXX06Y_ejFfopusk-LrRIj8ZP5HXwTYBUI6CRWqPmMoR2Ssjl398ZVuXSc5WwgLe1P1bMYISgiL80Lm3IA0rBdWXT8GsHIDOrFcKiHl1Wk_I2AXMpb95bv2w7wbfrXIETFmGnanmi6UB9elXJGG6WYYDrJrzaXqEmQixoc0heYVdvPMyuQ5SbbMJTTEWboNrKJ2uyaf5dKPYXB4HHyJ38mzOmwz3iD5y5FysoYO7Fb9kK0LVbO4v4grpM3i',
  michaelB: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5v6_9eiwEcRLmvnuV2DTC8SGFv8fu_UNWJ9ne-HJODYvp4Y5vBxAXTUotN8Bf5D421oeERsisI5H8xiJzIPi1G9HoC2mO9bHGlA19lpZd-sJJP8cXTW8Q5l1pSk_bcUPYPP3nUzfxq-sTrRbDQ8GNKsw33JEb0h7CIO9syUXzdsTtyoP_pmS4vyaRAd8MJP41V_5QrbSql6ZAlf6nCJKidN63HhDQ-tFl2yf75O5tHFF6CYWv2PKkrajBwcZ-qIzQfOUQ5vz7jR8W',
  davidL: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCl04T5ab9pMZAJ49JOlAOfXODhvlAoNA-6glH78o_q621w3s27hVMpSKBybiOWYpa4dqMDw0cr7rFUQtBX9HueWKsFtxJ1ae955PWPVUzDT1QeQsly26BVPjRv2DZ0cbC6wHK6LIqpLdo_UhVIlnD2C7kBjeEngE_O4b-qfX8pAdH9p4R3aK5A0KxMPr9mVILhefAi6ny-6ZI-MQEXSqUx-a4HIoruKtdfnOQ4CUiqESXLrsC1XfF-97GPD1d9P7qEDQD6kZNEmKrS',
  emilyC: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqOXChohgjgGsFvIxZtF7mgek3g1LbT1IPRxKRfTefvTEf3D7jpYOrU2baftxBNcaLX8kGlU2DYxyoNzhzcZ2rHEMxsxROKgw32xMNMV9jMgQwUBs6rBjEXVeB0RIihQr2Le0ZFMSnrZh2yFmQ8GUej7KutCJSnBGMYKA1iM4PdgdjaInxmc24Kpd1xv-DpuUfi5D0zMDszhHNRNREePz8I3YXLRgK_14IPk17xZrBjy4bKgzl1xkB9FppjwZZBSiuY5duDM-kS-AP',
};

export function Dashboard() {
  return (
    <PageLayout>
    <div className="p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={SARAH_IMG} className="w-14 h-14 rounded-full border-2 border-white/30 object-cover" alt="Sarah Jenkins" />
            <div>
              <p className="text-blue-100 text-sm">Good Morning,</p>
              <h1 className="text-white text-2xl font-bold">Sarah Jenkins</h1>
              <p className="text-blue-200 text-sm mt-0.5">Senior Product Manager · Product Team</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-center text-white/90">
            <div>
              <p className="text-2xl font-bold text-white">2y 3m</p>
              <p className="text-xs text-blue-200 mt-0.5">At Company</p>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div>
              <p className="text-2xl font-bold text-white">8</p>
              <p className="text-xs text-blue-200 mt-0.5">Team Members</p>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div>
              <p className="text-2xl font-bold text-white">4.2<span className="text-base">/5</span></p>
              <p className="text-xs text-blue-200 mt-0.5">Performance</p>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div>
              <p className="text-2xl font-bold text-white">8</p>
              <p className="text-xs text-blue-200 mt-0.5">Leaves Left</p>
            </div>
          </div>
        </div>

        {/* Grid Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* My Leave Balances */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-800">My Leave Balances</h2>
              <Link to="/leaves" className="text-xs text-blue-600 hover:underline font-medium">Request Leave →</Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faCalendarCheck} className="text-green-600 text-sm" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700 font-medium">Annual Leave</span>
                    <span className="text-slate-500">8 / 20 remaining</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-amber-500 text-sm">💊</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700 font-medium">Sick Leave</span>
                    <span className="text-slate-500">7 / 10 remaining</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faFaceSmile} className="text-purple-500 text-sm" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700 font-medium">Casual Leave</span>
                    <span className="text-slate-500">4 / 5 remaining</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: '20%' }}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-500 text-sm">💼</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700 font-medium">Comp Off</span>
                    <span className="text-slate-500">3 / 3 remaining</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Team on Leave Today */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-4">Team on Leave Today</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { img: teamImgs.sarahJ, name: 'Sarah J.', tag: 'Annual', tagColor: 'bg-green-100 text-green-700' },
                { img: teamImgs.michaelB, name: 'Michael B.', tag: 'Sick', tagColor: 'bg-amber-100 text-amber-700' },
                { img: teamImgs.davidL, name: 'David L.', tag: 'Casual', tagColor: 'bg-purple-100 text-purple-700' },
                { img: teamImgs.emilyC, name: 'Emily C.', tag: 'Annual', tagColor: 'bg-green-100 text-green-700' },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                  <img src={p.img} className="w-9 h-9 rounded-full object-cover flex-shrink-0" alt={p.name} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{p.name}</p>
                    <span className={`text-xs ${p.tagColor} px-1.5 py-0.5 rounded-full`}>{p.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grid Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* My Pending Requests */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-800">My Pending Requests</h2>
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">2 pending</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-amber-50 border border-amber-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                    <FontAwesomeIcon icon={faCalendarDays} className="text-amber-600 text-sm" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Annual Leave</p>
                    <p className="text-xs text-slate-500">Nov 25–28 · 4 days</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full">Pending</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FontAwesomeIcon icon={faFileLines} className="text-blue-600 text-sm" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Expense Report</p>
                    <p className="text-xs text-slate-500">Oct conference · $840</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full">In Review</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <FontAwesomeIcon icon={faCalendarDays} className="text-green-600 text-sm" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">Sick Leave</p>
                    <p className="text-xs text-slate-500">Oct 13 · 1 day</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-green-700 bg-green-100 px-2.5 py-1 rounded-full">Approved</span>
              </div>
            </div>
          </div>

          {/* Upcoming Birthdays & Anniversaries */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-4">Upcoming Birthdays &amp; Anniversaries</h2>
            <div className="space-y-3">
              {[
                { day: '15', month: 'Nov', img: teamImgs.sarahJ, name: 'Lisa M.', event: 'Birthday 🎂', bg: 'bg-pink-50 text-pink-600' },
                { day: '20', month: 'Nov', img: teamImgs.michaelB, name: 'Mark T.', event: '5 Year Anniversary 🎉', bg: 'bg-blue-50 text-blue-600' },
                { day: '28', month: 'Nov', img: teamImgs.davidL, name: 'James R.', event: 'Birthday 🎂', bg: 'bg-orange-50 text-orange-600' },
              ].map((b) => (
                <div key={b.name + b.day} className="flex items-center gap-4 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className={`${b.bg} text-xs font-semibold px-2.5 py-2 rounded-lg w-14 text-center flex-shrink-0`}>
                    <p className="text-base font-bold leading-none">{b.day}</p>
                    <p className="text-xs">{b.month}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-1">
                    <img src={b.img} className="w-8 h-8 rounded-full object-cover" alt={b.name} />
                    <div>
                      <p className="text-sm font-medium text-slate-800">{b.name}</p>
                      <p className="text-xs text-slate-500">{b.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grid Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Holiday Calendar */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-4">Holiday Calendar</h2>
            <div className="space-y-2">
              <div className="flex items-center gap-4 p-3 bg-green-50 rounded-xl border border-green-100">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faUmbrellaBeach} className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">Thanksgiving Day</p>
                  <p className="text-xs text-slate-500">Thu, Nov 23 · Upcoming in 1 day</p>
                </div>
                <span className="ml-auto text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Tomorrow</span>
              </div>
              <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-10 h-10 bg-slate-400 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faStar} className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">Christmas Day</p>
                  <p className="text-xs text-slate-500">Mon, Dec 25 · 32 days away</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-10 h-10 bg-slate-400 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faChampagneGlasses} className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">New Year's Day</p>
                  <p className="text-xs text-slate-500">Mon, Jan 1 · 39 days away</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-base font-semibold text-slate-800 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FontAwesomeIcon icon={faCheck} className="text-green-600 text-xs" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">Sick leave approved</p>
                  <p className="text-xs text-slate-500">Oct 13 — Approved by Lisa Moore</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FontAwesomeIcon icon={faFileLines} className="text-blue-600 text-xs" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">Self-review form opened</p>
                  <p className="text-xs text-slate-500">Q3 2024 cycle — Due Oct 15</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FontAwesomeIcon icon={faComments} className="text-purple-600 text-xs" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">Feedback received from Mark T.</p>
                  <p className="text-xs text-slate-500">Yesterday, 3:45 PM</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FontAwesomeIcon icon={faCalendarPlus} className="text-amber-600 text-xs" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">Leave request submitted</p>
                  <p className="text-xs text-slate-500">Nov 25–28 · Awaiting approval</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
    </PageLayout>
  );
}
