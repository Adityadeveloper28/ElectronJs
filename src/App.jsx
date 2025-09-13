// src/App.jsx
import React, { useState } from "react";
import {
  FiLoader,
  FiEye,
  FiEyeOff,
  FiLock,
  FiUser,
  FiKey,
} from "react-icons/fi";

function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="w-full max-w-md p-6">
        <form className="bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-8">
          {/* Title */}
          <h1 className="text-xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300 mb-6">
            🔒 Secure Login
          </h1>

          {/* Lock Icon */}
          <div className="flex justify-center mb-6">
            <FiLock className="text-orange-400" size={64} />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label
              htmlFor="username"
              className="block mb-2 text-sm font-medium text-gray-300"
            >
              Email Address
            </label>
            <div className="relative">
              <FiUser className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="email"
                id="username"
                className="pl-10 block w-full rounded-lg border border-gray-600 bg-gray-800 p-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-orange-400 focus:ring-orange-400"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-5">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-300"
              >
                Password
              </label>
              <a
                href="#"
                className="text-sm text-orange-400 hover:underline"
              >
                Forgot?
              </a>
            </div>

            <div className="relative">
              <FiKey className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter password"
                autoComplete="current-password"
                className="pl-10 pr-10 block w-full rounded-lg border border-gray-600 bg-gray-800 p-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-orange-400 focus:ring-orange-400"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-orange-400"
                tabIndex={-1}
              >
                {showPassword ? (
                  <FiEyeOff size={20} />
                ) : (
                  <FiEye size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center text-white bg-gradient-to-r from-orange-500 to-yellow-400 font-medium rounded-lg text-sm px-5 py-2.5 transition transform hover:-translate-y-1 hover:scale-105 shadow-lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                Signing in
                <FiLoader className="animate-spin ml-2" />
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
