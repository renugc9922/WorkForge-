import {
  Navigate,
  Route,
  Routes,
  useOutletContext,
} from "react-router";
import { PlaceholderPage } from "../components/PlaceholderPage";
import { AppLayout, iconForPage, type AppLayoutContext } from "../layouts/AppLayout";
import { DashboardPage } from "../pages/DashboardPage";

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
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
