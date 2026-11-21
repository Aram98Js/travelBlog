import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const INACTIVITY_LIMIT = 30 * 60 * 1000;

export const useAutoLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    const logout = () => {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("lastActivity");

      window.dispatchEvent(new Event("userLogin"));

      navigate("/login", { replace: true });
    };

    const checkActivity = () => {
      const lastActivity = Number(
        localStorage.getItem("lastActivity")
      );

      if (
        lastActivity &&
        Date.now() - lastActivity >= INACTIVITY_LIMIT
      ) {
        logout();
        return;
      }

      clearTimeout(timeoutId);

      const remaining = lastActivity
        ? INACTIVITY_LIMIT - (Date.now() - lastActivity)
        : INACTIVITY_LIMIT;

      timeoutId = setTimeout(logout, remaining);
    };

    const updateActivity = () => {
      if (!localStorage.getItem("accessToken")) return;

      localStorage.setItem(
        "lastActivity",
        Date.now().toString()
      );

      checkActivity();
    };

    const events = [
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
    ];

    const lastActivity = Number(
      localStorage.getItem("lastActivity")
    );

    if (!lastActivity) {
      localStorage.setItem(
        "lastActivity",
        Date.now().toString()
      );
    }

    checkActivity();

    events.forEach((event) => {
      window.addEventListener(event, updateActivity);
    });

    window.addEventListener("focus", checkActivity);
    document.addEventListener(
      "visibilitychange",
      checkActivity
    );

    return () => {
      clearTimeout(timeoutId);

      events.forEach((event) => {
        window.removeEventListener(event, updateActivity);
      });

      window.removeEventListener("focus", checkActivity);
      document.removeEventListener(
        "visibilitychange",
        checkActivity
      );
    };
  }, [navigate]);
};