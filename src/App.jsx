import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { EmployeeDirectory } from './pages/EmployeeDirectory';
import { EmployeeProfileDetail } from './pages/EmployeeProfileDetail';
import { Leaves } from './pages/Leaves';
import { Compensation } from './pages/Compensation';
import { Attendance } from './pages/Attendance';
import { HolidayCalendar } from './pages/HolidayCalendar';
import { HRDocuments } from './pages/HRDocuments';
import { Login } from './pages/Login';
import { ForgotPassword } from './pages/ForgotPassword';
import { CompanyOnboard } from './pages/CompanyOnboard';
import { AddEmployees } from './pages/AddEmployees';
import { AdminEmployeeList } from './pages/AdminEmployeeList';
import { AdminEmployeeManage } from './pages/AdminEmployeeManage';
import { AdminBulkCompensation } from './pages/AdminBulkCompensation';
import { LeaveApprovals } from './pages/LeaveApprovals';
import { AdminLeavePolicy } from './pages/AdminLeavePolicy';
import { AdminHolidays } from './pages/AdminHolidays';
import { AdminHRDocuments } from './pages/AdminHRDocuments';
import { AdminRegularization } from './pages/AdminRegularization';
import { SetPassword } from './pages/SetPassword';
import { Separation } from './pages/Separation';
import { SeparationApprovals } from './pages/SeparationApprovals';
import { AdminSeparationApprovals } from './pages/AdminSeparationApprovals';
import { AdminAttendanceReport } from './pages/AdminAttendanceReport';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public — landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* Invite link — standalone, no sidebar */}
        <Route path="/set-password" element={<SetPassword />} />

        {/* App pages — with sidebar/header */}
        <Route element={<Layout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/onboard" element={<CompanyOnboard />} />
          <Route path="/people" element={<EmployeeDirectory />} />
          <Route path="/people/add" element={<AddEmployees />} />
          <Route path="/admin/employees" element={<AdminEmployeeList />} />
          <Route path="/admin/employees/:id" element={<AdminEmployeeManage />} />
          <Route path="/admin/compensation" element={<AdminBulkCompensation />} />
          <Route path="/admin/leaves" element={<LeaveApprovals />} />
          <Route path="/admin/leave-policy" element={<AdminLeavePolicy />} />
          <Route path="/admin/holidays" element={<AdminHolidays />} />
          <Route path="/admin/hr-documents" element={<AdminHRDocuments />} />
          <Route path="/admin/regularization" element={<AdminRegularization />} />
          <Route path="/separation" element={<Separation />} />
          <Route path="/separation/approvals" element={<SeparationApprovals />} />
          <Route path="/admin/separation" element={<AdminSeparationApprovals />} />
          <Route path="/admin/attendance-report" element={<AdminAttendanceReport />} />
          <Route path="/people/:id" element={<EmployeeProfileDetail />} />
          <Route path="/leaves" element={<Leaves />} />
          <Route path="/compensation" element={<Compensation />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/holidays" element={<HolidayCalendar />} />
          <Route path="/hr-documents" element={<HRDocuments />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
