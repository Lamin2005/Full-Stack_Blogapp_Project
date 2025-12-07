import React from "react";
import { useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";

function Navbar() {
  const { user, setUser } = useContext(UserContext);

  const getProfile = async () => {
    const response = await fetch(`${import.meta.env.VITE_URL}/profile`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      console.error("Failed to fetch profile");
      setUser(null);
      return;
    }

    if (response.ok) {
      const data = await response.json();
      console.log("Profile Data:", data);
      setUser(data.result);
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    if (user) {
      getProfile();
    }
  }, []);

  const logout = async () => {
    await fetch(`${import.meta.env.VITE_URL}/logout`, {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    alert("Logged out successfully!");
  };

  return (
    <nav className="navbar">
      <a href="/" className="logo">
        Blog App
      </a>

      <div className="auth-buttons">
        {user === "" ? (
          <span style={{ color: "gray" }}>Loading...</span>
        ) : user !== null ? (
          <>
            <Link to={"/post-create"}>
              <button className="btn btn-primary">Create Post</button>
            </Link>

            <button className="btn btn-secondary" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to={"/auth?mode=signin"}>
              <button className="btn btn-primary">Sign In</button>
            </Link>
            <Link to={"/auth?mode=signup"}>
              <button className="btn btn-secondary">Sign Up</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
