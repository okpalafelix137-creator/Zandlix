/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { StudentProfile as IStudentProfile } from "../types";
import { User, Mail, GraduationCap, Building2, Calendar, ShieldCheck, Edit3, Save } from "lucide-react";

interface StudentProfileProps {
  profile: IStudentProfile;
  onSave: (updated: IStudentProfile) => void;
  isEditingInitially?: boolean;
}

export default function StudentProfile({ profile, onSave, isEditingInitially = false }: StudentProfileProps) {
  const [isEditing, setIsEditing] = useState(isEditingInitially);
  const [formData, setFormData] = useState<IStudentProfile>({ ...profile });
  const [showWarning, setShowWarning] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.matricNumber || !formData.department) {
      alert("Please fill in key details (Name, Matric No, Department)");
      return;
    }
    onSave(formData);
    setIsEditing(false);
  };

  const handleDurationChange = (val: number) => {
    if (val !== profile.durationYears) {
      setShowWarning(true);
    } else {
      setShowWarning(false);
    }
    setFormData({ ...formData, durationYears: val });
  };

  // Pre-configured options for local flavor
  const departments = [
    "Computer Science",
    "Cyber Security",
    "Software Engineering",
    "Information Technology",
    "Civil Engineering",
    "Mechanical Engineering",
    "Electrical & Electronics Engineering",
    "Microbiology",
    "Biochemistry",
    "Economics",
    "Business Administration"
  ];

  const faculties = [
    "Physical Sciences",
    "Computing & Information Technology",
    "Engineering & Technology",
    "Life Sciences",
    "Social Sciences",
    "Management Sciences"
  ];

  if (isEditing) {
    return (
      <div id="profile-edit-container" className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 max-w-2xl mx-auto transition-all duration-300">
        <h2 id="profile-setup-title" className="text-2xl font-display font-semibold text-slate-800 flex items-center gap-2 mb-2">
          <GraduationCap className="h-6 w-6 text-indigo-600" />
          Student Academic Profile Setup
        </h2>
        <p className="text-slate-500 text-sm mb-6">
          Provide your official details. This matches payments, records receipts, and constructs your final year graduation clearance dossier.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Full Name (Official)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Adegoke Emmanuel"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-sm font-medium"
                />
              </div>
            </div>

            {/* Matric Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Matriculation Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 font-mono text-xs">#</span>
                <input
                  type="text"
                  required
                  value={formData.matricNumber}
                  onChange={(e) => setFormData({ ...formData, matricNumber: e.target.value })}
                  placeholder="e.g. CSC/2022/045"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-sm font-semibold tracking-wider font-mono"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">University Institutional Email</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. emmanuel.ad@student.edu.ng"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-sm font-medium"
                />
              </div>
            </div>

            {/* Graduation Year */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Graduation / Clearance Year</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Calendar className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  required
                  value={formData.graduationYear}
                  onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                  placeholder="e.g. 2026"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-sm font-medium"
                />
              </div>
            </div>

            {/* Course Duration */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Course Duration</label>
              <select
                value={formData.durationYears}
                onChange={(e) => handleDurationChange(parseInt(e.target.value))}
                className="w-full px-3 py-2.5 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-sm font-medium cursor-pointer"
              >
                <option value={4}>4 Years (Standard Sciences / Humanities)</option>
                <option value={5}>5 Years (Engineering / Agriculture / Tech)</option>
              </select>
            </div>

            {/* Current Academic Year */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Current Academic Stage</label>
              <select
                value={formData.currentYear}
                onChange={(e) => setFormData({ ...formData, currentYear: parseInt(e.target.value) })}
                className="w-full px-3 py-2.5 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-sm font-medium cursor-pointer"
              >
                {Array.from({ length: formData.durationYears }, (_, i) => i + 1).map((yr) => (
                  <option key={yr} value={yr}>
                    Year {yr} ({yr}00 Level)
                  </option>
                ))}
              </select>
            </div>

            {/* Department */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Department</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Building2 className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  list="dept-list"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="e.g. Computer Science"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-sm font-medium"
                />
                <datalist id="dept-list">
                  {departments.map((d) => <option key={d} value={d} />)}
                </datalist>
              </div>
            </div>

            {/* Faculty */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Faculty</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  list="faculty-list"
                  value={formData.faculty}
                  onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                  placeholder="e.g. Computing & IT"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-sm font-medium"
                />
                <datalist id="faculty-list">
                  {faculties.map((f) => <option key={f} value={f} />)}
                </datalist>
              </div>
            </div>
          </div>

          {showWarning && (
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-800 text-xs flex gap-2">
              <span className="font-bold flex-shrink-0">⚠️ Notice:</span>
              <span>
                Changing degree duration resets your default ledger to the standard payment template for the new {formData.durationYears}-year configuration. Your existing payments will be structured accordingly.
              </span>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200/60">
            {profile.fullName && (
              <button
                type="button"
                onClick={() => {
                  setFormData({ ...profile });
                  setIsEditing(false);
                }}
                className="px-5 py-2 rounded-xl text-slate-500 hover:bg-slate-50 border border-slate-200 transition-all font-medium text-sm cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              id="save-profile-btn"
              type="submit"
              className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm flex items-center gap-1.5 shadow-sm shadow-indigo-600/10 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Save Academic Profile
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div id="student-profile-widget" className="bg-white rounded-2xl shadow-xs border border-slate-200/60 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:shadow-sm transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="p-3.5 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100/30 flex-shrink-0">
          <GraduationCap className="h-8 w-8" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl font-display font-semibold text-slate-800">{profile.fullName || "Student Profile"}</h1>
            <span className="px-2.5 py-0.5 bg-indigo-50 border border-indigo-100/50 text-indigo-700 text-2xs font-bold tracking-wide uppercase rounded-full">
              {profile.currentYear}00 L - Year {profile.currentYear}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-1 gap-x-6 text-sm">
            <p className="text-slate-500 font-medium">
              Matric No: <span className="font-semibold text-slate-700 font-mono tracking-wide">{profile.matricNumber}</span>
            </p>
            <p className="text-slate-500 font-medium whitespace-nowrap">
              Dept: <span className="font-semibold text-slate-700">{profile.department}</span>
            </p>
            <p className="text-slate-500 font-medium">
              Faculty: <span className="font-semibold text-slate-700">{profile.faculty}</span>
            </p>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            Contact: {profile.email} • Target Graduation: <span className="text-indigo-700 font-semibold">{profile.graduationYear}</span> ({profile.durationYears} Years)
          </p>
        </div>
      </div>
      
      <button
        id="edit-profile-action"
        onClick={() => setIsEditing(true)}
        className="px-4 py-2 text-sm font-semibold border border-slate-200 hover:bg-slate-50 hover:text-indigo-700 rounded-xl text-slate-600 flex items-center gap-1.5 transition-all self-stretch md:self-auto justify-center cursor-pointer"
      >
        <Edit3 className="h-4 w-4" />
        Correction/Edit
      </button>
    </div>
  );
}
