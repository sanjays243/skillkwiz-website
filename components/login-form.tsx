"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
  initialMode?: "login" | "signup";
}

export default function LoginForm({
  onLogin,
  initialMode = "login",
}: LoginFormProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setErrorMessage(null);
    setInfoMessage(null);
  }, [initialMode]);

  const switchMode = (nextMode: "login" | "signup") => {
    setMode(nextMode);
    setErrorMessage(null);
    setInfoMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    if (mode === "signup" && !fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    if (mode === "signup" && password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    onLogin(userType);
  };

  return (
    <div className="text-white">
      <div className="flex rounded-lg bg-[#1e2d56] p-1 mb-6">
        <button
          type="button"
          onClick={() => switchMode("login")}
          className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all cursor-pointer ${
            mode === "login"
              ? "bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white"
              : "text-gray-300 hover:text-white"
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => switchMode("signup")}
          className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all cursor-pointer ${
            mode === "signup"
              ? "bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white"
              : "text-gray-300 hover:text-white"
          }`}
        >
          Sign Up
        </button>
      </div>

      <h1 className="text-3xl font-semibold text-center mb-2">
        {mode === "login" ? "Login" : "Sign Up"}
      </h1>
      <p className="text-center text-gray-300 mb-6">
        {mode === "login"
          ? "Sign in to access your account"
          : "Create an account to get started"}
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center py-3 px-4 rounded-md text-white transition-all cursor-pointer ${
              userType === "employee"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 shadow"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            <span className="mr-2">👤</span> Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center py-3 px-4 rounded-md text-white transition-all cursor-pointer ${
              userType === "employer"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 shadow"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            <span className="mr-2">👤</span> Employer
          </button>
        </div>

        {/* Full Name (Sign Up only) */}
        {mode === "signup" && (
          <div>
            <label htmlFor="fullName" className="block mb-2 text-sm">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <User className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none"
                required
              />
            </div>
          </div>
        )}

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-2 text-sm">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block mb-2 text-sm">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#333333] rounded pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password (Sign Up only) */}
        {mode === "signup" && (
          <div>
            <label htmlFor="confirmPassword" className="block mb-2 text-sm">
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full bg-[#333333] rounded pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none"
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5 text-gray-400" />
                ) : (
                  <Eye className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>
        )}

        {mode === "login" && (
          <div className="text-right">
            <button
              type="button"
              onClick={() => {
                setErrorMessage(null);
                setInfoMessage(
                  "Enter your registered email to receive password reset instructions, or switch to Sign Up."
                );
              }}
              className="text-blue-300 hover:text-blue-200 text-sm cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="bg-red-500/25 border border-red-300 text-red-100 text-sm rounded p-3"
          >
            {errorMessage}
          </div>
        )}

        {infoMessage && (
          <div
            role="status"
            className="bg-blue-500/25 border border-blue-200 text-blue-50 text-sm rounded p-3"
          >
            {infoMessage}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium cursor-pointer"
        >
          {mode === "login" ? "Login" : "Create Account & Continue"}
        </button>

        {/* Toggle Link */}
        <div className="text-center mt-4">
          {mode === "login" ? (
            <p className="text-gray-300">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className="text-blue-300 hover:text-blue-200 font-semibold underline cursor-pointer"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p className="text-gray-300">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="text-blue-300 hover:text-blue-200 font-semibold underline cursor-pointer"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
