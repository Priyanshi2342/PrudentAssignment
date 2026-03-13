"use client";

import React from "react";

interface HeroBannerProps {
  totalPatients: number;
}

/**
 * HeroBanner - The blue gradient strip at the top of the page.
 * Shows "Patient Directory" title and total patient count.
 */
export default function HeroBanner({ totalPatients }: HeroBannerProps) {
  return (
    <div className="relative w-full bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4 overflow-hidden">
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-3xl font-bold text-white">Patient Directory</h1>
        <p className="text-blue-100 mt-1 text-sm">
          {totalPatients.toLocaleString()} Patients Found
        </p>
      </div>
    </div>
  );
}
