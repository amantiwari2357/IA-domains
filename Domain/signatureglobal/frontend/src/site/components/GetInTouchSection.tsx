"use client";

import { FormEvent, useState } from "react";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";

export default function GetInTouchSection() {
  const { mutate, isPending, isError, error, reset } = useSubmitEnquiry();
  const [submitted, setSubmitted] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [project, setProject] = useState("Select Project");
  const [description, setDescription] = useState("");
  const [receiveUpdates, setReceiveUpdates] = useState(true);
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = () => {
    if (phone.length === 10) {
      setOtpSent(true);
      setTimeout(() => setOtpSent(false), 8000);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    reset();

    const cleanPhone = phone.replace(/\D/g, "");
    if (!firstName.trim() || cleanPhone.length !== 10) return;

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

    mutate(
      {
        name: fullName,
        phone: cleanPhone,
        email: email.trim() || undefined,
        message: description.trim() || undefined,
        budget: project !== "Select Project" ? `Interested in ${project}` : "Get In Touch Enquiry",
      },
      {
        onSuccess: () => {
          setSubmitted(true);
        },
      }
    );
  };

  return (
    <section className="relative py-14 sm:py-20 lg:py-24 bg-[#317d3b] text-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header matching screenshot */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-wide text-white mb-3"
            style={{ fontFamily: "var(--font-RobotoRegular, sans-serif)", letterSpacing: "0.04em" }}
          >
            GET IN TOUCH
          </h2>
          <p className="text-white/95 text-xs sm:text-sm md:text-[15px] leading-relaxed font-normal">
            If you would like to know more details or something specific, feel free to contact us. Our site representative will give you a call back.
          </p>
        </div>

        {/* Inner Card (exact layout matching uploaded image) */}
        <div className="bg-[#f4f7f2] text-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-10 border border-black/5">
          {submitted ? (
            <div className="text-center py-10 animate-fadeIn">
              <div className="w-14 h-14 rounded-full bg-[#317d3b]/15 text-[#317d3b] flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Thank You, {firstName || "Valued Customer"}!
              </h3>
              <p className="text-gray-600 text-sm max-w-md mx-auto mb-6">
                Your enquiry has been successfully submitted. Our official site representative will contact you shortly on +91 {phone}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFirstName("");
                  setLastName("");
                  setEmail("");
                  setPhone("");
                  setDescription("");
                }}
                className="px-6 py-2.5 bg-[#1a1a1a] text-white rounded text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: First Name | Last Name | Email */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {/* First Name */}
                <div className="relative">
                  <input
                    type="text"
                    required
                    id="git-first-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className="w-full bg-transparent border-b border-gray-400 py-1.5 text-sm sm:text-[15px] text-gray-900 placeholder:text-gray-500 font-medium focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                {/* Last Name */}
                <div className="relative">
                  <input
                    type="text"
                    id="git-last-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name (Optional)"
                    className="w-full bg-transparent border-b border-gray-400 py-1.5 text-sm sm:text-[15px] text-gray-900 placeholder:text-gray-500 font-medium focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    id="git-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email (Optional)"
                    className="w-full bg-transparent border-b border-gray-400 py-1.5 text-sm sm:text-[15px] text-gray-900 placeholder:text-gray-500 font-medium focus:outline-none focus:border-black transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Mobile with Flag & OTP | Select Project | Description | SEND Button */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-end pt-2">
                {/* Mobile Number with India Flag & Send OTP */}
                <div className="md:col-span-4 relative">
                  <div className="flex items-center gap-2 border-b border-gray-400 py-1.5 focus-within:border-black transition-colors">
                    {/* India Flag & Code */}
                    <div className="flex items-center gap-1.5 shrink-0 text-xs sm:text-sm text-gray-700 font-semibold select-none">
                      <span className="text-base leading-none">🇮🇳</span>
                      <span>IN</span>
                      <span className="text-[10px] text-gray-500">▾</span>
                      <span className="ml-1 text-gray-800 font-medium">+91</span>
                    </div>

                    {/* Phone Input */}
                    <input
                      type="tel"
                      required
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      placeholder="Mobile Number"
                      className="w-full bg-transparent text-sm sm:text-[15px] text-gray-900 placeholder:text-gray-500 font-medium focus:outline-none"
                    />

                    {/* Send OTP button / indicator */}
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={phone.length !== 10}
                      className="shrink-0 text-xs text-gray-500 hover:text-gray-900 disabled:opacity-40 disabled:hover:text-gray-500 font-medium transition-colors cursor-pointer whitespace-nowrap pl-1"
                    >
                      {otpSent ? "OTP Sent ✓" : "Send OTP"}
                    </button>
                  </div>
                </div>

                {/* Select Project Dropdown */}
                <div className="md:col-span-3 relative">
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="w-full bg-transparent border-b border-gray-400 py-1.5 text-sm sm:text-[15px] text-gray-900 font-medium focus:outline-none focus:border-black transition-colors cursor-pointer appearance-none pr-6"
                  >
                    <option value="Select Project">Select Project</option>
                    <option value="Signature Global De-Luxe DXP">Signature Global De-Luxe DXP</option>
                    <option value="Signature Global Titanium SPR">Signature Global Titanium SPR</option>
                    <option value="Signature Global Daxin Vistas">Signature Global Daxin Vistas</option>
                    <option value="Signature Global City 81">Signature Global City 81</option>
                    <option value="Signature Global City 37D">Signature Global City 37D</option>
                    <option value="Signature Global Park 4 & 5">Signature Global Park 4 &amp; 5</option>
                  </select>
                  <span className="absolute right-1 bottom-2.5 pointer-events-none text-xs text-gray-700">
                    ▾
                  </span>
                </div>

                {/* Description input */}
                <div className="md:col-span-3 relative">
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description (Optional)"
                    className="w-full bg-transparent border-b border-gray-400 py-1.5 text-sm sm:text-[15px] text-gray-900 placeholder:text-gray-500 font-medium focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                {/* SEND Button */}
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={isPending || !firstName.trim() || phone.length !== 10}
                    className="w-full py-2.5 px-6 bg-[#1a1a1a] hover:bg-black text-white font-extrabold text-sm tracking-wider uppercase rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow flex items-center justify-center"
                  >
                    {isPending ? (
                      <span className="inline-block animate-spin mr-1">⌛</span>
                    ) : (
                      "SEND"
                    )}
                  </button>
                </div>
              </div>

              {/* Error Alert */}
              {isError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded text-red-600 text-xs">
                  {error instanceof Error ? error.message : "Unable to submit request. Please try again."}
                </div>
              )}

              {/* Checkbox row: Yes, I would like to receive updates & promotions */}
              <div className="pt-3 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setReceiveUpdates(!receiveUpdates)}
                  className={`w-5 h-5 rounded flex items-center justify-center transition-colors cursor-pointer ${
                    receiveUpdates
                      ? "bg-[#317d3b] text-white"
                      : "bg-white border border-gray-400 text-transparent"
                  }`}
                  aria-label="Toggle receive updates"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </button>
                <label
                  onClick={() => setReceiveUpdates(!receiveUpdates)}
                  className="text-xs sm:text-sm text-gray-700 font-medium cursor-pointer select-none"
                >
                  Yes, I would like to receive updates &amp; promotions from Signature Global
                </label>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
