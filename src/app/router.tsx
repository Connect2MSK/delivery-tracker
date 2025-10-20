import { createBrowserRouter, Outlet } from "react-router-dom";
import Layout from "../components/common/Layout";
// import { RoleGuard } from "../components/common/RoleGuard";
// import BUDashboardPage from "../features/bu/pages/BUDashboardPage";
import ProjectListPage from "../pages/projects/ProjectListPage";
// import ProjectFormPage from "../features/projects/pages/ProjectFormPage";
// import MilestoneListPage from "../features/milestones/pages/MilestoneListPage";
// import TaskListPage from "../features/tasks/pages/TaskListPage";
// import MyStatusPage from "../features/status/pages/MyStatusPage";
// import AlertsPage from "../features/alerts/pages/AlertsPage";
// import UsersPage from "../features/admin/pages/UsersPage";
// import ReportsPage from "../features/reports/pages/ReportsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Outlet />
      </Layout>
    ),
    children: [
      //   {
      //     index: true,
      //     element: (
      //       <RoleGuard roles={["BUHead", "DeliveryHead"]}>
      //         <BUDashboardPage />
      //       </RoleGuard>
      //     ),
      //   },
      {
        path: "projects",
        element: (
          //   <RoleGuard roles={["PM", "BUHead", "DeliveryHead"]}>
          <ProjectListPage />
          //   </RoleGuard>
        ),
      },
      {
        path: "",
        element: <ProjectListPage />,
      },
      //   {
      //     path: "projects/new",
      //     element: (
      //       <RoleGuard roles={["PM"]}>
      //         <ProjectFormPage />
      //       </RoleGuard>
      //     ),
      //   },
      //   {
      //     path: "milestones",
      //     element: (
      //       <RoleGuard roles={["PM"]}>
      //         <MilestoneListPage />
      //       </RoleGuard>
      //     ),
      //   },
      //   {
      //     path: "tasks",
      //     element: (
      //       <RoleGuard roles={["PM", "TeamMember"]}>
      //         <TaskListPage />
      //       </RoleGuard>
      //     ),
      //   },
      //   {
      //     path: "status/me",
      //     element: (
      //       <RoleGuard roles={["TeamMember"]}>
      //         <MyStatusPage />
      //       </RoleGuard>
      //     ),
      //   },
      //   {
      //     path: "alerts",
      //     element: (
      //       <RoleGuard roles={["PM", "BUHead", "DeliveryHead"]}>
      //         <AlertsPage />
      //       </RoleGuard>
      //     ),
      //   },
      //   {
      //     path: "users",
      //     element: (
      //       <RoleGuard roles={["Admin"]}>
      //         <UsersPage />
      //       </RoleGuard>
      //     ),
      //   },
      //   {
      //     path: "reports",
      //     element: (
      //       <RoleGuard roles={["PM", "BUHead", "DeliveryHead"]}>
      //         <ReportsPage />
      //       </RoleGuard>
      //     ),
      //   },
    ],
  },
  { path: "/login", element: <div>Login</div> },
]);
