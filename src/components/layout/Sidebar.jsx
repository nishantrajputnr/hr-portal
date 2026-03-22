import { NavLink, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLayerGroup,
  faBorderAll,
  faUsers,
  faUserPlus,
  faDollarSign,
  faFingerprint,
  faUmbrellaBeach,
  faFileShield,
  faGear,
  faChevronRight,
  faBuilding,
  faScaleBalanced,
  faCalendarCheck,
  faSliders,
  faCalendarDays as faCalendarDaysSolid,
  faClockRotateLeft,
  faRightToBracket,
  faKey,
  faDoorOpen,
  faUserMinus,
} from '@fortawesome/free-solid-svg-icons';
import { faCalendarDays } from '@fortawesome/free-regular-svg-icons';
import { SARAH_IMG } from '../../data/employees';

const SARAH_URL = SARAH_IMG;

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
    isActive
      ? 'bg-white/10 text-white'
      : 'text-slate-300 hover:bg-[#334155] hover:text-white'
  }`;

export function Sidebar() {
  return (
    <aside className="w-64 bg-[#1e293b] text-slate-300 flex flex-col flex-shrink-0 z-20">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 gap-3 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
          <FontAwesomeIcon icon={faLayerGroup} className="text-sm text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-white font-bold text-sm leading-tight">WorkSphere HR</p>
          <p className="text-slate-400 text-xs truncate mt-0.5">Acme Technologies</p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="mx-3 mb-2 flex-shrink-0">
        <Link
          to="/people/sarah-jenkins"
          className="flex items-center gap-3 px-3 py-2.5 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
        >
          <img
            src={SARAH_URL}
            className="w-9 h-9 rounded-full object-cover border-2 border-white/20 flex-shrink-0"
            alt="Sarah Jenkins"
          />
          <div className="min-w-0 flex-1">
            <p className="text-white text-sm font-semibold truncate">Sarah Jenkins</p>
            <p className="text-slate-400 text-xs">Senior PM · Product</p>
          </div>
          <FontAwesomeIcon icon={faChevronRight} className="text-xs text-slate-500 flex-shrink-0" />
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto no-scrollbar py-1 px-3 space-y-0.5">
        <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Main</p>

        <NavLink to="/dashboard" end className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faBorderAll} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Dashboard
            </>
          )}
        </NavLink>

        <NavLink to="/people" end className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faUsers} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              People
            </>
          )}
        </NavLink>

        <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">My Work</p>

        <NavLink to="/leaves" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faCalendarDays} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Leaves
            </>
          )}
        </NavLink>

        <NavLink to="/separation" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faDoorOpen} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Separation
            </>
          )}
        </NavLink>

        <NavLink to="/compensation" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faDollarSign} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Compensation
            </>
          )}
        </NavLink>

        <NavLink to="/attendance" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faFingerprint} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Attendance
            </>
          )}
        </NavLink>

        <NavLink to="/holidays" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faUmbrellaBeach} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Holiday Calendar
            </>
          )}
        </NavLink>

        <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</p>

        <NavLink to="/hr-documents" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faFileShield} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              HR Documents
            </>
          )}
        </NavLink>

        <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Admin</p>

        <NavLink to="/onboard" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faBuilding} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Onboard Company
            </>
          )}
        </NavLink>

        <NavLink to="/people/add" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faUserPlus} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Add Employees
            </>
          )}
        </NavLink>

        <NavLink to="/admin/employees" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faUsers} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Manage Employees
            </>
          )}
        </NavLink>

        <NavLink to="/admin/compensation" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faScaleBalanced} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Bulk Compensation
            </>
          )}
        </NavLink>

        <NavLink to="/admin/leaves" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faCalendarCheck} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Leave Approvals
            </>
          )}
        </NavLink>

        <NavLink to="/admin/leave-policy" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faSliders} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Leave Policy
            </>
          )}
        </NavLink>

        <NavLink to="/admin/holidays" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faCalendarDaysSolid} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Manage Holidays
            </>
          )}
        </NavLink>

        <NavLink to="/admin/hr-documents" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faFileShield} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              HR Documents
            </>
          )}
        </NavLink>

        <NavLink to="/admin/regularization" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faClockRotateLeft} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Regularization
            </>
          )}
        </NavLink>

        <NavLink to="/separation/approvals" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faDoorOpen} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Separation L1
            </>
          )}
        </NavLink>

        <NavLink to="/admin/separation" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faUserMinus} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Separation L2
            </>
          )}
        </NavLink>

        <NavLink to="/admin/attendance-report" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faFingerprint} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Attendance Report
            </>
          )}
        </NavLink>

        <p className="px-3 pt-3 pb-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Account</p>

        <NavLink to="/login" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faRightToBracket} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Login
            </>
          )}
        </NavLink>

        <NavLink to="/forgot-password" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <FontAwesomeIcon icon={faKey} className={`w-5 text-center ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              Forgot Password
            </>
          )}
        </NavLink>

        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-[#334155] hover:text-white font-medium transition-colors"
        >
          <FontAwesomeIcon icon={faGear} className="w-5 text-center text-slate-400" />
          Settings
        </a>
      </nav>
    </aside>
  );
}
