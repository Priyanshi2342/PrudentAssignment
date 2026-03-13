"use client";

import React from "react";
import { Patient } from "@/types/patient";
import PatientCard from "./PatientCard";

interface PatientGridProps {
  patients: Patient[];
  isLoading: boolean;
}


export default function PatientGrid({ patients, isLoading }: PatientGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-4 gap-4 p-6">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="bg-white border border-gray-100 p-4 flex flex-col gap-3 animate-pulse"
          >
            {/* Avatar + name skeleton */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200" />
              <div className="flex flex-col gap-1 flex-1">
                <div className="h-3 bg-gray-200 w-3/4" />
                <div className="h-2 bg-gray-100 w-1/2" />
              </div>
            </div>
            {/* Issue badge skeleton */}
            <div className="h-6 bg-gray-100 w-1/2" />
            {/* Contact rows skeleton */}
            <div className="h-px bg-gray-50" />
            <div className="flex flex-col gap-2">
              <div className="h-2 bg-gray-100 w-full" />
              <div className="h-2 bg-gray-100 w-3/4" />
              <div className="h-2 bg-gray-100 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <svg
          className="w-16 h-16 mb-4 text-gray-200"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="text-lg font-medium">No patients found</p>
        <p className="text-sm mt-1">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-4 p-6">
      {patients.map((patient) => (
        <PatientCard key={patient.patient_id} patient={patient} />
      ))}
    </div>
  );
}
