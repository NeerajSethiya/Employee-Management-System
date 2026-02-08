import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-bg-app">
      <div className="border border-border-accent bg-bg-surface p-20 rounded-xl shadow-lg">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
            type="email"
            placeholder="Enter your email"
            className="w-80 border border-border-default bg-transparent text-xl text-text-primary placeholder:text-text-muted outline-none rounded-full py-3 px-5 focus:border-accent focus:ring-2 focus:ring-accent/40"
          />

          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            required
            type="password"
            placeholder="Enter password"
            className="w-80 mt-4 border border-border-default bg-transparent text-xl text-text-primary placeholder:text-text-muted outline-none rounded-full py-3 px-5 focus:border-accent focus:ring-2 focus:ring-accent/40"
          />

          <button
            type="submit"
            className="w-80 mt-6 rounded-full bg-accent py-3 text-lg font-semibold text-bg-app transition hover:bg-accent-soft"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
