import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faPen,
  faPhone,
  faLocationDot,
} from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { SARAH_IMG } from '../data/employees';

const OFFICE_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDt-2UeOxBJBM3j14_rm9vFyrwiF_L5v0I6UPCE1ssG-MN8V-gwAMI1NRaKBB1cXlBLdDhxTqzdZFQMpqe73hyCFIhZqE8QriOFXBS2oerukrqnUvOOt5P8YiM0ySi1bbJqWBmSLjaJ7Nl1mmkbUw9yRB_wbr7Iqpib0OHFvrILrtsunBE4S3msyQBjgq9u-vbPF7vXDMerRreuBBsFLCCPd-wgeRqEQvWOGiJlKzpbMj7GAhVGRzUEYohrQ-RLH5TUxTVFp-q5ADwi';

export function EmployeeProfileDetail() {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Override header for this page - add back button */}
      <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 flex-shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/people" className="text-slate-400 hover:text-slate-600 transition-colors">
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>
          <div className="flex-1 max-w-md">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-slate-400 text-sm">🔍</span>
              </div>
              <input className="block w-full pl-10 pr-3 py-2 border-none rounded-full bg-slate-100 text-sm placeholder-slate-500 focus:ring-0 focus:bg-slate-200 transition-colors outline-none" placeholder="Search" type="text" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 ml-4">
          <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-100">
            <span className="text-xl">🔔</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <Link to="/people/sarah-jenkins" className="flex items-center gap-2 hover:bg-slate-50 p-1.5 rounded-lg transition-colors">
            <img src={SARAH_IMG} className="w-8 h-8 rounded-full object-cover" alt="Sarah Jenkins" />
            <span className="font-medium text-sm text-slate-700 hidden sm:block">Sarah Jenkins</span>
          </Link>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative w-full h-40 overflow-hidden">
        <img alt="Office Background" className="w-full h-full object-cover" src={OFFICE_BG} />
      </div>

      <div className="px-6 md:px-8 pb-8 -mt-12 relative z-10">
        {/* Profile Header Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 px-6 pt-4 pb-0 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between">
            <div className="flex items-end gap-5 mb-5 md:mb-0">
              <div className="w-24 h-24 rounded-xl border-4 border-white bg-white overflow-hidden shadow-sm flex-shrink-0">
                <img alt="Sarah Jenkins" className="w-full h-full object-cover" src={SARAH_IMG} />
              </div>
              <div className="pb-2">
                <h1 className="text-2xl font-bold text-slate-900">Sarah Jenkins</h1>
                <p className="text-slate-600 mb-2">Senior Product Manager</p>
                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                  <svg className="mr-1.5 h-1.5 w-1.5 fill-current text-green-500" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
                  Active
                </span>
              </div>
            </div>
            <div className="flex gap-2 pb-4">
              <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-slate-400" />Message
              </button>
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                <FontAwesomeIcon icon={faPen} className="mr-2 text-xs" />Edit Profile
              </button>
            </div>
          </div>
          {/* Profile Tabs */}
          <nav className="-mb-px flex gap-6 overflow-x-auto">
            {['Overview', 'Job Info', 'Documents', 'Leave History', 'Appraisal History'].map((tab, i) => (
              <a key={tab} href="#" className={`border-b-2 whitespace-nowrap py-4 text-sm font-medium ${i === 0 ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                {tab}
              </a>
            ))}
          </nav>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left / Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-base font-semibold text-slate-800 mb-3">About</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Experienced product leader with over 8 years in SaaS, specializing in user-centric design and agile methodologies. Passionate about building scalable solutions that delight users.
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-base font-semibold text-slate-800 mb-5">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={faEnvelope} className="text-blue-500 text-xs" />
                  </div>
                  <span>sarah.jenkins@company.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={faPhone} className="text-blue-500 text-xs" />
                  </div>
                  <span>+1 555-0192</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={faLocationDot} className="text-blue-500 text-xs" />
                  </div>
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={faLinkedin} className="text-blue-500 text-xs" />
                  </div>
                  <a href="#" className="text-blue-600 hover:underline">LinkedIn Profile</a>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-base font-semibold text-slate-800 mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {['Product Strategy', 'Agile', 'UX Design', 'Data Analysis', 'Team Leadership', 'Roadmapping'].map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium">{skill}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Key Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-base font-semibold text-slate-800 mb-4">Key Stats</h2>
              <dl className="space-y-3">
                {[
                  { label: 'Time in Role', value: '2y 3m' },
                  { label: 'Department', value: 'Product' },
                  { label: 'Manager', value: 'David Lee' },
                  { label: 'Employee ID', value: '#EMP-0042' },
                  { label: 'Start Date', value: 'Jan 15, 2022' },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="flex justify-between items-center text-sm">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="font-medium text-slate-800">{value}</dd>
                    </div>
                    <div className="w-full border-t border-slate-100 mt-3"></div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Leave Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-base font-semibold text-slate-800 mb-4">Leave Summary</h2>
              <div className="space-y-3">
                {[
                  { label: 'Annual Leave', pct: '60%', color: 'bg-green-500', val: '12/20' },
                  { label: 'Sick Leave', pct: '30%', color: 'bg-amber-500', val: '3/10' },
                  { label: 'Casual Leave', pct: '20%', color: 'bg-purple-500', val: '1/5' },
                ].map(l => (
                  <div key={l.label} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">{l.label}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-100 rounded-full h-1.5">
                        <div className={`${l.color} h-1.5 rounded-full`} style={{ width: l.pct }}></div>
                      </div>
                      <span className="text-slate-700 font-medium">{l.val}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
