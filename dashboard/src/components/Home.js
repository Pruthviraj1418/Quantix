import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [cookies, removeCookie] = useCookies(["token"]);
  const [username, setUsername] = useState("");
  const [authorized, setAuthorized] = useState(false);

  const redirectToLogin = () => {
    removeCookie("token", { path: "/" });
    window.location.href = "http://localhost:3000/login";
  };

  useEffect(() => {
    let active = true;

    const verifyCookie = async () => {
      if (!cookies.token) {
        redirectToLogin();
        return;
      }

      try {
        const { data } = await axios.post(
          "http://localhost:8080/",
          {},
          { withCredentials: true }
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
  }, [cookies.token]);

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