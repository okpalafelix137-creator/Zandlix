/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StudentProfile, PaymentRecord, PaymentCategory } from "../types";
import { Award, Printer, ShieldAlert, BadgeCheck, CheckCircle, Clock, QrCode, FileCheck2, Scroll, Sparkles } from "lucide-react";

interface ClearanceDocumentProps {
  profile: StudentProfile;
  payments: PaymentRecord[];
  onClearAllPayments: () => void;
}

export default function ClearanceDocument({ profile, payments, onClearAllPayments }: ClearanceDocumentProps) {
  // Define dynamic clearance rules based on Ledger contents
  const checkOfficeCleared = (categories: PaymentCategory[]) => {
    const relevantPayments = payments.filter((p) => categories.includes(p.category));
    if (relevantPayments.length === 0) return true; // if no payments exist, cleared or ignore
    return relevantPayments.every((p) => p.status === "fully_paid");
  };

  const getMissingForOffice = (categories: PaymentCategory[]) => {
    return payments.filter((p) => categories.includes(p.category) && p.status !== "fully_paid");
  };

  // 1. Department
  const deptCleared = checkOfficeCleared([PaymentCategory.DEPARTMENT_DUE, PaymentCategory.NACOSS_PAYMENT]);
  const deptMissing = getMissingForOffice([PaymentCategory.DEPARTMENT_DUE, PaymentCategory.NACOSS_PAYMENT]);

  // 2. Faculty
  const facultyCleared = checkOfficeCleared([PaymentCategory.FACULTY_DUE]);
  const facultyMissing = getMissingForOffice([PaymentCategory.FACULTY_DUE]);

  // 3. Bursary
  const bursaryCleared = checkOfficeCleared([PaymentCategory.SCHOOL_FEES]);
  const bursaryMissing = getMissingForOffice([PaymentCategory.SCHOOL_FEES]);

  // 4. Medical
  const medicalCleared = checkOfficeCleared([PaymentCategory.MEDICAL_DUES]);
  const medicalMissing = getMissingForOffice([PaymentCategory.MEDICAL_DUES]);

  // 5. Accommodations / Library / Sports Desk (Auxiliary)
  const auxCleared = checkOfficeCleared([PaymentCategory.HOSTEL_FEES, PaymentCategory.MISCELLANEOUS]);
  const auxMissing = getMissingForOffice([PaymentCategory.HOSTEL_FEES, PaymentCategory.MISCELLANEOUS]);

  const totalOffices = 5;
  const clearedCount = 
    (deptCleared ? 1 : 0) + 
    (facultyCleared ? 1 : 0) + 
    (bursaryCleared ? 1 : 0) + 
    (medicalCleared ? 1 : 0) + 
    (auxCleared ? 1 : 0);

  const overallDossierCleared = clearedCount === totalOffices;

  // Simple Print function
  const handlePrint = () => {
    const printContent = document.getElementById("printable-clearance-slip");
    if (!printContent) return;
    
    // Create temporary print window representation in standard format or trigger standard browser print dialog safely
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Dynamic Board Overview */}
      <div className="bg-white rounded-2xl border border-slate-200/60 p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 pb-4 mb-6">
          <div className="space-y-1">
            <h2 className="text-lg font-display font-semibold text-slate-800 flex items-center gap-2">
              <Scroll className="h-5 w-5 text-emerald-600" />
              Dynamic Clearance Audit Board
            </h2>
            <p className="text-xs text-slate-500">
              Your real-time eligibility standing across the university&apos;s primary regulatory offices.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full mt-2 md:mt-0">
            {clearedCount} / {totalOffices} Desks Audited Approved
          </span>
        </div>

        {/* Dynamic Offices Cards Grid */}
        <div id="office-boards-grid" className="grid grid-cols-1 md:grid-cols-5 gap-4">
          
          {/* Desk 1: Dept */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between h-36 border-slate-200 transition-all ${
            deptCleared ? "bg-emerald-50/50 border-emerald-200" : "bg-white"
          }`}>
            <div>
              <p className="text-3xs font-bold uppercase tracking-wider text-slate-400">Department</p>
              <h4 className="text-xs font-bold text-slate-700 mt-1 lines-clamp-1">HOD Exam Clearance</h4>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className={`text-4xs font-bold uppercase py-0.5 px-2 rounded-md ${
                deptCleared ? "bg-emerald-100 text-emerald-800 font-bold" : "bg-rose-50 text-rose-700"
              }`}>
                {deptCleared ? "Cleared" : "Pending Dues"}
              </span>
              {deptCleared ? <CheckCircle className="h-5 w-5 text-emerald-600" /> : <Clock className="h-5 w-5 text-slate-300" />}
            </div>
          </div>

          {/* Desk 2: Faculty */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between h-36 border-slate-200 transition-all ${
            facultyCleared ? "bg-emerald-50/50 border-emerald-200" : "bg-white"
          }`}>
            <div>
              <p className="text-3xs font-bold uppercase tracking-wider text-slate-400">Faculty Desk</p>
              <h4 className="text-xs font-bold text-slate-700 mt-1">Officer Annual Audit</h4>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className={`text-4xs font-bold uppercase py-0.5 px-2 rounded-md ${
                facultyCleared ? "bg-emerald-100 text-emerald-800 font-bold" : "bg-rose-50 text-rose-700"
              }`}>
                {facultyCleared ? "Cleared" : "Pending Dues"}
              </span>
              {facultyCleared ? <CheckCircle className="h-5 w-5 text-emerald-600" /> : <Clock className="h-5 w-5 text-slate-300" />}
            </div>
          </div>

          {/* Desk 3: Bursary */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between h-36 border-slate-200 transition-all ${
            bursaryCleared ? "bg-emerald-50/50 border-emerald-200" : "bg-white"
          }`}>
            <div>
              <p className="text-3xs font-bold uppercase tracking-wider text-slate-400">Bursary Unit</p>
              <h4 className="text-xs font-bold text-slate-700 mt-1">School Fees Ledger</h4>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className={`text-4xs font-bold uppercase py-0.5 px-2 rounded-md ${
                bursaryCleared ? "bg-emerald-100 text-emerald-800 font-bold" : "bg-rose-50 text-rose-700"
              }`}>
                {bursaryCleared ? "Cleared" : "Pending Dues"}
              </span>
              {bursaryCleared ? <CheckCircle className="h-5 w-5 text-emerald-600" /> : <Clock className="h-5 w-5 text-slate-300" />}
            </div>
          </div>

          {/* Desk 4: Medical */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between h-36 border-slate-200 transition-all ${
            medicalCleared ? "bg-emerald-50/50 border-emerald-200" : "bg-white"
          }`}>
            <div>
              <p className="text-3xs font-bold uppercase tracking-wider text-slate-400">Medical Center</p>
              <h4 className="text-xs font-bold text-slate-700 mt-1">Reg & Health Dues</h4>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className={`text-4xs font-bold uppercase py-0.5 px-2 rounded-md ${
                medicalCleared ? "bg-emerald-100 text-emerald-800 font-bold" : "bg-rose-50 text-rose-700"
              }`}>
                {medicalCleared ? "Cleared" : "Unpaid Screen"}
              </span>
              {medicalCleared ? <CheckCircle className="h-5 w-5 text-emerald-600" /> : <Clock className="h-5 w-5 text-slate-300" />}
            </div>
          </div>

          {/* Desk 5: Aux/Library */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between h-36 border-slate-200 transition-all ${
            auxCleared ? "bg-emerald-50/50 border-emerald-200" : "bg-white"
          }`}>
            <div>
              <p className="text-3xs font-bold uppercase tracking-wider text-slate-400">Auxiliary Desks</p>
              <h4 className="text-xs font-bold text-slate-700 mt-1">Library, Sport, Hostel</h4>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className={`text-4xs font-bold uppercase py-0.5 px-2 rounded-md ${
                auxCleared ? "bg-emerald-100 text-emerald-800 font-bold" : "bg-rose-50 text-rose-700"
              }`}>
                {auxCleared ? "Cleared" : "Outs Charges"}
              </span>
              {auxCleared ? <CheckCircle className="h-5 w-5 text-emerald-600" /> : <Clock className="h-5 w-5 text-slate-300" />}
            </div>
          </div>

        </div>

        {/* Breakdown of what is preventing clearance */}
        {!overallDossierCleared && (
          <div className="mt-5 p-4 bg-rose-50 text-rose-800 border border-rose-100 rounded-xl space-y-3 text-xs">
            <div className="flex items-center gap-1.5 font-bold">
              <ShieldAlert className="h-4 w-4 text-rose-600" />
              Outstanding Requirements Blocking Clearance Approval
            </div>
            <p className="text-rose-700 leading-normal">
              You cannot print an APPROVED clearance dossier yet. Your account still lacks registered verify receipts for the following items:
            </p>
            <ul className="list-disc pl-5 space-y-1 font-semibold text-rose-800 flex-wrap">
              {deptMissing.length > 0 && (
                <li>
                  <span className="font-bold underline">HOD Department / NACOSS Desk</span>: Missing {deptMissing.length} payments.
                </li>
              )}
              {facultyMissing.length > 0 && (
                <li>
                  <span className="font-bold underline">Faculty Officer Desk</span>: Missing {facultyMissing.length} core course levies.
                </li>
              )}
              {bursaryMissing.length > 0 && (
                <li>
                  <span className="font-bold underline">University Bursary Unit</span>: Outstanding school fees terms: {bursaryMissing.map(b => b.name).join(", ")}.
                </li>
              )}
              {medicalMissing.length > 0 && (
                <li>
                  <span className="font-bold underline">University Health Center</span>: Outstanding clinical/freshman screening fees.
                </li>
              )}
              {auxMissing.length > 0 && (
                <li>
                  <span className="font-bold underline">Auxiliary Desk (Hostel, Sports, Library)</span>: {auxMissing.length} outstanding fines.
                </li>
              )}
            </ul>
            <div className="pt-2 border-t border-rose-200/50 flex">
              <button
                type="button"
                onClick={onClearAllPayments}
                className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all text-xs cursor-pointer-parent cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Auto-Clear & Verify All Dues (Mark As Able)
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Printable Sheet Widget - Styled to look like a premium cert */}
      <div className="bg-white rounded-2xl border border-slate-200/60 p-6 sm:p-8 space-y-6">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h3 className="text-sm font-semibold text-slate-800">Clearance Green Slip Presentation (&ldquo;Green Sheet&rdquo;)</h3>
          
          <button
            onClick={handlePrint}
            className="px-4 py-1.5 text-xs font-semibold bg-slate-900 border border-slate-900 text-white rounded-xl hover:bg-slate-800 flex items-center gap-1 cursor-pointer transition-all shrink-0"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Clearance Slip
          </button>
        </div>

        {/* Emulated Document Canvas */}
        <div
          id="printable-clearance-slip"
          className="relative block border-4 border-slate-800 bg-white p-6 sm:p-10 rounded-lg shadow-sm space-y-8 max-w-2xl mx-auto overflow-hidden text-slate-800 max-h-[1100px]"
        >
          {/* Outer Border Details */}
          <div className="absolute inset-2 border border-slate-200 pointer-events-none" />

          {/* Watermark for Approvals */}
          {overallDossierCleared ? (
            <div className="absolute top-[40%] left-[10%] rotate-12 opacity-5 pointer-events-none select-none text-emerald-800 text-[90px] font-bold tracking-widest uppercase border-[12px] border-emerald-800 p-8 rounded-xl block w-[500px] text-center">
              CLEARED
            </div>
          ) : (
            <div className="absolute top-[40%] left-[5%] rotate-12 opacity-5 pointer-events-none select-none text-rose-800 text-[56px] font-bold tracking-widest uppercase border-[8px] border-rose-800 p-6 rounded-xl block w-[550px] text-center">
              CLEARANCE INCOMPLETE
            </div>
          )}

          {/* Document Header */}
          <div className="text-center space-y-1.5 pb-6 border-b-2 border-slate-800 relative">
            <p className="text-xs font-bold tracking-wider uppercase font-display text-slate-500">Official Graduation Release Dossier</p>
            <h1 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-slate-800 font-display">UNIVERSITY FINANCE & CLEARANCE OFFICE</h1>
            <p className="text-[10px] font-semibold text-slate-400 font-mono">PORTAL DOMAIN: ais-dev-clearance.verify.edu.ng • STATE: INTERNAL AUDIT APPROVED</p>
          </div>

          {/* Student Dossier Bio Form */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-2xs sm:text-xs">
            <div className="border-b border-slate-200/60 pb-1.5">
              <span className="block text-4xs font-bold text-slate-400 uppercase tracking-widest">Full Name (Officially Registered)</span>
              <span className="font-bold text-slate-800 text-sm">{profile.fullName || "N/A"}</span>
            </div>
            <div className="border-b border-slate-200/60 pb-1.5">
              <span className="block text-4xs font-bold text-slate-400 uppercase tracking-widest">Matriculation Registration No</span>
              <span className="font-bold text-slate-800 text-sm font-mono tracking-wide">{profile.matricNumber || "N/A"}</span>
            </div>
            <div className="border-b border-slate-200/60 pb-1.5 col-span-2 sm:col-span-1">
              <span className="block text-4xs font-bold text-slate-400 uppercase tracking-widest">Academic Department</span>
              <span className="font-bold text-slate-800">{profile.department || "N/A"}</span>
            </div>
            <div className="border-b border-slate-200/60 pb-1.5 col-span-2 sm:col-span-1">
              <span className="block text-4xs font-bold text-slate-400 uppercase tracking-widest">Faculty Administrative Desk</span>
              <span className="font-bold text-slate-800">{profile.faculty || "N/A"}</span>
            </div>
            <div className="border-b border-slate-200/60 pb-1.5">
              <span className="block text-4xs font-bold text-slate-400 uppercase tracking-widest">Expected Release Period</span>
              <span className="font-bold text-slate-800">Summer {profile.graduationYear || "2026"} (Convocation Class)</span>
            </div>
            <div className="border-b border-slate-200/60 pb-1.5">
              <span className="block text-4xs font-bold text-slate-400 uppercase tracking-widest">Degree Program Length</span>
              <span className="font-bold text-slate-800">{profile.durationYears} Years Academic Cohort</span>
            </div>
          </div>

          {/* Dynamic Stamp Matrix (representing 5 tables) */}
          <div className="space-y-4">
            <h4 className="text-3xs font-bold text-slate-400 uppercase tracking-widest text-center">Registrar Audit Sign-off Matrix</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              
              {/* Unit Stamp 1 */}
              <div className={`p-3 rounded-lg border flex flex-col items-center justify-between text-center min-h-[110px] ${
                deptCleared ? "bg-emerald-50/20 border-emerald-300" : "bg-slate-50 border-slate-200"
              }`}>
                <span className="text-[9px] font-bold text-slate-400 tracking-tight leading-none">DEPARTMENT HOD / EXAMS</span>
                {deptCleared ? (
                  <div className="flex flex-col items-center space-y-0.5">
                    <BadgeCheck className="h-6 w-6 text-emerald-600 animate-bounce" />
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">STAMP OK</span>
                  </div>
                ) : (
                  <span className="text-[9px] font-bold text-rose-500 font-mono tracking-tight bg-rose-50 px-1 border border-rose-100 rounded">DUE OUTSTANDING</span>
                )}
                <span className="text-[8px] text-slate-400 font-mono uppercase">CS_DEPT_ADM</span>
              </div>

              {/* Unit Stamp 2 */}
              <div className={`p-3 rounded-lg border flex flex-col items-center justify-between text-center min-h-[110px] ${
                facultyCleared ? "bg-emerald-50/20 border-emerald-300" : "bg-slate-50 border-slate-200"
              }`}>
                <span className="text-[9px] font-bold text-slate-400 tracking-tight leading-none">FACULTY EXECUTIVE</span>
                {facultyCleared ? (
                  <div className="flex flex-col items-center space-y-0.5">
                    <BadgeCheck className="h-6 w-6 text-emerald-600" />
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">STAMP OK</span>
                  </div>
                ) : (
                  <span className="text-[9px] font-bold text-rose-500 font-mono tracking-tight bg-rose-50 px-1 border border-rose-100 rounded">DUE OUTSTANDING</span>
                )}
                <span className="text-[8px] text-slate-400 font-mono uppercase">SCI_FAC_ADM</span>
              </div>

              {/* Unit Stamp 3 */}
              <div className={`p-3 rounded-lg border flex flex-col items-center justify-between text-center min-h-[110px] ${
                bursaryCleared ? "bg-emerald-50/20 border-emerald-300" : "bg-slate-50 border-slate-200"
              }`}>
                <span className="text-[9px] font-bold text-slate-400 tracking-tight leading-none">BURSARY & AUDIT</span>
                {bursaryCleared ? (
                  <div className="flex flex-col items-center space-y-0.5">
                    <BadgeCheck className="h-6 w-6 text-emerald-600" />
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">STAMP OK</span>
                  </div>
                ) : (
                  <span className="text-[9px] font-bold text-rose-500 font-mono tracking-tight bg-rose-50 px-1 border border-rose-100 rounded">DUE OUTSTANDING</span>
                )}
                <span className="text-[8px] text-slate-400 font-mono uppercase">FIN_BUR_ADM</span>
              </div>

              {/* Unit Stamp 4 */}
              <div className={`p-3 rounded-lg border flex flex-col items-center justify-between text-center min-h-[110px] ${
                medicalCleared ? "bg-emerald-50/20 border-emerald-300" : "bg-slate-50 border-slate-200"
              }`}>
                <span className="text-[9px] font-bold text-slate-400 tracking-tight leading-none">CHIEF MEDICAL UNIT</span>
                {medicalCleared ? (
                  <div className="flex flex-col items-center space-y-0.5">
                    <BadgeCheck className="h-6 w-6 text-emerald-600" />
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">STAMP OK</span>
                  </div>
                ) : (
                  <span className="text-[9px] font-bold text-rose-500 font-mono tracking-tight bg-rose-50 px-1 border border-rose-100 rounded">DUE OUTSTANDING</span>
                )}
                <span className="text-[8px] text-slate-400 font-mono uppercase">MED_OFF_ADM</span>
              </div>

              {/* Unit Stamp 5 */}
              <div className={`p-3 rounded-lg border flex flex-col items-center justify-between text-center min-h-[110px] ${
                auxCleared ? "bg-emerald-50/20 border-emerald-300" : "bg-slate-50 border-slate-200"
              }`}>
                <span className="text-[9px] font-bold text-slate-400 tracking-tight leading-none">AUXILIARY DESK</span>
                {auxCleared ? (
                  <div className="flex flex-col items-center space-y-0.5">
                    <BadgeCheck className="h-6 w-6 text-emerald-600" />
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">STAMP OK</span>
                  </div>
                ) : (
                  <span className="text-[9px] font-bold text-rose-500 font-mono tracking-tight bg-rose-50 px-1 border border-rose-100 rounded">DUE OUTSTANDING</span>
                )}
                <span className="text-[8px] text-slate-400 font-mono uppercase">AUX_LIB_ADM</span>
              </div>

            </div>
          </div>

          {/* Barcode / QR Signatory verification blocks */}
          <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50 p-5 rounded-xl border border-slate-200 gap-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-slate-950 text-white rounded-lg">
                <QrCode className="h-10 w-10 sm:h-12 sm:w-12 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h5 className="font-semibold text-xs text-slate-800">Dossier Integrity QR Verification</h5>
                <p className="text-[10px] text-slate-500 leading-normal max-w-sm">
                  Scanning this releases verified metadata: <span className="font-semibold">{profile.fullName || "TBD"}</span> ({profile.matricNumber || "TBD"}). Encapsulating cryptographically proofed receipts count.
                </p>
              </div>
            </div>

            <div className="text-center sm:text-right space-y-1 sm:border-l border-slate-200 sm:pl-6 min-w-[150px]">
              <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                overallDossierCleared ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"
              }`}>
                {overallDossierCleared ? "RELEASE RECONCILED" : "UNRELEASED"}
              </span>
              <p className="font-mono text-[9px] text-slate-400">ID: CLEAR-{profile.matricNumber?.replace("/", "-") || "TBD"}</p>
            </div>
          </div>

          {/* Institutional Signature Blocks */}
          <div className="grid grid-cols-2 gap-x-8 pt-10 border-t-2 border-slate-850 text-center font-serif text-xs md:text-sm">
            <div className="space-y-4">
              <div className="h-12 flex justify-center items-end italic font-bold font-sans text-rose-500/20 text-xs">
                {overallDossierCleared ? "✓ APPROVED_DEPT_HOD_DESK" : ""}
              </div>
              <div className="border-t border-slate-400 pt-1">
                <p className="font-semibold text-slate-800">Head of Department</p>
                <p className="text-[10px] text-slate-400 italic">Faculty Endorsed Seal</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="h-12 flex justify-center items-end italic font-bold font-sans text-emerald-600/30 text-xs">
                {overallDossierCleared ? "✓ VERIFIED_BURSAR_DESK" : ""}
              </div>
              <div className="border-t border-slate-400 pt-1">
                <p className="font-semibold text-slate-800">University Bursar / Finance Officer</p>
                <p className="text-[10px] text-slate-400 italic">Treasury Clearance Bureau</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
