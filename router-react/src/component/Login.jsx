import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css"

function Login() {
  const navigation = useNavigate();

  function login() {
    navigation("/");
  }

  return (
    <div className="page">
      <h1>Welcome to Login</h1>
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;
