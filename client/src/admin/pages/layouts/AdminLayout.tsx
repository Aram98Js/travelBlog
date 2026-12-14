
import { Outlet, useNavigate } from "react-router-dom";
import { Fragment, useEffect, useState } from "react";

import AdminSidebar from "../../components/AdminSidebar";
import AdminHeader from "../../components/AdminHedaer";
import AdminHamburgerButton from "../../Ui/AdminHamburgerButton";

import adminFetch from "../../adminFetch";
import "./AdminLayout.scss";

export type Theme = "light" | "dark" | "system";

const isTheme = (value: unknown): value is Theme =>
  value === "light" ||
  value === "dark" ||
  value === "system";

const AdminLayout = () => {
  const navigate = useNavigate();

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("adminTheme");
    return isTheme(saved) ? saved : "light";
  });

  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  const [openSideBar, setOpenSideBar] = useState<boolean>(false);

  // Ստանում ենք պահպանված թեման backend-ից
  useEffect(() => {
    let cancelled = false;

    const getSettings = async () => {
      try {
        const response = await adminFetch(
          `${import.meta.env.VITE_API_URL}/admin/settings`,
          navigate
        );

        if (!response || !response.ok) return;

        const data = await response.json();
        const savedTheme = data.settings?.appearance?.theme;

        if (!cancelled && isTheme(savedTheme)) {
          setTheme(savedTheme);
        }
      } catch (error) {
        console.error("GET SETTINGS ERROR:", error);
      }
    };

    getSettings();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  // Հետևում ենք համակարգի թեմային
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleSystemTheme = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches);
    };

    mediaQuery.addEventListener("change", handleSystemTheme);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemTheme);
    };
  }, []);

  // Պահպանում ենք ընթացիկ ընտրությունը
  useEffect(() => {
    localStorage.setItem("adminTheme", theme);
  }, [theme]);

  const activeTheme =
    theme === "system"
      ? systemDark
        ? "dark"
        : "light"
      : theme;

  const handleToggle = () => {
    setOpenSideBar(prev => !prev);
  };

  return (
    <Fragment>
      <div
        className="admin-layout"
        data-admin-theme={activeTheme}
      >
        <AdminHamburgerButton
          handleToggle={handleToggle}
          openSideBar={openSideBar}
        />

        <AdminSidebar
          openClassName={openSideBar ? "active" : ""}
        />

        <div className="admin-main">
          <AdminHeader />

          <main className="admin-content">
            <Outlet context={{ theme, setTheme }} />
          </main>
        </div>
      </div>
    </Fragment>
  );
};

export default AdminLayout;
