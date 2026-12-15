"use client";

import { useState } from "react";
import { Info, Calendar, Clock, CheckCircle } from "lucide-react";

const companies = [
  {
    id: "microsoft",
    name: "Microsoft",
    skills: "C#, SQL Server, Web2.0, and React",
  },
  {
    id: "google",
    name: "Google",
    skills: "Go, Python, Cloud Architecture, and Kubernetes",
  },
  {
    id: "amazon",
    name: "Amazon",
    skills: "Java, AWS, Distributed Systems, and SQL",
  },
  {
    id: "meta",
    name: "Meta",
    skills: "React, TypeScript, GraphQL, and System Design",
  },
  {
    id: "apple",
    name: "Apple",
    skills: "Swift, Objective-C, CoreML, and UI Performance",
  },
];

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("560041");
  const [centre, setCentre] = useState("SkillKwiz Jayanagar Centre");
  const [month, setMonth] = useState("12");
  const [day, setDay] = useState("20");
  const [year, setYear] = useState("2026");
  const [hour, setHour] = useState("10");
  const [minute, setMinute] = useState("30");
  const [period, setPeriod] = useState("AM");
  const [showThankYouModal, setShowThankYouModal] = useState(false);

  const activeCompany =
    companies.find((c) => c.id === selectedCompany) ?? companies[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYouModal(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Message */}
        <p className="text-center text-base md:text-lg">
          Great!! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one. You can revisit this page to
          schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {companies.slice(0, 3).map((company) => (
            <button
              type="button"
              key={company.id}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] transition-colors ${
                selectedCompany === company.id
                  ? "border-2 border-green-500"
                  : ""
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company.id
                    ? "bg-green-500"
                    : "bg-gray-500"
                }`}
              ></span>
              {company.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {companies.slice(3).map((company) => (
            <button
              type="button"
              key={company.id}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] transition-colors ${
                selectedCompany === company.id
                  ? "border-2 border-green-500"
                  : ""
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company.id
                    ? "bg-green-500"
                    : "bg-gray-500"
                }`}
              ></span>
              {company.name}
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-6 h-6 text-white mt-0.5 shrink-0" />
          <p>
            {activeCompany.name} has authorized you to take an assessment for{" "}
            {activeCompany.skills}.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Select Country</label>
            <div className="relative">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block mb-2">Select Zip Code</label>
            <div className="relative">
              <select
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="560041">560041 - Bangalore</option>
                <option value="110001">110001 - New Delhi</option>
                <option value="400001">400001 - Mumbai</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block mb-2">Select Testing Centre</label>
            <div className="relative">
              <select
                value={centre}
                onChange={(e) => setCentre(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option>SkillKwiz Jayanagar Centre</option>
                <option>SkillKwiz Koramangala Centre</option>
                <option>SkillKwiz Whitefield Centre</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Select a Date</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  placeholder="MM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  placeholder="DD"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="YYYY"
                  className="w-16 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5" />
              </div>
            </div>

            <div>
              <label className="block mb-2">Select Time</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  value={hour}
                  onChange={(e) => setHour(e.target.value)}
                  placeholder="03"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  value={minute}
                  onChange={(e) => setMinute(e.target.value)}
                  placeholder="35"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  placeholder="AM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <Clock className="ml-auto w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mt-6">
          <button
            type="submit"
            className="px-20 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium cursor-pointer"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Thank You Popup Modal (high-contrast dark text on white card) */}
      {showThankYouModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="thank-you-heading"
        >
          <div className="bg-white text-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h2
              id="thank-you-heading"
              className="text-2xl font-bold text-[#00418d] mb-2"
            >
              Thank You!
            </h2>
            <p className="text-gray-700 text-sm mb-4">
              Your skill assessment for{" "}
              <span className="font-semibold text-gray-900">
                {activeCompany.name}
              </span>{" "}
              has been scheduled successfully.
            </p>
            <div className="bg-blue-50 rounded-lg p-3 text-xs text-gray-700 mb-6 space-y-1">
              <p>
                <span className="font-semibold">Centre:</span> {centre} ({country}
                )
              </p>
              <p>
                <span className="font-semibold">Slot:</span> {month}/{day}/{year}{" "}
                at {hour}:{minute} {period}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowThankYouModal(false)}
              className="bg-[#335f92] hover:bg-[#00418d] text-white font-medium px-8 py-2.5 rounded-md transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
