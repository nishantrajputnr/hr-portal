import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBorderAll,
  faSitemap,
  faCircleInfo,
} from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { EMPLOYEES } from '../data/employees';

export function EmployeeDirectory() {
  const [activeTab, setActiveTab] = useState('dir');

  return (
    <PageLayout placeholder="Search people by name, role, department...">
    <div className="p-6 md:p-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-800">People Directory</h1>
            <p className="text-slate-500 text-sm mt-1">450 employees · WorkSphere Inc.</p>
          </div>
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-white rounded-xl border border-slate-200 p-1">
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${activeTab === 'dir' ? 'bg-blue-500 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
              onClick={() => setActiveTab('dir')}
            >
              <FontAwesomeIcon icon={faBorderAll} className="mr-1.5" /> Directory
            </button>
            <button
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${activeTab === 'org' ? 'bg-blue-500 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
              onClick={() => setActiveTab('org')}
            >
              <FontAwesomeIcon icon={faSitemap} className="mr-1.5" /> Org Chart
            </button>
          </div>
        </div>

        {/* Directory View */}
        {activeTab === 'dir' && (
          <div className="flex gap-6">
            {/* Filters */}
            <aside className="w-52 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 sticky top-4">
                <h2 className="text-sm font-semibold text-slate-800 mb-4">Filters</h2>
                <div className="mb-4 pb-4 border-b border-slate-100">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5">Department</h3>
                  <div className="space-y-2">
                    {['Engineering', 'HR', 'Sales', 'Product'].map(d => (
                      <label key={d} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600" />
                        <span className="text-sm text-slate-600">{d}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mb-4 pb-4 border-b border-slate-100">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5">Role Level</h3>
                  <div className="space-y-2">
                    {['Manager', 'Senior', 'Associate'].map(r => (
                      <label key={r} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600" />
                        <span className="text-sm text-slate-600">{r}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mb-4">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5">Location</h3>
                  <div className="space-y-2">
                    {['San Francisco', 'New York', 'London'].map(l => (
                      <label key={l} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600" />
                        <span className="text-sm text-slate-600">{l}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button className="w-full border border-slate-200 rounded-lg py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors">Clear All</button>
              </div>
            </aside>

            {/* Cards */}
            <section className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {EMPLOYEES.map(emp => (
                  <Link
                    key={emp.id}
                    to={`/people/${emp.id}`}
                    className={`rounded-xl border shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow relative ${emp.isYou ? 'bg-blue-50 border-2 border-blue-200' : 'bg-white border-slate-100'}`}
                  >
                    {emp.isYou && (
                      <span className="absolute top-3 right-3 text-xs font-semibold bg-blue-600 text-white px-2 py-0.5 rounded-full">You</span>
                    )}
                    <div className="flex items-start mb-3">
                      <img
                        src={emp.img}
                        className={`w-12 h-12 rounded-full mr-3 object-cover flex-shrink-0 ${emp.isYou ? 'border-2 border-blue-200' : 'border-2 border-slate-100'}`}
                        alt={emp.name}
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{emp.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{emp.title}</p>
                        <span className={`text-xs ${emp.deptColor} px-2 py-0.5 rounded-full mt-1 inline-block`}>{emp.department}</span>
                      </div>
                    </div>
                    <hr className={`mb-3 ${emp.isYou ? 'border-blue-100' : 'border-slate-100'}`} />
                    <div className="space-y-1.5 flex-1">
                      <p className="text-xs text-slate-500 flex items-center gap-2">
                        <FontAwesomeIcon icon={faEnvelope} className="text-blue-400 w-3.5" />
                        {emp.email}
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="text-blue-400 w-3.5 text-center text-xs">📞</span>
                        {emp.phone}
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="text-blue-400 w-3.5 text-center text-xs">📍</span>
                        {emp.location}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="flex items-center justify-between mt-6">
                <p className="text-sm text-slate-500">Showing 6 of 450 employees</p>
                <div className="flex items-center gap-1">
                  <button className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">←</button>
                  <button className="px-3 py-1.5 text-sm border border-blue-500 bg-blue-500 rounded-lg text-white">1</button>
                  <button className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">2</button>
                  <button className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">3</button>
                  <button className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">→</button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Org Chart View */}
        {activeTab === 'org' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 overflow-x-auto">
            <p className="text-sm text-slate-500 mb-8 flex items-center gap-2">
              <FontAwesomeIcon icon={faCircleInfo} className="text-blue-400" />
              Showing the full reporting hierarchy of WorkSphere Inc.{' '}
              <span className="ml-2 text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded-full text-xs">You are highlighted in blue</span>
            </p>

            {/* CEO */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-3 bg-slate-800 text-white px-5 py-3 rounded-xl shadow-md mb-0">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">RC</div>
                <div>
                  <p className="font-semibold text-sm">Robert Chen</p>
                  <p className="text-xs text-slate-300">Chief Executive Officer</p>
                </div>
                <span className="ml-4 text-xs bg-white/20 px-2 py-0.5 rounded-full">CEO</span>
              </div>
              <div className="w-px h-6 bg-slate-300 ml-7"></div>

              {/* L1: VP row */}
              <div className="flex gap-8 items-start">

                {/* Engineering */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-3 bg-white border-2 border-slate-200 px-4 py-3 rounded-xl shadow-sm min-w-[200px]">
                    <img src={EMPLOYEES[1].img} className="w-9 h-9 rounded-full object-cover flex-shrink-0" alt="David Lee" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">David Lee</p>
                      <p className="text-xs text-slate-500">VP Engineering</p>
                      <span className="text-xs bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded-full">Engineering</span>
                    </div>
                  </div>
                  <div className="w-px h-5 bg-slate-200"></div>
                  <div className="border-l-2 border-slate-200 pl-4 space-y-2 self-start">
                    {[{ initials: null, img: EMPLOYEES[0].img, name: 'Sarah Chen', role: 'Senior Engineer' },
                      { initials: null, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYmqxLpXK_CanafkdwNT1QxZi0nXBtiCDpPwuen1HpyNXVA58ujjfCgT-zVHNSDGA436x2yi7Eb_g9iJXvyqksTKi8aINOTk6lKDsqYph3o3v0I87VOzxCeyI90_jDLDDVwdyy6OPuarFJWShyfqRqMd7Y6esp-I2hOTl6kloWv794eGDM6U5vMuwyWwbSdKS0r7NnAxaNzkW4n1MUt_z6Wek4jjoXWGgr2Ki5ZufXEdnCg0CLojwJ129vTAH_TL03V4_83JF0zg2Q', name: 'David Gong', role: 'Engineer' },
                      { initials: 'AK', img: null, name: 'Alex Kumar', role: 'Engineer' },
                    ].map(p => (
                      <div key={p.name} className="flex items-center gap-2">
                        <div className="w-4 h-px bg-slate-200"></div>
                        <div className="flex items-center gap-2.5 bg-white border border-slate-200 px-3 py-2 rounded-lg min-w-[180px]">
                          {p.img ? <img src={p.img} className="w-7 h-7 rounded-full object-cover flex-shrink-0" alt={p.name} /> :
                            <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 flex-shrink-0">{p.initials}</div>}
                          <div><p className="text-xs font-medium text-slate-800">{p.name}</p><p className="text-xs text-slate-400">{p.role}</p></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sales */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-3 bg-white border-2 border-slate-200 px-4 py-3 rounded-xl shadow-sm min-w-[200px]">
                    <img src={EMPLOYEES[3].img} className="w-9 h-9 rounded-full object-cover flex-shrink-0" alt="James Park" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">James Park</p>
                      <p className="text-xs text-slate-500">VP Sales</p>
                      <span className="text-xs bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-full">Sales</span>
                    </div>
                  </div>
                  <div className="w-px h-5 bg-slate-200"></div>
                  <div className="border-l-2 border-slate-200 pl-4 space-y-2 self-start">
                    {[{ img: EMPLOYEES[2].img, name: 'Maria Rodriguez', role: 'Sales Specialist' },
                      { initials: 'TC', name: 'Tom Clark', role: 'Sales Associate' },
                    ].map(p => (
                      <div key={p.name} className="flex items-center gap-2">
                        <div className="w-4 h-px bg-slate-200"></div>
                        <div className="flex items-center gap-2.5 bg-white border border-slate-200 px-3 py-2 rounded-lg min-w-[180px]">
                          {p.img ? <img src={p.img} className="w-7 h-7 rounded-full object-cover flex-shrink-0" alt={p.name} /> :
                            <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 flex-shrink-0">{p.initials}</div>}
                          <div><p className="text-xs font-medium text-slate-800">{p.name}</p><p className="text-xs text-slate-400">{p.role}</p></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product (Sarah's branch) */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-3 bg-blue-50 border-2 border-blue-200 px-4 py-3 rounded-xl shadow-sm min-w-[200px]">
                    <img src={EMPLOYEES[4].img} className="w-9 h-9 rounded-full object-cover flex-shrink-0" alt="Lisa Moore" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Lisa Moore</p>
                      <p className="text-xs text-slate-500">VP Product <span className="text-blue-600 font-medium">· Your Manager</span></p>
                      <span className="text-xs bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-full">Product</span>
                    </div>
                  </div>
                  <div className="w-px h-5 bg-slate-200"></div>
                  <div className="border-l-2 border-blue-200 pl-4 space-y-2 self-start">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-px bg-blue-200"></div>
                      <div className="flex items-center gap-2.5 bg-blue-600 border border-blue-600 px-3 py-2 rounded-lg min-w-[180px] relative">
                        <img src={EMPLOYEES[5].img} className="w-7 h-7 rounded-full object-cover flex-shrink-0 border-2 border-white/30" alt="Sarah Jenkins" />
                        <div><p className="text-xs font-semibold text-white">Sarah Jenkins</p><p className="text-xs text-blue-200">Senior PM</p></div>
                        <span className="absolute -top-2 -right-2 text-xs font-bold bg-white text-blue-600 px-1.5 py-0.5 rounded-full shadow text-center leading-none">You</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-px bg-blue-200"></div>
                      <div className="flex items-center gap-2.5 bg-white border border-slate-200 px-3 py-2 rounded-lg min-w-[180px]">
                        <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-600 flex-shrink-0">RV</div>
                        <div><p className="text-xs font-medium text-slate-800">Raj Verma</p><p className="text-xs text-slate-400">Product Manager</p></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* HR */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-3 bg-white border-2 border-slate-200 px-4 py-3 rounded-xl shadow-sm min-w-[200px]">
                    <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-sm font-bold text-purple-600 flex-shrink-0">PM</div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Priya Mehta</p>
                      <p className="text-xs text-slate-500">VP Human Resources</p>
                      <span className="text-xs bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded-full">HR</span>
                    </div>
                  </div>
                  <div className="w-px h-5 bg-slate-200"></div>
                  <div className="border-l-2 border-slate-200 pl-4 space-y-2 self-start">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-px bg-slate-200"></div>
                      <div className="flex items-center gap-2.5 bg-white border border-slate-200 px-3 py-2 rounded-lg min-w-[180px]">
                        <img src={EMPLOYEES[1].img} className="w-7 h-7 rounded-full object-cover flex-shrink-0" alt="David Lee" />
                        <div><p className="text-xs font-medium text-slate-800">David Lee</p><p className="text-xs text-slate-400">HR Manager</p></div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
    </PageLayout>
  );
}
