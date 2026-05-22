/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PaymentRecord, PaymentCategory } from "../types";
import { CreditCard, FileCheck, AlertTriangle, CheckCircle2, TrendingUp, DollarSign, ListTodo } from "lucide-react";

interface DashboardProps {
  payments: PaymentRecord[];
  currentYear: number;
}

export default function Dashboard({ payments, currentYear }: DashboardProps) {
  // Calculations
  const totalDueSum = payments.reduce((acc, curr) => acc + curr.amountDue, 0);
  const totalPaidSum = payments.reduce((acc, curr) => acc + (curr.status === "fully_paid" ? curr.amountDue : curr.amountPaid), 0);
  const outstandingSum = totalDueSum - totalPaidSum;

  const totalFeesCount = payments.length;
  const fullyPaidCount = payments.filter((p) => p.status === "fully_paid").length;
  const pendingReceiptCount = payments.filter((p) => p.status === "pending_receipt").length;
  const unpaidCount = payments.filter((p) => p.status === "unpaid").length;

  const completionPercentage = totalFeesCount > 0 ? Math.round((fullyPaidCount / totalFeesCount) * 100) : 0;

  // Grouped category audits
  const categories = Object.values(PaymentCategory);
  const categoryStats = categories.map((cat) => {
    const catPayments = payments.filter((p) => p.category === cat);
    const catPaid = catPayments.filter((p) => p.status === "fully_paid").length;
    const catTotal = catPayments.length;
    return {
      category: cat,
      paid: catPaid,
      total: catTotal,
      percent: catTotal > 0 ? Math.round((catPaid / catTotal) * 100) : 0,
    };
  }).filter((s) => s.total > 0);

  // History Check: Are there unpaid items in Year < currentYear?
  const historicalUnpaid = payments.filter((p) => p.academicYear < currentYear && p.status !== "fully_paid");

  // Format monetary figures to Naira
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Historical Warning Alerts */}
      {historicalUnpaid.length > 0 && (
        <div id="historical-warning-banner" className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start gap-4 transition-all animate-pulse">
          <div className="p-3 bg-amber-100 text-amber-700 rounded-xl">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-slate-800 text-sm">Outstanding Historical Fees Detected!</h3>
            <p className="text-slate-600 text-xs leading-relaxed max-w-4xl">
              You have <span className="font-bold text-amber-800">{historicalUnpaid.length} dues</span> remaining unpaid or pending receipts from previous academic years (100L - {currentYear - 1}00L). 
              <span className="font-semibold block mt-1 text-slate-700">⚠️ Clearance Pitfall Warning:</span> 
              Faculty and Department Finance Officers will reject graduation clearance if historical dues receipts are missing. Do not wait until the final week of graduation to find and upload these receipt copies.
            </p>
            <div className="mt-3 flex gap-2">
              <span className="px-2.5 py-1 bg-amber-100 text-amber-900 font-mono text-2xs rounded-lg font-bold">
                Action Required: Check Previous Year Tabs
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Statistics Grid */}
      <div id="stats-grid" className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-1">
        <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/60 flex items-center justify-between hover:shadow-sm transition-all duration-300">
          <div className="space-y-1">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Total Settled Dues</p>
            <h4 className="text-xl font-mono font-bold text-indigo-700">{formatNaira(totalPaidSum)}</h4>
            <p className="text-xs text-slate-400 font-medium">Cleared across all terms</p>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100/30">
            <CheckCircle2 className="h-6 w-6" />
          </div>
        </div>

        {/* Metric 2: Outstanding */}
        <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/60 flex items-center justify-between hover:shadow-sm transition-all duration-300">
          <div className="space-y-1">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Outstanding Balance</p>
            <h4 className="text-xl font-mono font-bold text-rose-600">{formatNaira(outstandingSum)}</h4>
            <p className="text-xs text-slate-400 font-medium">Due for graduation clearance</p>
          </div>
          <div className="p-3 bg-rose-50 text-rose-500 rounded-xl border border-rose-100/30">
            <CreditCard className="h-6 w-6" />
          </div>
        </div>

        {/* Metric 3: Total Dues */}
        <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/60 flex items-center justify-between hover:shadow-sm transition-all duration-300">
          <div className="space-y-1">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Estimated Total Dues</p>
            <h4 className="text-xl font-mono font-bold text-slate-700">{formatNaira(totalDueSum)}</h4>
            <p className="text-xs text-slate-400 font-medium">Full school trajectory (100% cap)</p>
          </div>
          <div className="p-3 bg-slate-100 text-slate-500 rounded-xl border border-slate-200/50">
            <TrendingUp className="h-6 w-6" />
          </div>
        </div>

        {/* Metric 4: Receipts Stored */}
        <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200/60 flex items-center justify-between hover:shadow-sm transition-all duration-300">
          <div className="space-y-1">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Receipt Verification</p>
            <h4 className="text-xl font-mono font-bold text-indigo-600">
              {fullyPaidCount} <span className="text-slate-400 font-normal text-sm">/ {totalFeesCount}</span>
            </h4>
            <p className="text-xs text-slate-400 font-medium">{pendingReceiptCount} waiting for file attach</p>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-150/50">
            <FileCheck className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Radial Clearance Progress and Category breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* circular indicator */}
        <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200/60 flex flex-col items-center justify-center text-center space-y-4">
          <h3 className="font-display font-semibold text-slate-800 text-sm tracking-wide">Overall Graduation Clearance Readiness</h3>
          
          <div className="relative flex items-center justify-center">
            {/* SVG circle */}
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="64"
                className="stroke-slate-100 fill-none"
                strokeWidth="10"
              />
              <circle
                cx="80"
                cy="80"
                r="64"
                className={`fill-none transition-all duration-500 ${
                  completionPercentage === 100
                    ? "stroke-indigo-600 shadow-md"
                    : completionPercentage > 75
                    ? "stroke-indigo-500"
                    : completionPercentage > 40
                    ? "stroke-amber-550"
                    : "stroke-rose-500"
                }`}
                strokeWidth="10"
                strokeDasharray={`${2 * Math.PI * 64}`}
                strokeDashoffset={`${2 * Math.PI * 64 * (1 - completionPercentage / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-bold font-display text-slate-800">{completionPercentage}%</span>
              <span className="block text-3xs font-semibold text-slate-400 uppercase tracking-widest mt-0.5">Eligibility</span>
            </div>
          </div>

          <div className="space-y-1">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
              completionPercentage === 100
                ? "bg-indigo-50 text-indigo-800 border border-indigo-150"
                : completionPercentage > 75
                ? "bg-indigo-50 text-indigo-700"
                : completionPercentage > 40
                ? "bg-amber-50 text-amber-700"
                : "bg-rose-50 text-rose-700"
            }`}>
              {completionPercentage === 100 
                ? "Clearance Achieved! Ready for Robing" 
                : completionPercentage > 75 
                ? "Excellent Progress - Finalize Dues" 
                : "Dues Pending - Actively Record Receipts"}
            </span>
            <p className="text-xs text-slate-400 leading-normal max-w-xs pt-1">
              Your eligibility is computed strictly by payments fully backed with registered receipts.
            </p>
          </div>
        </div>

        {/* Category-by-Category Audit Bars */}
        <div className="bg-white p-6 rounded-2xl shadow-2xs border border-slate-150 lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5">
              <ListTodo className="h-4 w-4 text-indigo-600" />
              Office-Specific Clearance Audit
            </h3>
            <span className="text-xs text-slate-400 font-semibold font-mono">Completed Desks</span>
          </div>

          <div id="category-bars-container" className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            {categoryStats.map((stat) => (
              <div key={stat.category} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700 truncate max-w-[200px]">{stat.category}</span>
                  <span className="font-mono text-slate-500 font-semibold">
                    {stat.paid}/{stat.total} <span className="text-slate-400 font-medium">({stat.percent}%)</span>
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      stat.percent === 100 
                        ? "bg-indigo-600" 
                        : stat.percent > 60 
                        ? "bg-indigo-400" 
                        : stat.percent > 25 
                        ? "bg-amber-400" 
                        : "bg-rose-400"
                    }`}
                    style={{ width: `${stat.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-150/50 text-slate-500 text-xs leading-relaxed mt-2">
            💡 <span className="font-semibold text-slate-700">Educational Note:</span> Keep in mind that NACOSS & Department dues must hit <span className="font-bold text-slate-800">100%</span> before Departmental approval is signed off on your green sheet. Faculty officer clearance works similarly.
          </div>
        </div>
      </div>
    </div>
  );
}
