"use client";

import React, { useState, useMemo } from "react";
import { triggerEnquiryModal } from "@/site/components/EnquiryModal";

interface EmiCalculatorProps {
  initialPrice?: number;
  projectName?: string;
  propertyId?: string;
}

export default function EmiCalculator({
  initialPrice,
  projectName = "Signature Global Landmark",
  propertyId,
}: EmiCalculatorProps) {
  // Min and max limits
  const MIN_LOAN = 100000; // 1 Lac
  const MAX_LOAN = 130000000; // 13 Cr
  const MIN_RATE = 1;
  const MAX_RATE = 20;
  const MIN_TENURE = 1;
  const MAX_TENURE = 30;

  // Initial values
  const [loanAmount, setLoanAmount] = useState<number>(() => {
    if (initialPrice && initialPrice > 0) {
      return Math.min(MAX_LOAN, Math.max(MIN_LOAN, Math.round(initialPrice * 0.8)));
    }
    return 8000000; // ₹80 Lacs
  });

  const [interestRate, setInterestRate] = useState<number>(6.75); // 6.75%
  const [tenureYears, setTenureYears] = useState<number>(20); // 20 Years

  // String states for direct user typing
  const [loanInputStr, setLoanInputStr] = useState<string>(() => String(loanAmount));
  const [rateInputStr, setRateInputStr] = useState<string>(() => "6.75");
  const [tenureInputStr, setTenureInputStr] = useState<string>(() => "20");

  // Formatters
  const formatINR = (val: number): string => {
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(Math.round(val));
  };

  const formatLakhsCr = (val: number): string => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(val / 100000).toFixed(2)} Lacs`;
  };

  // Calculation
  const { emi, totalInterest, totalPayable, principalRatio, yearlySchedule } = useMemo(() => {
    const P = Math.max(MIN_LOAN, loanAmount);
    const annualRate = Math.max(0.1, interestRate);
    const r = annualRate / 12 / 100; // monthly rate
    const n = Math.max(1, tenureYears) * 12; // total months

    let monthlyEmi = 0;
    if (r === 0) {
      monthlyEmi = P / n;
    } else {
      const compound = Math.pow(1 + r, n);
      monthlyEmi = (P * r * compound) / (compound - 1);
    }

    const roundedEmi = Math.round(monthlyEmi);
    const totalAmount = roundedEmi * n;
    const interest = Math.max(0, totalAmount - P);
    const ratio = totalAmount > 0 ? P / totalAmount : 0.5;

    // Generate year-by-year amortization schedule for the report
    let balance = P;
    const schedule: {
      year: number;
      openingBalance: number;
      principalPaid: number;
      interestPaid: number;
      closingBalance: number;
    }[] = [];

    for (let yr = 1; yr <= tenureYears; yr++) {
      let yrPrincipal = 0;
      let yrInterest = 0;
      const opening = balance;

      for (let m = 0; m < 12; m++) {
        const mInterest = balance * r;
        const mPrincipal = Math.min(balance, roundedEmi - mInterest);
        yrInterest += mInterest;
        yrPrincipal += mPrincipal;
        balance = Math.max(0, balance - mPrincipal);
      }

      schedule.push({
        year: yr,
        openingBalance: Math.round(opening),
        principalPaid: Math.round(yrPrincipal),
        interestPaid: Math.round(yrInterest),
        closingBalance: Math.round(balance),
      });
    }

    return {
      emi: roundedEmi,
      totalInterest: interest,
      totalPayable: totalAmount,
      principalRatio: ratio,
      yearlySchedule: schedule,
    };
  }, [loanAmount, interestRate, tenureYears]);

  // Handle direct typing for Loan Amount
  const handleLoanInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    setLoanInputStr(raw);
    const val = Number(raw);
    if (!isNaN(val) && val >= 0) {
      setLoanAmount(Math.min(MAX_LOAN, val));
    }
  };

  const handleLoanInputBlur = () => {
    const val = Number(loanInputStr.replace(/[^0-9]/g, ""));
    const clamped = Math.min(MAX_LOAN, Math.max(MIN_LOAN, isNaN(val) ? 8000000 : val));
    setLoanAmount(clamped);
    setLoanInputStr(String(clamped));
  };

  // Handle direct typing for Interest Rate
  const handleRateInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setRateInputStr(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setInterestRate(Math.min(MAX_RATE, num));
    }
  };

  const handleRateInputBlur = () => {
    const num = parseFloat(rateInputStr);
    const clamped = Math.min(MAX_RATE, Math.max(MIN_RATE, isNaN(num) ? 6.75 : num));
    setInterestRate(clamped);
    setRateInputStr(clamped.toFixed(2));
  };

  // Handle direct typing for Loan Tenure
  const handleTenureInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setTenureInputStr(val);
    const num = Number(val);
    if (!isNaN(num) && num >= 0) {
      setTenureYears(Math.min(MAX_TENURE, num));
    }
  };

  const handleTenureInputBlur = () => {
    const num = Number(tenureInputStr.replace(/[^0-9]/g, ""));
    const clamped = Math.min(MAX_TENURE, Math.max(MIN_TENURE, isNaN(num) ? 20 : num));
    setTenureYears(clamped);
    setTenureInputStr(String(clamped));
  };

  // Slider percentages
  const loanPercent = ((loanAmount - MIN_LOAN) / (MAX_LOAN - MIN_LOAN)) * 100;
  const ratePercent = ((interestRate - MIN_RATE) / (MAX_RATE - MIN_RATE)) * 100;
  const tenurePercent = ((tenureYears - MIN_TENURE) / (MAX_TENURE - MIN_TENURE)) * 100;

  // Semicircle gauge calculation
  const semiCircumference = Math.PI * 75;
  const strokeOffset = semiCircumference * (1 - principalRatio);

  // Generate & Download the Presentation Report
  const triggerReportDownload = (userName: string, userPhone: string, userEmail: string) => {
    const clientName = userName.trim() || "Valued Investor";
    const dateStr = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const rowsHtml = yearlySchedule
      .map(
        (row) => `
        <tr style="border-bottom: 1px solid #e5e7eb;">
          <td style="padding: 10px 14px; font-weight: bold; color: #1f2937;">Year ${row.year}</td>
          <td style="padding: 10px 14px; color: #4b5563;">₹${formatINR(row.openingBalance)}</td>
          <td style="padding: 10px 14px; color: #1c6b34; font-weight: 600;">₹${formatINR(row.principalPaid)}</td>
          <td style="padding: 10px 14px; color: #b45309; font-weight: 600;">₹${formatINR(row.interestPaid)}</td>
          <td style="padding: 10px 14px; font-weight: bold; color: #111827;">₹${formatINR(row.closingBalance)}</td>
        </tr>
      `
      )
      .join("");

    const presentationHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Signature Global — Amortization & Financial Deck</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
    body { background-color: #0b1a10; color: #1f2937; padding: 30px 15px; }
    .deck-container { max-width: 960px; margin: 0 auto; background: #ffffff; border-radius: 16px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4); overflow: hidden; }
    .print-actions { background: #1c6b34; color: #ffffff; padding: 16px 28px; display: flex; justify-content: space-between; align-items: center; }
    .print-btn { background: #ffffff; color: #1c6b34; border: none; font-weight: bold; padding: 10px 22px; border-radius: 8px; cursor: pointer; text-transform: uppercase; font-size: 13px; letter-spacing: 0.5px; box-shadow: 0 2px 5px rgba(0,0,0,0.2); }
    .slide { padding: 48px 44px; page-break-after: always; border-bottom: 2px dashed #e5e7eb; position: relative; }
    .slide:last-child { border-bottom: none; page-break-after: avoid; }
    .cover-slide { background: linear-gradient(135deg, #0f2c1a 0%, #1c6b34 100%); color: #ffffff; min-height: 480px; display: flex; flex-direction: column; justify-content: space-between; }
    .brand-tag { color: #86efac; font-size: 12px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
    .deck-title { font-size: 34px; font-weight: 900; line-height: 1.2; margin-top: 10px; color: #ffffff; }
    .deck-subtitle { color: #dcfce7; font-size: 16px; margin-top: 8px; }
    .deck-meta { display: flex; justify-content: space-between; border-top: 1px solid rgba(255,255,255,0.2); padding-top: 20px; font-size: 13px; }
    .section-title { font-size: 24px; font-weight: 800; color: #1c6b34; margin-bottom: 6px; text-transform: uppercase; letter-spacing: -0.5px; }
    .section-subtitle { font-size: 14px; color: #6b7280; margin-bottom: 24px; }
    .metric-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 28px; }
    .metric-card { background: #f8faf8; border: 1px solid #dcfce7; border-radius: 12px; padding: 20px; text-align: center; }
    .metric-label { font-size: 12px; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
    .metric-value { font-size: 24px; font-weight: 900; color: #1c6b34; margin-top: 6px; }
    .metric-sub { font-size: 11px; color: #9ca3af; margin-top: 4px; font-weight: 600; }
    .table-container { width: 100%; overflow-x: auto; border: 1px solid #e5e7eb; border-radius: 10px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: left; }
    th { background: #1c6b34; color: #ffffff; padding: 12px 14px; font-weight: 700; text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; }
    .tax-box { background: #ecfdf5; border-left: 4px solid #1c6b34; padding: 16px 20px; border-radius: 0 10px 10px 0; margin-top: 24px; font-size: 13px; color: #065f46; line-height: 1.6; }
    .footer-bar { display: flex; justify-content: space-between; align-items: center; margin-top: 36px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #9ca3af; }
    @media print {
      body { background: #ffffff; padding: 0; }
      .print-actions { display: none; }
      .deck-container { box-shadow: none; border-radius: 0; max-width: 100%; }
      .slide { border-bottom: none; padding: 36px 30px; }
    }
  </style>
</head>
<body>
  <div class="deck-container">
    <div class="print-actions">
      <div>
        <strong>Signature Global — Financial Amortization Deck</strong>
        <p style="font-size: 12px; opacity: 0.9;">Prepared for ${clientName}</p>
      </div>
      <button class="print-btn" onclick="window.print()">📥 Print / Save PDF</button>
    </div>

    <!-- SLIDE 1: EXECUTIVE COVER -->
    <div class="slide cover-slide">
      <div>
        <span class="brand-tag">Signature Global India Limited · IGBC Gold Certified</span>
        <h1 class="deck-title">FINANCIAL AMORTIZATION<br>&amp; INVESTMENT REPORT</h1>
        <p class="deck-subtitle">${projectName}</p>
      </div>
      <div class="deck-meta">
        <div>
          <span style="opacity: 0.7; display: block; font-size: 11px;">PREPARED FOR:</span>
          <strong>${clientName}</strong> · ${userPhone}
        </div>
        <div>
          <span style="opacity: 0.7; display: block; font-size: 11px;">DATE:</span>
          <strong>${dateStr}</strong>
        </div>
        <div>
          <span style="opacity: 0.7; display: block; font-size: 11px;">STATUS:</span>
          <strong style="color: #86efac;">ESTIMATE ONLY</strong>
        </div>
      </div>
    </div>

    <!-- SLIDE 2: LOAN COMMITMENT & BREAKDOWN -->
    <div class="slide">
      <h2 class="section-title">Loan Structure &amp; Monthly Commitment</h2>
      <p class="section-subtitle">Comprehensive financial breakdown crafted for ${projectName}</p>

      <div class="metric-grid">
        <div class="metric-card">
          <div class="metric-label">Monthly Home EMI</div>
          <div class="metric-value">₹${formatINR(emi)}</div>
          <div class="metric-sub">${tenureYears * 12} Months</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Principal Amount</div>
          <div class="metric-value">₹${formatINR(loanAmount)}</div>
          <div class="metric-sub">${formatLakhsCr(loanAmount)}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Total Interest Payable</div>
          <div class="metric-value">₹${formatINR(totalInterest)}</div>
          <div class="metric-sub">${formatLakhsCr(totalInterest)}</div>
        </div>
      </div>

      <div class="metric-grid">
        <div class="metric-card" style="background: #ffffff; border-color: #1c6b34;">
          <div class="metric-label">Total Outlay</div>
          <div class="metric-value" style="color: #111827;">₹${formatINR(totalPayable)}</div>
          <div class="metric-sub">${formatLakhsCr(totalPayable)}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Interest Rate</div>
          <div class="metric-value" style="color: #047857;">${interestRate.toFixed(2)}%</div>
          <div class="metric-sub">P.A. Compounded</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Tenure</div>
          <div class="metric-value" style="color: #047857;">${tenureYears} Years</div>
          <div class="metric-sub">${(principalRatio * 100).toFixed(0)}% Principal Share</div>
        </div>
      </div>

      <div class="tax-box">
        <strong>Potential Tax Considerations (verify eligibility):</strong><br>
        • <strong>Section 24(b):</strong> Home-loan interest deductions may apply depending on tax regime and eligibility.<br>
        • <strong>Section 80C:</strong> Principal deductions may apply under the applicable tax regime and limits.<br>
        • <strong>Bank eligibility:</strong> Subject to independent lender assessment.
      </div>

      <div class="footer-bar">
        <span>Signature Global Helpline: +91 80599 12000</span>
        <span>customercare@signatureglobal.in · Confidential Client Deck</span>
      </div>
    </div>

    <!-- SLIDE 3: YEAR-BY-YEAR AMORTIZATION SCHEDULE -->
    <div class="slide">
      <h2 class="section-title">Year-by-Year Repayment Schedule</h2>
      <p class="section-subtitle">Detailed principal reduction and interest liability across the entire ${tenureYears}-year tenure</p>

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Year</th>
              <th>Opening Balance</th>
              <th>Principal Paid</th>
              <th>Interest Paid</th>
              <th>Closing Balance</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>

      <div class="footer-bar">
        <span>*Figures computed using standard reducing balance amortization. Terms subject to lending bank guidelines.</span>
        <span>Signature Global Tower, South City-1, Gurugram</span>
      </div>
    </div>

  </div>
</body>
</html>`;

    // Trigger direct file download
    const blob = new Blob([presentationHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Signature_Global_EMI_Amortization_Report_${loanAmount}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Also open in new window so user can immediately view/print to PDF
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(presentationHtml);
      printWindow.document.close();
    }
  };

  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-3 shadow-sm sm:p-4">
      <style jsx>{`
        .emi-range { appearance: none; -webkit-appearance: none; height: 5px; border-radius: 999px; cursor: pointer; }
        .emi-range::-webkit-slider-thumb { appearance: none; width: 15px; height: 15px; border-radius: 50%; background: #23753b; border: 3px solid white; box-shadow: 0 0 0 2px #23753b; }
        .emi-range::-moz-range-thumb { width: 12px; height: 12px; border-radius: 50%; background: #23753b; border: 2px solid white; box-shadow: 0 0 0 2px #23753b; }
      `}</style>

     

      {/* Two-column layout: inputs left, live results right */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1.4fr)] lg:items-start">
        <div className="grid min-w-0 grid-cols-1 gap-2.5 w-full max-w-sm lg:max-w-none">
          <div className="min-w-0 rounded-lg border border-gray-200 bg-gray-50/70 p-2.5 sm:p-3">
          <label htmlFor="emi-loan" className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-gray-700">
            <span>Loan Amount</span>
            <span className="text-[11px] text-[#23753b]">{formatLakhsCr(loanAmount)}</span>
          </label>
          <div className="flex h-9 items-center rounded-md border border-gray-300 bg-white px-2 focus-within:border-[#23753b]">
            <span className="mr-1 text-sm font-semibold text-[#23753b]">₹</span>
            <input id="emi-loan" inputMode="numeric" type="text"
              value={loanInputStr ? Number(loanInputStr).toLocaleString("en-IN") : ""}
              onChange={handleLoanInputChange} onBlur={handleLoanInputBlur}
              className="min-w-0 w-full bg-transparent text-sm font-semibold text-gray-900 outline-none"
              aria-label="Loan amount in rupees" />
          </div>
          <input type="range" min={MIN_LOAN} max={MAX_LOAN} step={50000}
            value={Math.min(MAX_LOAN, Math.max(MIN_LOAN, loanAmount))}
            onChange={e => { const n = Number(e.target.value); setLoanAmount(n); setLoanInputStr(String(n)); }}
            className="emi-range mt-3 w-full"
            style={{ background: `linear-gradient(to right, #23753b ${Math.max(0, Math.min(100, loanPercent))}%, #e5e7eb 0)` }}
            aria-label="Adjust loan amount" />
        </div>

        <div className="min-w-0 rounded-lg border border-gray-200 bg-gray-50/70 p-2.5 sm:p-3">
          <label htmlFor="emi-rate" className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-gray-700">
            <span>Interest Rate (P.A.)</span>
            <span className="text-[11px] text-[#23753b]">{interestRate.toFixed(2)}%</span>
          </label>
          <div className="flex h-9 items-center rounded-md border border-gray-300 bg-white px-2 focus-within:border-[#23753b]">
            <input id="emi-rate" type="number" min={MIN_RATE} max={MAX_RATE} step="0.05"
              value={rateInputStr} onChange={handleRateInputChange} onBlur={handleRateInputBlur}
              className="min-w-0 w-full bg-transparent text-sm font-semibold text-gray-900 outline-none"
              aria-label="Annual interest rate" />
            <span className="text-sm font-semibold text-[#23753b]">%</span>
          </div>
          <input type="range" min={MIN_RATE} max={MAX_RATE} step={0.05}
            value={Math.min(MAX_RATE, Math.max(MIN_RATE, interestRate))}
            onChange={e => { const n = Number(e.target.value); setInterestRate(n); setRateInputStr(n.toFixed(2)); }}
            className="emi-range mt-3 w-full"
            style={{ background: `linear-gradient(to right, #23753b ${Math.max(0, Math.min(100, ratePercent))}%, #e5e7eb 0)` }}
            aria-label="Adjust interest rate" />
        </div>

        <div className="min-w-0 rounded-lg border border-gray-200 bg-gray-50/70 p-2.5 sm:p-3">
          <label htmlFor="emi-tenure" className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-gray-700">
            <span>Loan Tenure</span>
            <span className="text-[11px] text-[#23753b]">{tenureYears} Years</span>
          </label>
          <div className="flex h-9 items-center rounded-md border border-gray-300 bg-white px-2 focus-within:border-[#23753b]">
            <input id="emi-tenure" type="number" min={MIN_TENURE} max={MAX_TENURE} step={1}
              value={tenureInputStr} onChange={handleTenureInputChange} onBlur={handleTenureInputBlur}
              className="min-w-0 w-full bg-transparent text-sm font-semibold text-gray-900 outline-none"
              aria-label="Loan tenure in years" />
            <span className="text-xs font-semibold text-[#23753b]">Years</span>
          </div>
          <input type="range" min={MIN_TENURE} max={MAX_TENURE} step={1}
            value={Math.min(MAX_TENURE, Math.max(MIN_TENURE, tenureYears))}
            onChange={e => { const n = Number(e.target.value); setTenureYears(n); setTenureInputStr(String(n)); }}
            className="emi-range mt-3 w-full"
            style={{ background: `linear-gradient(to right, #23753b ${Math.max(0, Math.min(100, tenurePercent))}%, #e5e7eb 0)` }}
            aria-label="Adjust loan tenure" />
        </div>
        </div>
        <div className="min-w-0 space-y-2.5">
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 xl:grid-cols-4">
            <div className="min-w-0 rounded-lg bg-[#23753b] p-2 sm:p-2.5 text-white flex flex-col justify-between">
              <p className="text-[10px] text-white/80 font-medium">Monthly EMI</p>
              <p className="my-0.5 truncate text-sm sm:text-base font-extrabold" title={`₹${formatINR(emi)}`}>
                ₹{formatINR(emi)}
              </p>
              <p className="text-[9px] text-white/70">Per month</p>
            </div>
            <div className="min-w-0 rounded-lg border border-gray-200 bg-white p-2 sm:p-2.5 flex flex-col justify-between">
              <p className="text-[10px] text-gray-500 font-medium">Principal</p>
              <p className="my-0.5 truncate text-xs sm:text-[13px] font-bold text-gray-900" title={`₹${formatINR(loanAmount)}`}>
                ₹{formatINR(loanAmount)}
              </p>
              <p className="text-[9px] text-gray-400">Loan base</p>
            </div>
            <div className="min-w-0 rounded-lg border border-gray-200 bg-white p-2 sm:p-2.5 flex flex-col justify-between">
              <p className="text-[10px] text-gray-500 font-medium">Total Interest</p>
              <p className="my-0.5 truncate text-xs sm:text-[13px] font-bold text-amber-700" title={`₹${formatINR(totalInterest)}`}>
                ₹{formatINR(totalInterest)}
              </p>
              <p className="text-[9px] text-gray-400">Over tenure</p>
            </div>
            <div className="min-w-0 rounded-lg border border-gray-200 bg-white p-2 sm:p-2.5 flex flex-col justify-between">
              <p className="text-[10px] text-gray-500 font-medium">Total Payable</p>
              <p className="my-0.5 truncate text-xs sm:text-[13px] font-bold text-gray-900" title={`₹${formatINR(totalPayable)}`}>
                ₹{formatINR(totalPayable)}
              </p>
              <p className="text-[9px] text-gray-400">Principal + Int</p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-gray-200 bg-gray-50/60 p-3 sm:flex-row">
            <div className="relative h-36 w-36 shrink-0 rounded-full" role="img" aria-label={`Principal ${(principalRatio * 100).toFixed(1)} percent, interest ${((1 - principalRatio) * 100).toFixed(1)} percent`}
              style={{ background: `conic-gradient(#23753b 0% ${principalRatio * 100}%, #f7d968 ${principalRatio * 100}% 100%)` }}>
              <div className="absolute inset-6 flex items-center justify-center rounded-full bg-white text-center text-xs font-bold text-gray-800">
                Payment<br />Breakdown
              </div>
            </div>
            <div className="w-full min-w-0 space-y-3 text-xs sm:max-w-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-gray-600"><span className="h-2.5 w-2.5 rounded-full bg-[#23753b]" />Principal ({(principalRatio * 100).toFixed(1)}%)</span>
                <strong className="text-gray-900">₹{formatINR(loanAmount)}</strong>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-gray-600"><span className="h-2.5 w-2.5 rounded-full bg-[#f7d968]" />Interest ({((1 - principalRatio) * 100).toFixed(1)}%)</span>
                <strong className="text-gray-900">₹{formatINR(totalInterest)}</strong>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-green-100 bg-green-50/60 p-3">
            <p className="text-[11px] text-gray-500">Indicative calculation only; actual bank terms may vary.</p>
            <button
              type="button"
              onClick={() => {
                triggerEnquiryModal({
                  propertyId,
                  propertyName: projectName,
                  badge: "Personalized Report",
                  title: "Download Amortization Deck",
                  subtitle: `Please provide your contact details to download the complete ${tenureYears}-Year Repayment Schedule and presentation deck for ${projectName}.`,
                  buttonText: "Confirm & Download Deck 📥",
                  budget: `EMI: ₹${formatINR(emi)}/m | Loan: ${formatLakhsCr(loanAmount)} | ${tenureYears}Y`,
                  onSuccess: (details) => {
                    triggerReportDownload(details.name, details.phone, details.email);
                  },
                });
              }}
              className="rounded-lg bg-[#23753b] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1b5e2f] cursor-pointer shadow-sm"
            >
              Download Detailed Report 📥
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
