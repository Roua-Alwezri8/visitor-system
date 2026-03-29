import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./components/Login";
import ChangePassword from "./components/ChangePassword";
import Dashboard from "./components/Dashboard";
import DashboardReception from "./components/DashboardReception";
import DashboardAdmin from "./components/DashboardAdmin";
import DashboardSuperAdmin from "./components/DashboardSuperAdmin";
import AddVisitor from "./components/AddVisitor";
import VisitorsListReception from "./components/VisitorsListReception";
import VisitorsListAdmin from "./components/VisitorsListAdmin";
import AddAfterHours from "./components/AddAfterHours";
import AfterHoursAdmin from "./components/AfterHoursAdmin";
import AfterHoursReception from "./components/AfterHoursReception";
import UsersList from "./components/UsersList";
import Layout from "./components/Layout";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"
function App() {
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [token, setToken] = useState(localStorage.getItem("token"));

  const mustChangePassword =
    localStorage.getItem("mustChangePassword") === "true";

  return (
    <BrowserRouter>
    <ToastContainer position="top-center" autoClose={2000} />
      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={
            token ? (
              mustChangePassword ? (
                <Navigate to="/change-password" />
              ) : (
                <Navigate to="/dashboard" />
              )
            ) : (
              <Login setRole={setRole} setToken={setToken} />
            )
          }
        />

        {/* CHANGE PASSWORD */}
        {token && (
          <Route
  path="/change-password"
  element={<ChangePassword setToken={setToken} />}
/>
        )}

        {/* DASHBOARD */}
        {token && (
          <Route
            path="/dashboard"
            element={
              mustChangePassword ? (
                <Navigate to="/change-password" />
              ) : (
                <Layout>
                  {role === "superadmin" ? (
                    <DashboardSuperAdmin />
                  ) : role === "admin" ? (
                    <DashboardAdmin />
                  ) : role === "reception" ? (
                    <DashboardReception />
                  ) : (
                    <Dashboard />
                  )}
                </Layout>
              )
            }
          />
        )}

        {/* باقي المسارات */}
       {token && role === "user" && (
  <>
    <Route
      path="/add-visitor"
      element={
        <Layout>
          <AddVisitor />
        </Layout>
      }
    />

    <Route
      path="/after-hours/new"
      element={
        <Layout>
          <AddAfterHours />
        </Layout>
      }
    />
  </>
)}

        {token && role === "reception" && (
          <>
            <Route path="/visitors" element={<VisitorsListReception />} />
            <Route
              path="/after-hours/reception"
              element={<AfterHoursReception />}
            />
          </>
        )}

        {token && role === "superadmin" && (
          <Route path="/users" element={<UsersList />} />
        )}

        {token && role === "admin" && (
          <>
           <Route path="/visitors" element={<VisitorsListAdmin />} />
            <Route path="/after-hours/admin" element={<AfterHoursAdmin />} />
          </>
        )}

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;