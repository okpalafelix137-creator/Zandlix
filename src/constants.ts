/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PaymentCategory, PaymentRecord, ClearanceStep, StudentProfile } from "./types";

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  fullName: "Adegoke Emmanuel",
  matricNumber: "CSC/2022/045",
  email: "emmanuel.adegoke@student.edu.ng",
  department: "Computer Science",
  faculty: "Physical Sciences",
  durationYears: 4,
  currentYear: 4,
  graduationYear: "2026",
};

export const DEFAULT_CLEARANCE_STEPS: ClearanceStep[] = [
  {
    id: "step_dept",
    name: "Departmental Clearance",
    office: "HOD office / Department Exam Officer",
    description: "Verify Departmental dues, NACOSS association dues, project approval, and final results clearance.",
    status: "not_started",
    requiredCategory: [PaymentCategory.DEPARTMENT_DUE, PaymentCategory.NACOSS_PAYMENT],
  },
  {
    id: "step_faculty",
    name: "Faculty Clearance",
    office: "Faculty Officer's Desk",
    description: "Audit all Faculty Association dues from Year 1 to final year. Verification of original admission letters.",
    status: "not_started",
    requiredCategory: [PaymentCategory.FACULTY_DUE],
  },
  {
    id: "step_bursary",
    name: "Bursary & Finance Audit",
    office: "University Bursar / Finance Division",
    description: "Comprehensive review of all semester school fees receipts, transaction logs, and portal clearance.",
    status: "not_started",
    requiredCategory: [PaymentCategory.SCHOOL_FEES],
  },
  {
    id: "step_medical",
    name: "Medical Clearance Center",
    office: "University Health Services Unit",
    description: "Verification of initial student medical registration from freshman year, and payment of final clearance health dues.",
    status: "not_started",
    requiredCategory: [PaymentCategory.MEDICAL_DUES],
  },
  {
    id: "step_library",
    name: "Library Clearance",
    office: "University Main Library (Archives)",
    description: "Confirm absence of outstanding book loan debts or penalties, and return of library borrower tags.",
    status: "not_started",
    requiredCategory: [PaymentCategory.MISCELLANEOUS],
  },
  {
    id: "step_sports",
    name: "Sports & Recreation Clearance",
    office: "Directorate of Sports",
    description: "Verification of participation/return of athletic gear and general sports tax compliance.",
    status: "not_started",
    requiredCategory: [PaymentCategory.MISCELLANEOUS],
  },
  {
    id: "step_stud_affairs",
    name: "Student Affairs Clearance",
    office: "Dean of Student Affairs Office",
    description: "Sanction screening, hostel clearance (if applicable), and final issuance of national mobilization certificates (NYSC list).",
    status: "not_started",
    requiredCategory: [PaymentCategory.HOSTEL_FEES, PaymentCategory.MISCELLANEOUS],
  }
];

export function getInitialPayments(durationYears: number): PaymentRecord[] {
  const records: PaymentRecord[] = [];
  
  // Year 1 (Level 100)
  records.push(
    {
      id: "y1_school_fees",
      name: "100 Level School Fees (Tuition)",
      category: PaymentCategory.SCHOOL_FEES,
      amountPaid: 0,
      amountDue: 65000,
      status: "unpaid",
      academicYear: 1,
    },
    {
      id: "y1_faculty_due",
      name: "100 Level Faculty Association Dues",
      category: PaymentCategory.FACULTY_DUE,
      amountPaid: 0,
      amountDue: 3500,
      status: "unpaid",
      academicYear: 1,
    },
    {
      id: "y1_dept_due",
      name: "100 Level Departmental Levy",
      category: PaymentCategory.DEPARTMENT_DUE,
      amountPaid: 0,
      amountDue: 4000,
      status: "unpaid",
      academicYear: 1,
    },
    {
      id: "y1_nacoss",
      name: "100 Level NACOSS National & Local Dues",
      category: PaymentCategory.NACOSS_PAYMENT,
      amountPaid: 0,
      amountDue: 2500,
      status: "unpaid",
      academicYear: 1,
    },
    {
      id: "y1_medical",
      name: "Freshman Medical Screening & Clinic Setup",
      category: PaymentCategory.MEDICAL_DUES,
      amountPaid: 0,
      amountDue: 5000,
      status: "unpaid",
      academicYear: 1,
    },
    {
      id: "y1_misc",
      name: "Student ID Card & Portal Registration Charge",
      category: PaymentCategory.MISCELLANEOUS,
      amountPaid: 0,
      amountDue: 3000,
      status: "unpaid",
      academicYear: 1,
    }
  );

  // Year 2 (Level 200)
  records.push(
    {
      id: "y2_school_fees",
      name: "200 Level School Fees (Tuition)",
      category: PaymentCategory.SCHOOL_FEES,
      amountPaid: 0,
      amountDue: 55000,
      status: "unpaid",
      academicYear: 2,
    },
    {
      id: "y2_faculty_due",
      name: "200 Level Faculty Annual Dues",
      category: PaymentCategory.FACULTY_DUE,
      amountPaid: 0,
      amountDue: 3000,
      status: "unpaid",
      academicYear: 2,
    },
    {
      id: "y2_dept_due",
      name: "200 Level Departmental Dues",
      category: PaymentCategory.DEPARTMENT_DUE,
      amountPaid: 0,
      amountDue: 3500,
      status: "unpaid",
      academicYear: 2,
    },
    {
      id: "y2_nacoss",
      name: "200 Level NACOSS Annual Subscription",
      category: PaymentCategory.NACOSS_PAYMENT,
      amountPaid: 0,
      amountDue: 2000,
      status: "unpaid",
      academicYear: 2,
    },
    {
      id: "y2_hostel",
      name: "University Hostel Accommodation Charge",
      category: PaymentCategory.HOSTEL_FEES,
      amountPaid: 0,
      amountDue: 15000,
      status: "unpaid",
      academicYear: 2,
    }
  );

  // Year 3 (Level 300)
  records.push(
    {
      id: "y3_school_fees",
      name: "300 Level School Fees (Tuition)",
      category: PaymentCategory.SCHOOL_FEES,
      amountPaid: 0,
      amountDue: 55000,
      status: "unpaid",
      academicYear: 3,
    },
    {
      id: "y3_faculty_due",
      name: "300 Level Faculty Annual Dues",
      category: PaymentCategory.FACULTY_DUE,
      amountPaid: 0,
      amountDue: 3000,
      status: "unpaid",
      academicYear: 3,
    },
    {
      id: "y3_dept_due",
      name: "300 Level Departmental Dues",
      category: PaymentCategory.DEPARTMENT_DUE,
      amountPaid: 0,
      amountDue: 3500,
      status: "unpaid",
      academicYear: 3,
    },
    {
      id: "y3_nacoss",
      name: "300 Level NACOSS Annual Subscription",
      category: PaymentCategory.NACOSS_PAYMENT,
      amountPaid: 0,
      amountDue: 2000,
      status: "unpaid",
      academicYear: 3,
    },
    {
      id: "y3_siwes",
      name: "SIWES Logbook, Placement & Academic Assessment Fees",
      category: PaymentCategory.MISCELLANEOUS,
      amountPaid: 0,
      amountDue: 4500,
      status: "unpaid",
      academicYear: 3,
    }
  );

  // Year 4 / Year 5 depending on course length
  if (durationYears === 4) {
    // Year 4 is final year
    records.push(
      {
        id: "y4_school_fees",
        name: "400 Level (Final Year) School Fees",
        category: PaymentCategory.SCHOOL_FEES,
        amountPaid: 0,
        amountDue: 60000,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_faculty_due",
        name: "400 Level Faculty Graduation Levy",
        category: PaymentCategory.FACULTY_DUE,
        amountPaid: 0,
        amountDue: 4500,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_dept_due",
        name: "400 Level Departmental Graduation Levy",
        category: PaymentCategory.DEPARTMENT_DUE,
        amountPaid: 0,
        amountDue: 5000,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_nacoss",
        name: "400 Level NACOSS Capstone & Graduation Due",
        category: PaymentCategory.NACOSS_PAYMENT,
        amountPaid: 0,
        amountDue: 3000,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_project",
        name: "Final Year Project Defense Panel & Binding Fees",
        category: PaymentCategory.MISCELLANEOUS,
        amountPaid: 0,
        amountDue: 10000,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_alumni",
        name: "University Alumni Association Levy",
        category: PaymentCategory.MISCELLANEOUS,
        amountPaid: 0,
        amountDue: 5000,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_medical",
        name: "Final Year Medical Clearance Certification",
        category: PaymentCategory.MEDICAL_DUES,
        amountPaid: 0,
        amountDue: 2000,
        status: "unpaid",
        academicYear: 4,
      }
    );
  } else {
    // 5-Year Course
    // Year 4 is level 400 (SIWES IT / Professional Year)
    records.push(
      {
        id: "y4_school_fees",
        name: "400 Level Semester Tuition & IT Dues",
        category: PaymentCategory.SCHOOL_FEES,
        amountPaid: 0,
        amountDue: 45000,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_faculty_due",
        name: "400 Level Faculty Annual Dues",
        category: PaymentCategory.FACULTY_DUE,
        amountPaid: 0,
        amountDue: 3000,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_dept_due",
        name: "400 Level Departmental Assessment Dues",
        category: PaymentCategory.DEPARTMENT_DUE,
        amountPaid: 0,
        amountDue: 3500,
        status: "unpaid",
        academicYear: 4,
      },
      {
        id: "y4_nacoss",
        name: "400 Level NACOSS Annual Dues",
        category: PaymentCategory.NACOSS_PAYMENT,
        amountPaid: 0,
        amountDue: 2000,
        status: "unpaid",
        academicYear: 4,
      }
    );

    // Year 5 is Level 500 (Final Year)
    records.push(
      {
        id: "y5_school_fees",
        name: "500 Level (Final Year) School Fees",
        category: PaymentCategory.SCHOOL_FEES,
        amountPaid: 0,
        amountDue: 60000,
        status: "unpaid",
        academicYear: 5,
      },
      {
        id: "y5_faculty_due",
        name: "500 Level Faculty Graduation Levy",
        category: PaymentCategory.FACULTY_DUE,
        amountPaid: 0,
        amountDue: 4500,
        status: "unpaid",
        academicYear: 5,
      },
      {
        id: "y5_dept_due",
        name: "500 Level Departmental Graduation Levy",
        category: PaymentCategory.DEPARTMENT_DUE,
        amountPaid: 0,
        amountDue: 5000,
        status: "unpaid",
        academicYear: 5,
      },
      {
        id: "y5_nacoss",
        name: "500 Level NACOSS Capstone & Graduation Due",
        category: PaymentCategory.NACOSS_PAYMENT,
        amountPaid: 0,
        amountDue: 3000,
        status: "unpaid",
        academicYear: 5,
      },
      {
        id: "y5_project",
        name: "Final Year Capstone Project Panel & Binding Fees",
        category: PaymentCategory.MISCELLANEOUS,
        amountPaid: 0,
        amountDue: 10000,
        status: "unpaid",
        academicYear: 5,
      },
      {
        id: "y5_alumni",
        name: "University Alumni Association Enrollment Levy",
        category: PaymentCategory.MISCELLANEOUS,
        amountPaid: 0,
        amountDue: 5000,
        status: "unpaid",
        academicYear: 5,
      },
      {
        id: "y5_medical",
        name: "Final Year Medical Clearance Certification",
        category: PaymentCategory.MEDICAL_DUES,
        amountPaid: 0,
        amountDue: 2000,
        status: "unpaid",
        academicYear: 5,
      }
    );
  }

  return records;
}

export const CLEARANCE_FAQS = [
  {
    question: "Why must I preserve physical receipts from my 100 Level (Year 1)?",
    answer: "Most African and regional universities run decentralized clearance checks. At graduation, the Faculty Officer and Department Exams Officer will require physical proof or certified bank printouts of old dues (like your Year 1 NACOSS or Faculty prospectus dues) to cross-reference with old rosters. Losing a ₦2,000 receipt could force you to re-pay the entire fee with penalty arrears at Year 4."
  },
  {
    question: "What is NACOSS and who must pay it?",
    answer: "NACOSS is the National Association of Computer Science Students (and corresponding associations for other disciplines). Every student registered in Computer Science, Information Technology, or Software Engineering is automatically a member and is required to settle annual dues. This is strictly checked at the HOD clearance audit."
  },
  {
    question: "My university portal shows 'Paid' but I have no receipt, is that okay?",
    answer: "Portal states can sometimes experience synchronization glitches during system updates. It is highly recommended to screenshot, download the PDF invoice, or print out physical transaction logs as backups, rather than counting solely on a live portal database, which might be offline during graduation clearance audits."
  },
  {
    question: "Are departmental dues different from faculty dues?",
    answer: "Yes. Your Department (e.g. Computer Science) handles your direct discipline, while the Faculty (e.g. Science / Technology) sits above the department. Both operate fully separate accounts, budgets, and physical offices. You must clear dues for BOTH offices independently."
  },
  {
    question: "What is the best way to secure my records on this platform?",
    answer: "This application stores your ledger locally in your browser's persistent database. You can also export your full Ledger Ledger as an official digital copy (CSV or print-ready PDF pack) to back it up on Google Drive or print as physical copies for your personal clearance binder."
  }
];

export const RECEIPT_TEMPLATES = [
  { id: "official_bursary", name: "University Bursary Official E-Receipt" },
  { id: "faculty_stamp", name: "Faculty Association Stamped Paper Slip" },
  { id: "dept_invoice", name: "Department Receipt and Remita Slip" },
  { id: "bank_teller", name: "Physical Bank Teller / Direct Deposit Stamp" },
];
