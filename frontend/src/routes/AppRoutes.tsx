import {
  Navigate,
  Route,
  Routes,
  useOutletContext,
} from "react-router";

import { PlaceholderPage } from "../components/PlaceholderPage";
import {
  AppLayout,
  iconForPage,
  type AppLayoutContext,
} from "../layouts/AppLayout";
import { EmployeeLayout } from "../layouts/EmployeeLayout";
import { DashboardPage } from "../pages/DashboardPage";
import {
  EmployeeDashboard,
  MyTasks,
  MyAttendance,
  ApplyLeave,
  MySalary,
  MyProfile,
  Notifications,
  WorkHistory,
} from "../pages/employee/EmployeePages";

function DashboardRoute() {
  const { filteredOrders, totalOrders, search, onNavigate } =
    useOutletContext<AppLayoutContext>();

  return (
    <DashboardPage
      filteredOrders={filteredOrders}
      totalOrders={totalOrders}
      search={search}
      onNavigate={onNavigate}
    />
  );
}

function PlaceholderRoute({ page }: { page: string }) {
  const { onNavigate } = useOutletContext<AppLayoutContext>();

  return (
    <PlaceholderPage
      activePage={page}
      icon={iconForPage(page)}
      onBack={() => onNavigate("Dashboard")}
    />
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Management application */}
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardRoute />} />
        <Route path="employees" element={<PlaceholderRoute page="Employees" />} />
        <Route path="departments" element={<PlaceholderRoute page="Departments" />} />
        <Route path="customers" element={<PlaceholderRoute page="Customers" />} />
        <Route path="work-orders" element={<PlaceholderRoute page="Work orders" />} />
        <Route path="tasks" element={<PlaceholderRoute page="Tasks" />} />
        <Route path="attendance" element={<PlaceholderRoute page="Attendance" />} />
        <Route path="payroll" element={<PlaceholderRoute page="Payroll" />} />
        <Route path="reports" element={<PlaceholderRoute page="Reports" />} />
        <Route path="settings" element={<PlaceholderRoute page="Settings" />} />
        <Route path="help" element={<PlaceholderRoute page="Help & support" />} />
        <Route path="profile" element={<PlaceholderRoute page="Profile" />} />
      </Route>

      {/* Employee application */}
      <Route path="employee" element={<EmployeeLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<EmployeeDashboard />} />
        <Route path="tasks" element={<MyTasks />} />
        <Route path="attendance" element={<MyAttendance />} />
        <Route path="leave" element={<ApplyLeave />} />
        <Route path="salary" element={<MySalary />} />
        <Route path="profile" element={<MyProfile />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="history" element={<WorkHistory />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );

}