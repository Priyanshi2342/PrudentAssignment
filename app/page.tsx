"use client";

import React, { useState, useEffect, useCallback } from "react";
import HeroBanner from "@/components/HeroBanner";
import SearchFilterBar from "@/components/SearchFilterBar";
import PatientGrid from "@/components/PatientGrid";
import Pagination from "@/components/Pagination";
import { useDebounce } from "@/hooks/useDebounce";
import { Patient, PatientsApiResponse } from "@/types/patient";

const ITEMS_PER_PAGE = 12;

export default function HomePage() {
  // --- State ---
  const [patients, setPatients] = useState<Patient[]>([]);
  const [totalPatients, setTotalPatients] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search (raw input value, will be debounced before fetch)
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 350);

  // Filter: multiple issues can be selected
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);

  // Sort
  const [sortBy, setSortBy] = useState("patient_name");
  const [sortOrder, setSortOrder] = useState("asc");

  // --- Data fetching ---
  const fetchPatients = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Build query string
      const params = new URLSearchParams({
        page: String(currentPage),
        limit: String(ITEMS_PER_PAGE),
        sortBy,
        sortOrder,
      });

      if (debouncedSearch) params.set("search", debouncedSearch);

      // API now supports multiple issue filters separated by comma
      if (selectedIssues.length > 0) {
        params.set("issues", selectedIssues.join(","));
      }

      const res = await fetch(`/api/patients?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to load patient data.");

      const json: PatientsApiResponse = await res.json();

      setPatients(json.data);
      setTotalPatients(json.total);
      setTotalPages(json.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, debouncedSearch, selectedIssues, sortBy, sortOrder]);

  // Fetch whenever deps change
  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  // Reset to page 1 when search/filter/sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedIssues, sortBy, sortOrder]);

  // --- Handlers ---
  const handleIssueToggle = (issue: string) => {
    setSelectedIssues((prev) =>
      prev.includes(issue) ? prev.filter((i) => i !== issue) : [...prev, issue]
    );
  };

  const handleClearAllIssues = () => setSelectedIssues([]);

  // Active filter count for the badge
  const activeFilterCount = selectedIssues.length + (debouncedSearch ? 1 : 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Hero / Blue Banner */}
      <HeroBanner totalPatients={totalPatients} />

      {/* Main content container */}
      <div className="max-w-screen-xl mx-auto">
        {/* Tab bar (Card View only for now) */}
        <div className="flex items-center justify-between px-6 pt-4 pb-0">
          <div className="flex gap-1 border-b border-gray-200 w-full">
            <button className="px-4 py-2 text-sm font-medium text-blue-600 border-b-2 border-blue-500 -mb-px">
              Card View
            </button>
            <div className="ml-auto text-sm text-gray-400 flex items-center pb-2">
              {activeFilterCount > 0 && (
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 12h10M11 20h2" />
                  </svg>
                  Active Filters: {activeFilterCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Search + Filter Bar */}
        <SearchFilterBar
          searchValue={searchInput}
          onSearchChange={setSearchInput}
          selectedIssues={selectedIssues}
          onIssueToggle={handleIssueToggle}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
          activeFilterCount={activeFilterCount}
        />

        {/* Error state */}
        {error && (
          <div className="mx-6 my-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Patient Cards Grid */}
        <PatientGrid patients={patients} isLoading={isLoading} />

        {/* Pagination */}
        {!isLoading && !error && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
}
