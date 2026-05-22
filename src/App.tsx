/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { StudentProfile as IStudentProfile, PaymentRecord } from "./types";
import { DEFAULT_STUDENT_PROFILE, getInitialPayments } from "./constants";

// Sub Components
import StudentProfile from "./components/StudentProfile";
import Dashboard from "./components/Dashboard";
import Ledger from "./components/Ledger";
import ClearanceDocument from "./components/ClearanceDocument";
import EducationalResources from "./components/EducationalResources";

// Icons
import { LayoutDashboard, FileSpreadsheet, FileBadge, GraduationCap, History, Info } from "lucide-react";

export default function App() {
  const [profile, setProfile] = useState<IStudentProfile>(DEFAULT_STUDENT_PROFILE);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [activeView, setActiveView] = useState<"dashboard" | "ledger" | "clearance" | "education">("dashboard");

  // Load from LocalStorage on mount
  useEffect(() => {
    const rawProfile = localStorage.getItem("uniclear_student_profile");
    const rawPayments = localStorage.getItem("uniclear_payments_ledger");

    if (rawProfile) {
      try {
        setProfile(JSON.parse(rawProfile));
      } catch (e) {
        console.error("Error decoding stored profile metadata", e);
      }
    } else {
      // First-time user setup
      localStorage.setItem("uniclear_student_profile", JSON.stringify(DEFAULT_STUDENT_PROFILE));
    }

    if (rawPayments) {
      try {
        setPayments(JSON.parse(rawPayments));
      } catch (e) {
        console.error("Error decoding stored payments ledger", e);
      }
    } else {
      // Initialize defaults
      const defaults = getInitialPayments(DEFAULT_STUDENT_PROFILE.durationYears);
      setPayments(defaults);
      localStorage.setItem("uniclear_payments_ledger", JSON.stringify(defaults));
    }
  }, []);

  // Write changes back to localStorage
  const handleSaveProfile = (updated: IStudentProfile) => {
    setProfile(updated);
    localStorage.setItem("uniclear_student_profile", JSON.stringify(updated));

    // Reset/rebuild payments list if degree program length toggled (4-year to 5-year or vice versa)
    if (updated.durationYears !== profile.durationYears) {
      const confirmReset = window.confirm(
        "Notice: You changed your degree program length. This requires resetting your payments checklist to the standard default schedule for the selected duration. Do you want to proceed?"
      );
      if (confirmReset) {
        const freshDefaults = getInitialPayments(updated.durationYears);
        setPayments(freshDefaults);
        localStorage.setItem("uniclear_payments_ledger", JSON.stringify(freshDefaults));
      }
    }
  };

  const handleUpdatePayment = (updatedRecord: PaymentRecord) => {
    const nextPayments = payments.map((p) => (p.id === updatedRecord.id ? updatedRecord : p));
    setPayments(nextPayments);
    localStorage.setItem("uniclear_payments_ledger", JSON.stringify(nextPayments));
  };

  const handleAddCustomPayment = (newFields: Omit<PaymentRecord, "id">) => {
    const newRecord: PaymentRecord = {
      ...newFields,
      id: `custom_${Date.now()}`,
    };
    const nextPayments = [newRecord, ...payments];
    setPayments(nextPayments);
    localStorage.setItem("uniclear_payments_ledger", JSON.stringify(nextPayments));
  };

  const handleDeletePayment = (id: string) => {
    const nextPayments = payments.filter((p) => p.id !== id);
    setPayments(nextPayments);
    localStorage.setItem("uniclear_payments_ledger", JSON.stringify(nextPayments));
  };

  const handleResetToDefaults = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to revert all records to original template parameters? This deletes custom items and clears receipt filenames."
    );
    if (confirmReset) {
      const freshDefaults = getInitialPayments(profile.durationYears);
      setPayments(freshDefaults);
      localStorage.setItem("uniclear_payments_ledger", JSON.stringify(freshDefaults));
    }
  };

  const handleClearAllPayments = () => {
    const confirmClear = window.confirm(
      "Are you sure you want to auto-clear all dues across all academic levels? This will instantly generate digital transaction receipts and stamp your clearance dossier 105% cleared."
    );
    if (confirmClear) {
      const cleared = payments.map((p) => {
        const mockRef = `${Math.floor(2000000000 + Math.random() * 8000000000)}`;
        const mockId = p.receiptId || `TX-${p.category.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
        return {
          ...p,
          status: "fully_paid" as const,
          amountPaid: p.amountDue,
          datePaid: p.datePaid || new Date().toISOString().split("T")[0],
          receiptId: mockId,
          receiptFileName: p.receiptFileName || `Simulated_${p.id}.png`,
          notes: p.notes || `Simulated via University Automated Bursary Portal • Reference: REMITA-${mockRef} • Audited OK`
        };
      });
      setPayments(cleared);
      localStorage.setItem("uniclear_payments_ledger", JSON.stringify(cleared));
    }
  };

  const totalFeesCount = payments.length;
  const fullyPaidCount = payments.filter((p) => p.status === "fully_paid").length;
  const completionPercentage = totalFeesCount > 0 ? Math.round((fullyPaidCount / totalFeesCount) * 100) : 0;

  return (
    <div id="app-root-container" className="min-h-screen bg-[#fafafc] text-slate-800 flex flex-col md:flex-row font-sans">
      
      {/* 1. Left Navigation Rail (Desktop Layout only) */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-950 text-slate-100 border-r border-slate-900 sticky top-0 h-screen select-none justify-between p-6 shrink-0">
        <div className="space-y-8">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-600/20">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-semibold text-sm tracking-wide block text-white">Easy to Find</span>
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">University Dues Tracker</span>
            </div>
          </div>

          {/* Quick Stats Standing in sidebar */}
          <div className="p-4 bg-slate-900 rounded-xl border border-slate-850 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-medium">Clearance Standing:</span>
              <span className="font-bold text-indigo-400 font-mono">{completionPercentage}% Ready</span>
            </div>
            <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            {profile.matricNumber && (
              <p className="text-[10px] text-slate-500 truncate font-mono">
                {profile.matricNumber} • {profile.department}
              </p>
            )}
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-2 px-1">Main Audit Workspace</p>
            
            <button
              onClick={() => setActiveView("dashboard")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeView === "dashboard"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Clearance Overview
            </button>

            <button
              onClick={() => setActiveView("ledger")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeView === "ledger"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <FileSpreadsheet className="h-4 w-4" />
              Dues Ledger Account
            </button>

            <button
              onClick={() => setActiveView("clearance")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeView === "clearance"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <FileBadge className="h-4 w-4" />
              Graduation Slip
            </button>

            <button
              onClick={() => setActiveView("education")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeView === "education"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Info className="h-4 w-4" />
              Educational FAQ Guide
            </button>
          </nav>
        </div>

        {/* Sidebar Footer details */}
        <div className="text-[10px] text-slate-500 leading-normal space-y-1 border-t border-slate-900 pt-4">
          <p className="font-medium text-slate-400 text-[10px]">Academic Audit v1.40</p>
          <p>Strict Nigeria Regulatory Clearance Simulation rules apply.</p>
        </div>
      </aside>

      {/* 2. Mobile Header navigation (Only displayed below MD viewport size) */}
      <header className="md:hidden bg-slate-950 text-white border-b border-slate-900 sticky top-0 z-40 p-4 shrink-0">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-xs block text-white">Easy to Find</span>
              <span className="text-[9px] text-slate-400 block">{profile.fullName || "Student Profile"}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded-full border border-indigo-900/30">
            <span>Eligibility: {completionPercentage}%</span>
          </div>
        </div>
        
        {/* Swipeable Tabs Nav container */}
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setActiveView("dashboard")}
            className={`px-3 py-1.5 rounded-lg text-2xs font-bold transition-all whitespace-nowrap ${
              activeView === "dashboard" ? "bg-indigo-600 text-white" : "text-slate-400 bg-slate-900"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveView("ledger")}
            className={`px-3 py-1.5 rounded-lg text-2xs font-bold transition-all whitespace-nowrap ${
              activeView === "ledger" ? "bg-indigo-600 text-white" : "text-slate-400 bg-slate-900"
            }`}
          >
            Dues Ledger
          </button>
          <button
            onClick={() => setActiveView("clearance")}
            className={`px-3 py-1.5 rounded-lg text-2xs font-bold transition-all whitespace-nowrap ${
              activeView === "clearance" ? "bg-indigo-600 text-white" : "text-slate-400 bg-slate-900"
            }`}
          >
            Clearance Slip
          </button>
          <button
            onClick={() => setActiveView("education")}
            className={`px-3 py-1.5 rounded-lg text-2xs font-bold transition-all whitespace-nowrap ${
              activeView === "education" ? "bg-indigo-600 text-white" : "text-slate-400 bg-slate-900"
            }`}
          >
            FAQ Guides
          </button>
        </div>
      </header>

      {/* 3. Main Audit Content Area */}
      <main className="flex-1 flex flex-col min-w-0 md:h-screen md:overflow-y-auto">
        
        {/* Top Header standard banner on desktop */}
        <header className="hidden md:flex justify-between items-center py-4 px-8 bg-white border-b border-slate-100 shrink-0 select-none">
          <div>
            <h1 className="text-xs font-semibold text-slate-400 uppercase tracking-widest leading-none">WORKSPACE DASHBOARD</h1>
            <p className="text-base font-bold text-slate-800 mt-1 flex items-center gap-1.5">
              Welcome, <span className="text-indigo-600 font-extrabold">{profile.fullName || "Student Candidate"}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-medium">Standard Standard: Nigeria Academic Audit</span>
            <span className="h-2.5 w-2.5 bg-indigo-500 rounded-full animate-ping" />
          </div>
        </header>

        {/* Central Core Work Area */}
        <div className="p-4 sm:p-8 space-y-6 max-w-7xl w-full mx-auto flex-grow">
          {/* Profile Management Widget */}
          <section id="profile-section">
            <StudentProfile 
              profile={profile} 
              onSave={handleSaveProfile} 
            />
          </section>

          {/* Active Panel with transition */}
          <section id="active-panel" className="transition-all duration-350">
            {activeView === "dashboard" && (
              <Dashboard 
                payments={payments} 
                currentYear={profile.currentYear} 
              />
            )}

            {activeView === "ledger" && (
              <Ledger
                payments={payments}
                onUpdatePayment={handleUpdatePayment}
                onAddCustomPayment={handleAddCustomPayment}
                onDeletePayment={handleDeletePayment}
                onResetToDefaults={handleResetToDefaults}
                durationYears={profile.durationYears}
              />
            )}

            {activeView === "clearance" && (
              <ClearanceDocument 
                profile={profile} 
                payments={payments} 
              />
            )}

            {activeView === "education" && (
              <EducationalResources />
            )}
          </section>
        </div>

        {/* Global Footer info */}
        <footer className="text-center text-3xs sm:text-2xs text-slate-400 font-medium py-6 bg-white border-t border-slate-100 shrink-0 mt-6 space-y-1">
          <p>© 2026 Academic Finance Audit & Clearance Suite • Created for Student Empowerment</p>
          <p className="max-w-xl mx-auto leading-relaxed px-4 text-slate-400">
            Easy to Find simulates real Nigerian university clearance procedures. Securely archive base64 image copies of your bank teller slips and REMITA receipts to defend against sudden database mismatches.
          </p>
        </footer>
      </main>
    </div>
  );
}
