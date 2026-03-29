import Header from "./Header";
import { useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const location = useLocation();

  
  const isDashboard = location.pathname === "/dashboard";

  return (
    <>
      <Header showLogout={isDashboard} />
      <div className="layout-content">{children}</div>
    </>
  );
}