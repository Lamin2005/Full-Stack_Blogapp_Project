import React from "react";
import AuthForm from "../components/AuthForm";

function AuthPage() {
  return (
    <div
      style={{
        width: "100%",
        height: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AuthForm />
    </div>
  );
}

export default AuthPage;
