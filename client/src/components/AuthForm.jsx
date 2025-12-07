import { useState } from "react";
import { redirect, useNavigate, useSearchParams } from "react-router-dom";
import Msg from "../utils/Msg";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function AuthForm() {
  const [searchParams] = useSearchParams();
  const isLogin = searchParams.get("mode") === "signin";
  const [username, setusername] = useState("");
  const [userpassword, setpassword] = useState("");
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const Signin = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_URL}/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, userpassword }),
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        console.log("Signin response data:", data);
        setUser(data.result);
        navigate("/");
        setusername("");
        setpassword("");
        Msg("SignIn Success!", "success");
        alert("SignIn Success!");
      } else if (response.status === 401) {
        alert("Unauthorized! Please check your credentials.");
        setUser(null);
      } else {
        alert("SignIn Fail!");
        Msg("SignUp Failed! Please try again.", "error");
      }
    } catch (err) {
      console.error("Signin error:", err);
      Msg("An error occurred during signin. Please try again.", "error");
    }
  };
  const Signup = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, userpassword }),
      });

      if (response.ok) {
        navigate("/auth?mode=signin");
        setusername("");
        setpassword("");
        Msg("SignUp Success! Please SignIn", "success");
        alert("SignUp Success! Please SignIn");
      } else {
        alert("SignUp Fail!");
        Msg("SignUp Failed! Please try again.", "error");
      }
    } catch (err) {
      console.error("Signup error:", err);
      Msg("An error occurred during signup. Please try again.", "error");
    }
  };

  function formHandler(e) {
    e.preventDefault();
    if (isLogin) {
      Signin();
    } else {
      Signup();
    }
  }

  return (
    <div className="form-container">
      <h2>{isLogin ? "Sign In" : "Sign Up"} to Your Account</h2>
      <form onSubmit={formHandler}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            required
            value={username}
            onChange={(e) => setusername(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            required
            value={userpassword}
            onChange={(e) => setpassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn submit-btn">
          {isLogin ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

export default AuthForm;
