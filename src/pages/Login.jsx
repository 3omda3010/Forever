import React, { useState } from "react";

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex rounded-full border border-gray-200 shadow-sm">
            <button
              type="button"
              onClick={() => setIsSignup(false)}
              className={`px-6 py-3 text-sm font-semibold transition ${
                !isSignup
                  ? "bg-black text-white"
                  : "text-gray-700 hover:bg-gray-100"
              } rounded-l-full`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setIsSignup(true)}
              className={`px-6 py-3 text-sm font-semibold transition ${
                isSignup
                  ? "bg-black text-white"
                  : "text-gray-700 hover:bg-gray-100"
              } rounded-r-full`}
            >
              Sign Up
            </button>
          </div>

          <h1 className="mt-8 text-3xl font-semibold text-gray-900">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>
          <div className="mx-auto mt-4 h-px w-24 bg-gray-300" />
        </div>

        <div className="space-y-4">
          {isSignup && (
            <input
              type="text"
              placeholder="Name"
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-black"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-black"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-black"
          />
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          {!isSignup ? (
            <button className="text-left text-sm text-gray-600 hover:text-black">
              Forgot your password?
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => setIsSignup(!isSignup)}
            className="text-right text-sm text-gray-600 hover:text-black"
          >
            {isSignup ? "Login Here" : "Create account"}
          </button>
        </div>

        <button className="mt-8 w-full rounded-md bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-gray-800">
          {isSignup ? "Sign Up" : "Sign In"}
        </button>
      </div>
    </div>
  );
};

export default Login;
