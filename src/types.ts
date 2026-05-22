/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum PaymentCategory {
  SCHOOL_FEES = "School Fees",
  FACULTY_DUE = "Faculty Fee",
  DEPARTMENT_DUE = "Department Dues",
  NACOSS_PAYMENT = "NACOSS Association Fee",
  MEDICAL_DUES = "Medical Dues",
  EXAM_FEES = "Exam & Practical Fees",
  HOSTEL_FEES = "Hostel & Accommodation",
  MISCELLANEOUS = "Other University Charges"
}

export type PaymentStatus = "unpaid" | "pending_receipt" | "fully_paid";

export interface PaymentRecord {
  id: string;
  name: string;
  category: PaymentCategory;
  amountPaid: number;
  amountDue: number;
  status: PaymentStatus;
  academicYear: number; // 1, 2, 3, 4, 5
  datePaid?: string;
  receiptId?: string;
  receiptFileName?: string;
  receiptFileData?: string; // base64 string
  notes?: string;
}

export interface StudentProfile {
  fullName: string;
  matricNumber: string;
  email: string;
  department: string;
  faculty: string;
  durationYears: number; // 4 or 5 years
  currentYear: number; // 1 to 5
  graduationYear: string;
}

export interface ClearanceStep {
  id: string;
  name: string;
  office: string;
  description: string;
  status: "not_started" | "in_progress" | "cleared";
  requiredCategory: PaymentCategory[];
  notes?: string;
}
