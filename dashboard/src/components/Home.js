import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const REACT_APP_API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8080";
const REACT_APP_FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

const Home = () => {
  const [cookies, removeCookie] = useCookies(["token"]);
  const [username, setUsername] = useState("");
  const [authorized, setAuthorized] = useState(false);

  const redirectToLogin = () => {
    removeCookie("token", { path: "/" });
    localStorage.removeItem("token");
    window.location.href = `${REACT_APP_FRONTEND_URL}/login`;
  };

  useEffect(() => {
    let active = true;

    const verifyCookie = async () => {
      const hashParams = new URLSearchParams(
        window.location.hash.replace(/^#/, ""),
      );
      const hashToken = hashParams.get("token");
      if (hashToken) {
        localStorage.setItem("token", hashToken);
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search,
        );
      }

      const token = localStorage.getItem("token");

      try {
        const { data } = await axios.post(
          `${REACT_APP_API_URL}/`,
          {},
          {
            withCredentials: true,
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          },
        );

        if (!active) return;

        if (data?.status) {
          setUsername(data.user || "");
          setAuthorized(true);
        } else {
          redirectToLogin();
        }
      } catch (err) {
        console.error("Auth verification failed:", err);
        if (active) redirectToLogin();
      }
    };

    verifyCookie();

    return () => {
      active = false;
    };
  }, []);

  if (!authorized) {
    return null;
  }

  return (
    <>
      <TopBar username={username} onLogout={redirectToLogin} />
      <Dashboard username={username} />
    </>
  );
};

export default Home;
