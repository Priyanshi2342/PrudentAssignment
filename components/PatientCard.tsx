"use client";

import React, { useState } from "react";
import { Patient } from "@/types/patient";

interface PatientCardProps {
  patient: Patient;
}

// Map medical issues to Tailwind color classes for the badge
const issueColors: Record<string, string> = {
  fever: "bg-red-100 text-red-600 border-red-200",
  headache: "bg-orange-100 text-orange-600 border-orange-200",
  "sore throat": "bg-yellow-100 text-yellow-600 border-yellow-200",
  "sprained ankle": "bg-green-100 text-green-600 border-green-200",
  rash: "bg-pink-100 text-pink-600 border-pink-200",
  "allergic reaction": "bg-purple-100 text-purple-600 border-purple-200",
  "ear infection": "bg-teal-100 text-teal-600 border-teal-200",
  sinusitis: "bg-gray-100 text-gray-600 border-gray-300",
  "stomach ache": "bg-amber-100 text-amber-600 border-amber-200",
  "broken arm": "bg-blue-100 text-blue-600 border-blue-200",
};

function getIssueColor(issue: string): string {
  return issueColors[issue.toLowerCase()] ?? "bg-gray-100 text-gray-600 border-gray-300";
}

// Format patient ID with zero-padding to 4 digits
function formatId(id: number): string {
  return `ID-${String(id).padStart(4, "0")}`;
}


export default function PatientCard({ patient }: PatientCardProps) {
  const [imgError, setImgError] = useState(false);
  const contact = patient.contact[0];
  const issueColorClass = getIssueColor(patient.medical_issue);

  // Generate initials for avatar fallback
  const initials = patient.patient_name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();


  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 p-4 flex flex-col gap-3">
      {/* Top row: avatar + name/id + age badge */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center shrink-0 border-2 border-blue-50">
            {patient.photo_url && !imgError ? (
              <img
                src={patient.photo_url}
                alt={patient.patient_name}
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="text-sm font-semibold text-blue-500">{initials}</span>
            )}
          </div>

          {/* Name + ID */}
          <div>
            <p
              className="font-semibold text-gray-800 text-sm leading-tight truncate max-w-[120px]"
              title={patient.patient_name}
            >
              {patient.patient_name}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{formatId(patient.patient_id)}</p>
          </div>
        </div>

        {/* Age badge */}
        <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full shrink-0">
          Age {patient.age}
        </span>
      </div>

      {/* Medical issue badge */}
      <div>
        <span
          className={`inline-block border rounded-md px-3 py-1 text-xs font-semibold capitalize ${issueColorClass}`}
        >
          {patient.medical_issue}
        </span>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-50" />

      {/* Contact details */}
      <div className="flex flex-col gap-2">
        {/* Address */}
        <div className="flex items-start gap-2">
          <svg className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className={`text-xs leading-tight ${contact?.address ? "text-gray-600" : "text-red-400 font-medium"}`}>
            {contact?.address ?? "N/A"}
          </span>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-2">
          <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span className={`text-xs ${contact?.number ? "text-gray-600" : "text-red-400 font-medium"}`}>
            {contact?.number ?? "N/A"}
          </span>
        </div>

        {/* Email */}
        <div className="flex items-center gap-2">
          <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span
            className={`text-xs truncate max-w-[160px] ${contact?.email ? "text-gray-600" : "text-red-400 font-medium"}`}
            title={contact?.email ?? "N/A"}
          >
            {contact?.email ?? "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
}
