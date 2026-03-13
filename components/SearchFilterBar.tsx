"use client";

import React, { useState, useRef, useEffect } from "react";

// All unique medical issues from the data — used for filter chips
export const MEDICAL_ISSUES = [
  "fever",
  "headache",
  "sore throat",
  "sprained ankle",
  "rash",
  "allergic reaction",
  "ear infection",
  "sinusitis",
  "stomach ache",
  "broken arm",
];

interface SearchFilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  selectedIssues: string[];
  onIssueToggle: (issue: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  sortOrder: string;
  onSortOrderChange: (value: string) => void;
  activeFilterCount: number;
}

/**
 * SearchFilterBar — contains:
 * - Search input with debouncing (debounce handled by parent via useDebounce)
 * - Filter icon + active filter count badge
 * - Sort dropdowns (Sort By field + Sort Order)
 * - Selected filter chips (removable tags)
 */
export default function SearchFilterBar({
  searchValue,
  onSearchChange,
  selectedIssues,
  onIssueToggle,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  activeFilterCount,
}: SearchFilterBarProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close filter dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-3 px-6 py-4 bg-white border-b border-gray-100">
      {/* Row 1: Search bar + Sort controls */}
      <div className="flex items-center gap-4">
        {/* Search Input */}
        <div className="flex-1 flex items-center border border-gray-200 rounded-sm px-3 py-2 bg-white shadow-sm focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          {/* Search icon */}
          <svg
            className="w-4 h-4 text-blue-400 mr-2 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="flex-1 outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent"
          />
          {/* Filter icon with badge */}
          <div className="relative" ref={filterRef}>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="ml-2 relative flex items-center text-blue-500 hover:text-blue-700 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 4h18M7 12h10M11 20h2"
                />
              </svg>
              {activeFilterCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] w-4 h-4 flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>
            {isFilterOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10 py-1 max-h-60 overflow-y-auto">
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Filter by Issue
                </div>
                {MEDICAL_ISSUES.map(issue => (
                  <label key={issue} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer capitalize">
                    <input
                      type="checkbox"
                      checked={selectedIssues.includes(issue)}
                      onChange={() => onIssueToggle(issue)}
                      className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    {issue}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-sm font-medium text-gray-600">Sort by:</span>

          {/* Sort Field */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="appearance-none border border-gray-200 rounded-sm px-3 py-2 pr-8 text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:border-blue-400 cursor-pointer"
            >
              <option value="patient_name">Name</option>
              <option value="age">Age</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
              {sortOrder === "asc" ? "↑" : "↓"}
            </span>
          </div>

          {/* Sort Order */}
          <div className="relative">
            <select
              value={sortOrder}
              onChange={(e) => onSortOrderChange(e.target.value)}
              className="appearance-none border border-gray-200 rounded-sm px-3 py-2 pr-8 text-sm text-gray-700 bg-white shadow-sm focus:outline-none focus:border-blue-400 cursor-pointer"
            >
              <option value="asc">A → Z / Low → High</option>
              <option value="desc">Z → A / High → Low</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
              ↕
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: Active filter chips */}
      {selectedIssues.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedIssues.map((issue) => (
            <button
              key={issue}
              onClick={() => onIssueToggle(issue)}
              className="flex items-center gap-1 border border-gray-300 rounded-sm px-3 py-1 text-sm text-gray-700 bg-white hover:bg-gray-50 transition-colors capitalize"
            >
              {issue}
              <span className="ml-1 text-gray-400 hover:text-red-400 font-bold">×</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
