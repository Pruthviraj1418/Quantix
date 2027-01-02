import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast, cssTransition } from "react-toastify";

const REACT_APP_API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8080";
const REACT_APP_DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

const Signup = () => {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });

  const { email, password, username } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleError = (err) => toast.error(err, { position: "bottom-left" });

  const handleSuccess = (msg) =>
    toast.success(msg, { position: "bottom-right" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        `${REACT_APP_API_URL}/signup`,
        { ...inputValue },
        { withCredentials: true },
      );
      const { success, message } = data;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          window.location.href = `${REACT_APP_DASHBOARD_URL}/#token=${encodeURIComponent(data.token)}`;
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      console.log(error);
      handleError("Signup failed. Please try again.");
    }
    setInputValue({
      email: "",
      password: "",
      username: "",
    });
  };

  const NoAnimation = cssTransition({
    enter: "no-anim",
    exit: "no-anim",
  });

  return (
    <div className="container p-5" style={{ maxWidth: "450px" }}>
      <h2 className="mb-4">Signup Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={email}
            placeholder="Enter your email"
            className="form-control"
            onChange={handleOnChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            type="text"
            name="username"
            value={username}
            placeholder="Enter your username"
            className="form-control"
            onChange={handleOnChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={password}
            placeholder="Enter your password"
            className="form-control"
            onChange={handleOnChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100 mb-3">
          Submit
        </button>
        <span>
          Already have an account? <Link to="/login">Login</Link>
        </span>
      </form>
      <ToastContainer
        transition={NoAnimation}
        hideProgressBar={true}
        position="top-center"
        pauseOnHover={false}
      />
    </div>
  );
};

export default Signup;
