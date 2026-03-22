import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faChevronDown,
} from '@fortawesome/free-solid-svg-icons';
import { faBell, faCircleQuestion } from '@fortawesome/free-regular-svg-icons';
import { SARAH_IMG } from '../../data/employees';

export function Header({ placeholder = 'Search people, documents...' }) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 flex-shrink-0">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-slate-400" />
          </div>
          <input
            className="block w-full pl-10 pr-3 py-2 border-none rounded-full bg-slate-100 text-sm placeholder-slate-500 focus:ring-0 focus:bg-slate-200 transition-colors outline-none"
            placeholder={placeholder}
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4 ml-4">
        <button className="relative p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100">
          <FontAwesomeIcon icon={faBell} className="text-xl" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 hidden sm:block">
          <FontAwesomeIcon icon={faCircleQuestion} className="text-xl" />
        </button>
        <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block"></div>
        <Link
          to="/people/sarah-jenkins"
          className="flex items-center gap-2 hover:bg-slate-50 p-1.5 rounded-lg transition-colors"
        >
          <img
            src={SARAH_IMG}
            className="w-8 h-8 rounded-full object-cover"
            alt="Sarah Jenkins"
          />
          <span className="font-medium text-sm text-slate-700 hidden sm:block">Sarah Jenkins</span>
          <FontAwesomeIcon icon={faChevronDown} className="text-xs text-slate-400 hidden sm:block" />
        </Link>
      </div>
    </header>
  );
}
