
import { ManagementLayout } from "./modules/management/components/layout/ManagementLayout";
import { ManagementDashboard } from "./modules/management/pages/Dashboard/ManagementDashboard";
import { WorkOrdersPage } from "./modules/management/pages/WorkOrders/WorkOrdersPage";
import { EmployeeCoordinationPage } from "./modules/management/pages/Employees/EmployeeCoordinationPage";
import { AttendancePage } from "./modules/management/pages/Attendance/AttendancePage";
import { ManagementDataProvider } from "./modules/management/state/ManagementDataContext";
import { PayrollPage } from "./modules/management/pages/Payroll/PayrollPage";
import CustomersPage from "./modules/management/pages/Customers/CustomersPage";

function App() {
  return (
    <ManagementDataProvider>
      <ManagementLayout pageContent={{ "Work Orders": <WorkOrdersPage />, "Employee Coordination": <EmployeeCoordinationPage />, Attendance: <AttendancePage />, Payroll: <PayrollPage />, Customers: <CustomersPage /> }}>
        <ManagementDashboard />
      </ManagementLayout>
    </ManagementDataProvider>
  );
}

export default App
