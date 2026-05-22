/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { CLEARANCE_FAQS } from "../constants";
import { BookOpen, AlertTriangle, ShieldCheck, ArrowRight, Check, X, HelpCircle, GraduationCap } from "lucide-react";

export default function EducationalResources() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Quiz States
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Predefined quiz questions
  const quizQuestions = [
    {
      question: "You lost your original 100 Level (Freshman) departmental paper receipt, but the site ledger is now archived. What is the safest course of recovery?",
      options: [
        "Ignore the issue because you are in final year and old fees do not matter.",
        "Request a certified bank statement from your bank showing the direct transfer to the department account and get it certified by the bursary.",
        "Tell the HOD you are exempt from Year 1 payments.",
        "Wait until the final day of clearance and hope they forget to ask."
      ],
      correct: 1,
      explanation: "Bursaries and department officers will accept certified bank statement logs of transaction dates if paper ledger receipts are missing. Do this early to avoid delays!"
    },
    {
      question: "Is paying central university school fees on your portal sufficient to earn Faculty-level clearance?",
      options: [
        "Yes, university tuition covers all departmental and association fees.",
        "No. Faculty and Departmental associations operate fully separate accounts and physical offices. You must pay and clear dues at each individual desk.",
        "No, but departmental officers can waive faculty fees.",
        "Yes, as long as you have a Matriculation card."
      ],
      correct: 1,
      explanation: "Always remember: central tuition is separate from faculty association and departmental (e.g., NACOSS) dues. Both represent independent accounts and require separate physical sign-offs on your sheet."
    },
    {
      question: "What is the best digital strategy to ensure a hassle-free graduation clearance?",
      options: [
        "Delete banking apps to avoid looking at total spent.",
        "Trust the live university database 100% to never crash or wipe history.",
        "Build a digital binder by uploading every payment invoice or receipt image representing Year 1 to Year 4 to a cloud backup and tracking them on a checklist.",
        "Store all hardcopy paper receipts loose in your hostel drawer without backup."
      ],
      correct: 2,
      explanation: "Having base64 or PDF copies stored in a cloud backup (or systematically tracked in a dues manager like this) saves hundreds of students from repays due to lost paper slips from 4 years prior."
    }
  ];

  const handleAnswerSelect = (qIdx: number, oIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [qIdx]: oIdx
    });
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    quizQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setQuizScore(null);
    setQuizSubmitted(false);
  };

  const commonMistakes = [
    {
      title: "Discarding Year 1 Association Receipts",
      desc: "Freshmen often assume Year 1 dues are irrelevant by final year. Clearance boards check records from Year 1 to graduation."
    },
    {
      title: "Clinic Registration Neglect",
      desc: "Failing to complete medical center physical exams in Year 1 blocks medical clearance in Year 4/5. You must show medical registration cards."
    },
    {
      title: "Misinformed Remita/Portal Payments",
      desc: "Generating payment pins without saving downloaded receipt PDFs. Always download and archive transaction confirmations immediately."
    },
    {
      title: "Assuming Grades override Finance Audits",
      desc: "Outstanding ₦1,000 sports levies or library book penances will hold back a First Class student's Senate approval dossier."
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* FAQ Accordion and Mistakes (Left - 2cols) */}
      <div className="space-y-6 lg:col-span-2">
        
        {/* FAQs */}
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6">
          <h2 className="text-base font-display font-semibold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-3 mb-4">
            <BookOpen className="h-5 w-5 text-indigo-600" />
            Clearance & Dues Educational FAQ Guide
          </h2>

          <div id="faq-accordion-container" className="space-y-3">
            {CLEARANCE_FAQS.map((faq, idx) => {
              const isOpen = expandedFaq === idx;
              return (
                <div key={idx} className="border border-slate-200/60 rounded-xl overflow-hidden transition-all">
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-3.5 bg-slate-50 hover:bg-slate-100/50 flex justify-between items-center transition-all cursor-pointer font-medium text-slate-700 text-sm"
                  >
                    <span>{faq.question}</span>
                    <span className="text-slate-400 font-bold ml-4">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 py-4 bg-white border-t border-slate-200/60 text-xs text-slate-500 leading-relaxed font-normal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mistakes */}
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 space-y-4">
          <h2 className="text-sm font-display font-semibold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Top 4 Finance Clearance Mistakes Students Make
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {commonMistakes.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-amber-50/20 border border-amber-100/30 flex items-start gap-3">
                <span className="h-5 w-5 rounded-full bg-amber-100 text-amber-800 text-2xs font-bold font-sans flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="space-y-1">
                  <h4 className="font-semibold text-slate-800 text-xs">{m.title}</h4>
                  <p className="text-slate-500 text-2xs leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Dues Audit IQ Test (Right - 1col) */}
      <div className="bg-white rounded-2xl border border-slate-200/60 p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-display font-semibold text-slate-800 flex items-center gap-1.5">
              <GraduationCap className="h-5 w-5 text-indigo-600" />
              Clearance IQ Quizzer
            </h2>
            <p className="text-3xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">
              Prepare for HOD and Bursary Audits
            </p>
          </div>

          <div className="space-y-6">
            {quizQuestions.map((q, qIdx) => (
              <div key={qIdx} className="space-y-2">
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  Q{qIdx + 1}: {q.question}
                </p>
                
                <div className="space-y-1.5">
                  {q.options.map((option, oIdx) => {
                    const isSelected = selectedAnswers[qIdx] === oIdx;
                    const isCorrect = q.correct === oIdx;
                    
                    let optionStyle = "bg-slate-50 text-slate-650 border-slate-200 hover:bg-slate-100/70";
                    if (isSelected) {
                      optionStyle = "bg-slate-900 border-slate-900 text-white font-medium";
                    }
                    if (quizSubmitted) {
                      if (isCorrect) {
                        optionStyle = "bg-emerald-100 border-emerald-300 text-emerald-800 font-bold";
                      } else if (isSelected) {
                        optionStyle = "bg-rose-100 border-rose-300 text-rose-800 font-semibold";
                      } else {
                        optionStyle = "bg-slate-50/50 text-slate-400 border-slate-100";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handleAnswerSelect(qIdx, oIdx)}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all text-3xs font-medium cursor-pointer flex justify-between items-center gap-2 ${optionStyle}`}
                      >
                        <span>{option}</span>
                        {quizSubmitted && isCorrect && <Check className="h-3 w-3 text-emerald-700 shrink-0" />}
                        {quizSubmitted && isSelected && !isCorrect && <X className="h-3 w-3 text-rose-700 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <p className="text-[10px] text-slate-500 leading-relaxed italic bg-slate-50 p-2.5 rounded-lg border border-slate-200/60 font-normal">
                    💡 {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Grade summary or submitting section */}
        <div className="pt-6 border-t border-slate-100 mt-6 space-y-3">
          {!quizSubmitted ? (
            <button
              id="submit-quiz-btn"
              onClick={handleSubmitQuiz}
              disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
              className={`w-full py-2.5 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-all ${
                Object.keys(selectedAnswers).length < quizQuestions.length
                  ? "bg-slate-105 border border-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
              }`}
            >
              Grade My Clearance IQ
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <div className="space-y-3 text-center">
              <div className="p-3 bg-slate-900 text-white rounded-xl">
                <p className="text-4xs font-bold uppercase tracking-widest text-indigo-400">Your Grade standing</p>
                <p className="text-lg font-bold">
                  {quizScore} / {quizQuestions.length} Correct ({Math.round((quizScore! / quizQuestions.length) * 100)}%)
                </p>
              </div>
              <button
                onClick={handleResetQuiz}
                className="w-full text-2xs text-slate-500 hover:text-slate-800 font-bold transition-all cursor-pointer"
              >
                Reset & Retake Test
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
