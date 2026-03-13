import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { Patient } from "@/types/patient";

// Read the JSON file once at module level (cached after first load)
let cachedPatients: Patient[] | null = null;

function getPatients(): Patient[] {
  if (cachedPatients) return cachedPatients;
  // MOCK_DATA.json lives at the project root
  const filePath = path.join(process.cwd(), "MOCK_DATA.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  cachedPatients = JSON.parse(raw) as Patient[];
  return cachedPatients;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Pagination params
    const page = parseInt(searchParams.get("page") ?? "1", 10);
    const limit = parseInt(searchParams.get("limit") ?? "12", 10);

    // Filter / search params
    const search = (searchParams.get("search") ?? "").toLowerCase().trim();
    const issuesParam = searchParams.get("issues");
    const issues = issuesParam ? issuesParam.split(",").map(i => i.toLowerCase().trim()) : [];

    // Sort params
    const sortBy = searchParams.get("sortBy") ?? "patient_name"; // "patient_name" | "age"
    const sortOrder = searchParams.get("sortOrder") ?? "asc";    // "asc" | "desc"

    let patients = getPatients();

    // 1. Search by name
    if (search) {
      patients = patients.filter((p) =>
        p.patient_name.toLowerCase().includes(search)
      );
    }

    // 2. Filter by medical issue
    if (issues.length > 0) {
      patients = patients.filter((p) =>
        issues.includes(p.medical_issue.toLowerCase())
      );
    }

    // 3. Sort
    patients = [...patients].sort((a, b) => {
      let cmp = 0;
      if (sortBy === "age") {
        cmp = a.age - b.age;
      } else {
        // default: sort by name
        cmp = a.patient_name.localeCompare(b.patient_name);
      }
      return sortOrder === "desc" ? -cmp : cmp;
    });

    // 4. Paginate
    const total = patients.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginatedPatients = patients.slice(offset, offset + limit);

    return NextResponse.json({
      data: paginatedPatients,
      total,
      page,
      limit,
      totalPages,
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch patients" },
      { status: 500 }
    );
  }
}
