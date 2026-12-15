"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export default function LoginSection() {
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [accountType, setAccountType] = useState<"employee" | "employer">(
    "employee"
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const resetMessages = () => {
    setErrorMessage(null);
    setStatusMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();

    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    if (authMode === "signup") {
      if (!fullName.trim()) {
        setErrorMessage("Please enter your full name.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage("Passwords do not match. Please check and try again.");
        return;
      }
      setStatusMessage(
        `Account created for ${fullName.trim()} (${accountType}). Continue to Services to complete your profile.`
      );
    } else {
      setStatusMessage(
        `Signed in as ${trimmedEmail}. Visit Services to schedule or manage assessments.`
      );
    }
  };

  return (
    <section id="auth-section" className="py-12 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Light Workspace Image */}
          <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-[460px] bg-[#f5f8fc]">
            <Image
              src="/images/blogpage/1.png"
              alt="Collaborative skill assessment workspace"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-transparent to-white/20" />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-sm">
              <p className="text-[#00418d] font-bold text-lg">
                SkillKwiz — Verified Skills, Simplified Hiring
              </p>
              <p className="text-gray-600 text-xs mt-1">
                Sign in or create an account to schedule assessments or access
                verified candidate reports.
              </p>
            </div>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              {/* Mode Switcher */}
              <div className="flex rounded-lg bg-[#002f6c] p-1 mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("signin");
                    resetMessages();
                  }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all cursor-pointer ${
                    authMode === "signin"
                      ? "bg-[#f73e5d] text-white shadow"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("signup");
                    resetMessages();
                  }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all cursor-pointer ${
                    authMode === "signup"
                      ? "bg-[#f73e5d] text-white shadow"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-4">
                {authMode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz Account"}
              </h2>

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                {authMode === "signup" && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAccountType("employee")}
                        className={`py-2 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                          accountType === "employee"
                            ? "bg-[#00a8e8] text-white"
                            : "bg-white/15 text-white hover:bg-white/25"
                        }`}
                      >
                        Employee
                      </button>
                      <button
                        type="button"
                        onClick={() => setAccountType("employer")}
                        className={`py-2 px-3 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                          accountType === "employer"
                            ? "bg-[#00a8e8] text-white"
                            : "bg-white/15 text-white hover:bg-white/25"
                        }`}
                      >
                        Employer
                      </button>
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                  </>
                )}

                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-600 hover:text-gray-900 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {authMode === "signup" && (
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="w-full bg-gray-100 text-gray-800 p-3 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label="Toggle confirm password visibility"
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-600 hover:text-gray-900 cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                )}

                {authMode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        resetMessages();
                        setStatusMessage(
                          "Password reset instructions will be sent if your email is registered."
                        );
                      }}
                      className="text-white/90 hover:underline cursor-pointer"
                    >
                      Forget Password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all cursor-pointer"
                >
                  {authMode === "signin" ? "Sign In" : "Sign Up"}
                </button>

                {errorMessage && (
                  <div
                    role="alert"
                    className="bg-red-500/20 border border-red-300 text-red-100 text-xs rounded-md p-3"
                  >
                    {errorMessage}
                  </div>
                )}

                {statusMessage && (
                  <div
                    role="status"
                    className="bg-emerald-500/20 border border-emerald-300/60 text-white text-xs rounded-md p-3"
                  >
                    {statusMessage}{" "}
                    <Link
                      href={
                        authMode === "signup"
                          ? "/services?mode=signup"
                          : "/services"
                      }
                      className="underline font-semibold ml-1"
                    >
                      Go to Services →
                    </Link>
                  </div>
                )}

                <p className="text-center text-xs text-white/90 pt-1">
                  {authMode === "signin" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signup");
                          resetMessages();
                        }}
                        className="text-[#f6c648] font-semibold hover:underline cursor-pointer"
                      >
                        Sign Up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signin");
                          resetMessages();
                        }}
                        className="text-[#f6c648] font-semibold hover:underline cursor-pointer"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>

                <div className="text-center text-white pt-1">
                  <p className="mb-2 text-xs text-white/80">
                    — Or {authMode === "signin" ? "Login" : "Sign Up"} with —
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      onClick={() => {
                        resetMessages();
                        setStatusMessage(
                          "Google authentication selected. Continue in Services."
                        );
                      }}
                      aria-label="Continue with Google"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                          fill="white"
                        />
                        <path
                          d="M17.2 10.8H12.8V7.2H11.2V10.8H6.8V12.4H11.2V16H12.8V12.4H17.2V10.8Z"
                          fill="#DB4437"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetMessages();
                        setStatusMessage(
                          "Apple authentication selected. Continue in Services."
                        );
                      }}
                      aria-label="Continue with Apple"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
