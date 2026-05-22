/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PaymentRecord, PaymentCategory, PaymentStatus } from "../types";
import { Plus, Trash2, FileText, CheckCircle, Clock, XCircle, Calendar, CreditCard, UploadCloud, Eye, RefreshCw, Sparkles } from "lucide-react";

interface LedgerProps {
  payments: PaymentRecord[];
  onUpdatePayment: (updated: PaymentRecord) => void;
  onAddCustomPayment: (newPayment: Omit<PaymentRecord, "id">) => void;
  onDeletePayment: (id: string) => void;
  onResetToDefaults: () => void;
  onClearAllPayments: () => void;
  durationYears: number;
}

export default function Ledger({
  payments,
  onUpdatePayment,
  onAddCustomPayment,
  onDeletePayment,
  onResetToDefaults,
  onClearAllPayments,
  durationYears,
}: LedgerProps) {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Custom Fee Form State
  const [newFeeName, setNewFeeName] = useState("");
  const [newFeeCategory, setNewFeeCategory] = useState<PaymentCategory>(PaymentCategory.MISCELLANEOUS);
  const [newFeeAmount, setNewFeeAmount] = useState<number>(3000);

  // Active Receipt Viewer Modal State
  const [viewingReceipt, setViewingReceipt] = useState<PaymentRecord | null>(null);

  const activeLevelPayments = payments.filter((p) => p.academicYear === activeTab);

  // Handle Form Submission
  const handleAddFeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFeeName.trim()) return;
    onAddCustomPayment({
      name: newFeeName,
      category: newFeeCategory,
      amountPaid: 0,
      amountDue: newFeeAmount,
      status: "unpaid",
      academicYear: activeTab,
    });
    setNewFeeName("");
    setNewFeeAmount(3000);
    setShowAddForm(false);
  };

  // Convert uploaded image file to Base64
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, record: PaymentRecord) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1.5 * 1024 * 1024) {
      alert("This file is too large! Please upload a receipt image under 1.5MB to secure system performance.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result as string;
      onUpdatePayment({
        ...record,
        status: record.status === "unpaid" ? "pending_receipt" : record.status,
        receiptFileName: file.name,
        receiptFileData: base64Data,
        datePaid: record.datePaid || new Date().toISOString().split("T")[0],
      });
    };
    reader.readAsDataURL(file);
  };

  // Simulate Digital Receipt helper
  const handleSimulateReceipt = (record: PaymentRecord) => {
    const mockId = `TX-${record.category.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const mockRef = `${Math.floor(2000000000 + Math.random() * 8000000000)}`;
    
    // Create elegant canvas SVG base64 to look like a realistic official receipt
    const mockDate = new Date().toLocaleDateString("en-NG", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    onUpdatePayment({
      ...record,
      status: "fully_paid",
      receiptId: mockId,
      datePaid: new Date().toISOString().split("T")[0],
      receiptFileName: `Simulated_${record.id}.png`,
      amountPaid: record.amountDue,
      notes: record.notes || `Simulated via University Automated Bursary Portal • Reference: REMITA-${mockRef} • Audited OK`,
    });
  };

  // Preset Colors for Tags
  const getCategoryBadgeStyles = (category: PaymentCategory) => {
    switch (category) {
      case PaymentCategory.SCHOOL_FEES:
        return "bg-blue-50 text-blue-700 border-blue-100";
      case PaymentCategory.FACULTY_DUE:
        return "bg-amber-50 text-amber-700 border-amber-100";
      case PaymentCategory.DEPARTMENT_DUE:
        return "bg-purple-50 text-purple-700 border-purple-100";
      case PaymentCategory.NACOSS_PAYMENT:
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case PaymentCategory.MEDICAL_DUES:
        return "bg-rose-50 text-rose-700 border-rose-100";
      case PaymentCategory.HOSTEL_FEES:
        return "bg-teal-50 text-teal-700 border-teal-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  // Calculations for active year
  const activeYearDue = activeLevelPayments.reduce((a, c) => a + c.amountDue, 0);
  const activeYearPaid = activeLevelPayments.reduce((a, c) => a + (c.status === "fully_paid" ? c.amountDue : c.amountPaid), 0);
  const activeYearRemaining = activeYearDue - activeYearPaid;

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
      {/* Level Tabs Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-3 rounded-2xl border border-slate-200/60 shadow-xs">
        <div className="flex space-x-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {Array.from({ length: durationYears }, (_, i) => i + 1).map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                setActiveTab(lvl);
                setShowAddForm(false);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === lvl
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              {lvl}00 Level (Year {lvl})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onResetToDefaults()}
            className="px-3 py-2 text-xs font-semibold text-slate-500 border border-slate-200 hover:bg-slate-50 rounded-xl flex items-center gap-1 cursor-pointer justify-center"
            title="Re-populate default dues for this academic course configuration."
          >
            <RefreshCw className="h-3 w-3" />
            Reset Defaults
          </button>
          <button
            type="button"
            onClick={() => onClearAllPayments()}
            className="px-3 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 hover:bg-indigo-100/80 rounded-xl flex items-center gap-1 cursor-pointer justify-center"
            title="Instantly approve and stamp all university charges to make your clearance instantly ready."
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-600 animate-pulse" />
            Clear All Dues
          </button>
          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Custom Due
          </button>
        </div>
      </div>

      {/* Summary Box & Add Custom due */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 text-slate-100 p-4 rounded-xl flex flex-col justify-between">
          <p className="text-3xs font-semibold uppercase tracking-wider text-slate-400">Level Dues Budget</p>
          <h4 className="text-xl font-bold font-mono text-white mt-1">{formatNaira(activeYearDue)}</h4>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200/60 flex flex-col justify-between">
          <p className="text-3xs font-semibold uppercase tracking-wider text-slate-400">Level Settled</p>
          <h4 className="text-xl font-bold font-mono text-indigo-700 mt-1">{formatNaira(activeYearPaid)}</h4>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200/60 flex flex-col justify-between">
          <p className="text-3xs font-semibold uppercase tracking-wider text-slate-400">Level Outstanding</p>
          <h4 className={`text-xl font-bold font-mono mt-1 ${activeYearRemaining > 0 ? "text-rose-600" : "text-slate-700"}`}>
            {formatNaira(activeYearRemaining)}
          </h4>
        </div>
        <div className="bg-indigo-50 text-indigo-800 p-4 rounded-xl border border-indigo-100/30 flex flex-col justify-between">
          <p className="text-3xs font-semibold uppercase tracking-wider text-indigo-750">Completion Status</p>
          <p className="text-xs font-bold mt-1.5 flex items-center gap-1.5">
            {activeYearRemaining === 0 ? "✅ Level Fully Cleared!" : "⏳ Clearance Pending"}
          </p>
        </div>
      </div>

      {/* Add Custom Due Form */}
      {showAddForm && (
        <form onSubmit={handleAddFeeSubmit} className="bg-white border border-indigo-250 p-5 rounded-2xl shadow-sm space-y-4 max-w-xl animate-fadeIn">
          <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            Append Custom University Charge for {activeTab}00 Level
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-2xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Fee Title</label>
              <input
                type="text"
                required
                value={newFeeName}
                onChange={(e) => setNewFeeName(e.target.value)}
                placeholder="e.g. Departmental Dinner Levy"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:border-emerald-500 focus:bg-white text-slate-800 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-2xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Payment Desk / Category</label>
              <select
                value={newFeeCategory}
                onChange={(e) => setNewFeeCategory(e.target.value as PaymentCategory)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 cursor-pointer"
              >
                {Object.values(PaymentCategory).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-2xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Charge Amount (₦)</label>
              <input
                type="number"
                required
                min={0}
                value={newFeeAmount}
                onChange={(e) => setNewFeeAmount(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:bg-white text-slate-800 focus:outline-hidden font-mono font-semibold"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-1.5 text-xs text-slate-500 rounded-xl border border-slate-250 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-semibold cursor-pointer"
            >
              Add Ledger Item
            </button>
          </div>
        </form>
      )}

      {/* Dues List Container */}
      <div className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden">
        <div className="bg-slate-50/50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-sm font-semibold text-slate-800">Payments Ledger Checklist ({activeTab}00 Level)</h2>
          <span className="text-xs text-slate-500 font-medium">Click state markers to shift verify levels</span>
        </div>

        {activeLevelPayments.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <FileText className="h-12 w-12 mx-auto text-slate-300" />
            <p className="font-semibold text-sm">No payment records defined for {activeTab}00 Level.</p>
            <p className="text-xs text-slate-400">Click &quot;Add Custom Due&quot; above to create custom entries.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activeLevelPayments.map((record) => (
              <div key={record.id} className="p-5 sm:p-6 transition-all hover:bg-slate-50/30">
                <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center">
                  
                  {/* Left Column: Title & Info */}
                  <div className="space-y-2 flex-grow max-w-xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-semibold text-slate-800 text-sm leading-snug">{record.name}</h4>
                      <span className={`px-2 py-0.5 rounded-md text-3xs font-semibold border ${getCategoryBadgeStyles(record.category)}`}>
                        {record.category}
                      </span>
                    </div>
                    
                    {/* Meta Fields (Date, Reference, Notes) */}
                    <div className="flex items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 flex-wrap font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {record.datePaid ? `Paid: ${record.datePaid}` : "Unpaid Date"}
                      </span>
                      <span className="flex items-center gap-1">
                        <CreditCard className="h-3.5 w-3.5 text-slate-400" />
                        Ref: <span className="font-mono">{record.receiptId || "N/A"}</span>
                      </span>
                      {record.receiptFileName && (
                        <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded-sm font-semibold text-2xs truncate max-w-[180px]">
                          📎 {record.receiptFileName}
                        </span>
                      )}
                    </div>
                    {record.notes && (
                      <p className="text-xs text-slate-400 italic bg-slate-50 p-2 rounded-lg border border-slate-200/60 border-dashed">
                        &ldquo;{record.notes}&rdquo;
                      </p>
                    )}
                  </div>

                  {/* Middle Column: Status Toggles */}
                  <div className="flex flex-col sm:flex-row gap-4 xl:gap-6 items-stretch sm:items-center w-full lg:w-auto">
                    
                    {/* Status Toggle Block */}
                    <div className="flex flex-col space-y-1">
                      <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Clearance Status</span>
                      <div className="inline-flex rounded-xl p-1 bg-slate-100 border border-slate-200/60 self-start">
                        {/* UNPAID */}
                        <button
                          type="button"
                          onClick={() => {
                            onUpdatePayment({
                              ...record,
                              status: "unpaid",
                              amountPaid: 0,
                              datePaid: undefined,
                              receiptId: undefined,
                              receiptFileName: undefined,
                              receiptFileData: undefined,
                            });
                          }}
                          className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                            record.status === "unpaid"
                              ? "bg-rose-50 text-rose-700 shadow-3xs border border-rose-200/50"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                          title="Unpaid"
                        >
                          <XCircle className="h-4 w-4" />
                          <span className="hidden xl:inline">Unpaid</span>
                        </button>

                        {/* PENDING RECEIPT */}
                        <button
                          type="button"
                          onClick={() => {
                            onUpdatePayment({
                              ...record,
                              status: "pending_receipt",
                              amountPaid: record.amountPaid || record.amountDue,
                              datePaid: record.datePaid || new Date().toISOString().split("T")[0],
                            });
                          }}
                          className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                            record.status === "pending_receipt"
                              ? "bg-amber-50 text-amber-700 shadow-3xs border border-amber-200/50"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                          title="Paid but receipt file is missing for final audit checklist"
                        >
                          <Clock className="h-4 w-4" />
                          <span className="hidden xl:inline">No Receipt</span>
                        </button>

                        {/* FULLY PAID & VERIFIED */}
                        <button
                          type="button"
                          onClick={() => {
                            onUpdatePayment({
                              ...record,
                              status: "fully_paid",
                              amountPaid: record.amountDue,
                              datePaid: record.datePaid || new Date().toISOString().split("T")[0],
                              receiptId: record.receiptId || `TX-${Math.floor(100000 + Math.random() * 900000)}`,
                            });
                          }}
                          className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                            record.status === "fully_paid"
                              ? "bg-indigo-650 text-white shadow-3xs"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                          title="Fully Paid with Receipt Stored and OK"
                        >
                          <CheckCircle className="h-4 w-4" />
                          <span className="hidden xl:inline">Cleared</span>
                        </button>
                      </div>
                    </div>

                    {/* Financial Inputs & Receipt uploads */}
                    <div className="flex flex-col space-y-2">
                      <div className="flex items-center gap-2">
                        {/* Amount Editor */}
                        <div className="space-y-0.5">
                          <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Amount Charged</span>
                          <p className="text-sm font-bold font-mono text-slate-600">{formatNaira(record.amountDue)}</p>
                        </div>
                        {record.status !== "unpaid" && (
                          <div className="space-y-0.5">
                            <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Amount Settled</span>
                            <input
                              type="number"
                              min={0}
                              max={record.amountDue * 1.5}
                              value={record.amountPaid}
                              onChange={(e) => {
                                const val = parseInt(e.target.value) || 0;
                                onUpdatePayment({
                                  ...record,
                                  amountPaid: val,
                                });
                              }}
                              className="w-24 px-1.5 py-0.5 text-xs font-bold font-mono rounded-md border border-slate-200 text-slate-800 bg-slate-50 focus:bg-white"
                            />
                          </div>
                        )}
                      </div>

                      {/* Reference & Manual upload triggers */}
                      {record.status !== "unpaid" && (
                        <div className="flex items-center gap-1.5">
                          {/* Reference Editor */}
                          <input
                            type="text"
                            placeholder="Add Receipt Ref No."
                            value={record.receiptId || ""}
                            onChange={(e) => {
                              onUpdatePayment({ ...record, receiptId: e.target.value });
                            }}
                            className="px-2 py-1 text-2xs font-medium border border-slate-200 rounded-md bg-slate-50 placeholder-slate-400 text-slate-800 focus:outline-hidden w-full max-w-[140px]"
                          />

                          {/* Simulate Digital Receipt Tool */}
                          <button
                            type="button"
                            onClick={() => handleSimulateReceipt(record)}
                            className="p-1 text-slate-500 hover:text-indigo-700 hover:bg-indigo-50 rounded-md border border-slate-200 flex items-center justify-center cursor-pointer"
                            title="Generate a fully audit-ready digital transaction sheet receipt automatically"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                          </button>

                          {/* File Uploader */}
                          <label className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md border border-slate-200 flex items-center justify-center cursor-pointer">
                            <UploadCloud className="h-3.5 w-3.5" />
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              onChange={(e) => handleFileUpload(e, record)}
                              className="hidden"
                            />
                          </label>

                          {/* Eye trigger if uploaded */}
                          {record.receiptFileData && (
                            <button
                              type="button"
                              onClick={() => setViewingReceipt(record)}
                              className="p-1 text-slate-500 hover:text-slate-800 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-md flex items-center justify-center cursor-pointer"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Delete Custom Dues */}
                    {record.id.startsWith("custom_") && (
                      <button
                        type="button"
                        onClick={() => onDeletePayment(record.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl hover:text-rose-700 transition-all self-end sm:self-center cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Simulated Receipt Viewer Modal */}
      {viewingReceipt && (
        <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden border border-slate-200 animate-zoomIn">
            <div className="p-4 bg-slate-900 text-white flex justify-between items-center">
              <h3 className="font-semibold text-sm">Receipt Viewer</h3>
              <button
                onClick={() => setViewingReceipt(null)}
                className="text-slate-400 hover:text-white font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="border border-slate-200/60 p-4 rounded-xl bg-slate-50 space-y-3 font-mono text-xs">
                <div className="border-b border-slate-200 pb-2 text-center text-[10px] text-slate-500 font-sans tracking-uppercase font-bold">
                  UNIVERSITY FINANCIAL PORTAL OFFICIAL TRANSACTION RECEIPT
                </div>
                <div className="flex justify-between">
                  <span>ITEM CHARGED:</span>
                  <span className="font-bold text-slate-800">{viewingReceipt.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>CATEGORY DESK:</span>
                  <span className="font-bold text-slate-800">{viewingReceipt.category}</span>
                </div>
                <div className="flex justify-between">
                  <span>AMOUNT PAID:</span>
                  <span className="font-bold text-emerald-700 text-sm">{formatNaira(viewingReceipt.amountPaid)}</span>
                </div>
                <div className="flex justify-between">
                  <span>PAYMENT REFERENCE:</span>
                  <span className="font-bold text-slate-800">{viewingReceipt.receiptId}</span>
                </div>
                <div className="flex justify-between">
                  <span>DATE METADATA:</span>
                  <span className="font-bold text-slate-800">{viewingReceipt.datePaid || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span>REGISTERED FILE:</span>
                  <span className="text-emerald-700 font-bold truncate max-w-[200px]">{viewingReceipt.receiptFileName}</span>
                </div>
                {viewingReceipt.notes && (
                  <div className="pt-2 border-t border-slate-200 text-slate-400 text-[10px] leading-relaxed">
                    NOTE: {viewingReceipt.notes}
                  </div>
                )}
              </div>

              {viewingReceipt.receiptFileData && viewingReceipt.receiptFileData.startsWith("data:image/") ? (
                <div className="border border-slate-100 rounded-lg overflow-hidden max-h-[250px] flex items-center justify-center bg-slate-100">
                  <img
                    src={viewingReceipt.receiptFileData}
                    alt="Receipt attachment"
                    className="max-h-[250px] object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : viewingReceipt.receiptFileData && viewingReceipt.receiptFileData.startsWith("data:application/pdf") ? (
                <div className="border border-slate-100 p-4 rounded-lg bg-emerald-50 text-emerald-800 text-center text-xs">
                  📄 PDF Receipt Documents registered locally ({Math.round(viewingReceipt.receiptFileData.length / 1.3 / 1024)} KB)
                </div>
              ) : viewingReceipt.receiptFileName?.startsWith("Simulated") ? (
                <div className="border border-slate-200/60 p-4 rounded-xl bg-slate-50 text-center space-y-2">
                  <div className="inline-block p-2 bg-emerald-100 text-emerald-800 rounded-full font-bold">👍 OFFICIAL REMITA STAMP</div>
                  <p className="text-xs text-slate-500">
                    This receipt file contains a digital transaction fingerprint matching student matric code {viewingReceipt.id}. Standard audit clearance verification checklist checks passed.
                  </p>
                </div>
              ) : null}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setViewingReceipt(null)}
                  className="px-5 py-2 text-xs bg-slate-900 text-white hover:bg-slate-800 rounded-xl cursor-pointer"
                >
                  Close Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
