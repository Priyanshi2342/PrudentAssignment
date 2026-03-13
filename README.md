# Patient Directory Dashboard

This is a Next.js 15 application bootstrapped with `create-next-app`, demonstrating a patient directory with search, filtering, sorting, and pagination functionalities using a mock data API.

## Setup and Installation

### Prerequisites

Ensure you have Node.js (v18.17.0 or newer) installed on your system. 

### Instructions

1. **Clone or Download the Repository:**
   Navigate to the project root directory where `package.json` is located.

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Run the Development Server:**
   ```bash
   npm run dev
   ```

4. **Open in Browser:**
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

### Pages
* `app/page.tsx`: The primary route and main entry point of the application. It acts as the smart container managing state for search, filter, sort, and pagination, and handles client-side data fetching from the API.
* `app/layout.tsx`: The Root Layout for the application, enforcing structural commonality and applying global styles (`globals.css`).

### API Routes
* `GET /api/patients`: 
  Reads from `MOCK_DATA.json` present at the root directory and serves as the backend mock. It handles server-side operations through URL search parameters:
  * Pagination: `page`, `limit`
  * Search: `search` (filters by patient name)
  * Filtering: `issues` (comma-separated medical issues)
  * Sorting: `sortBy` (`patient_name`, `age`) and `sortOrder` (`asc`, `desc`)

### Components (`components/`)
* **`HeroBanner`** (`HeroBanner.tsx`): Displays the visual top header, including the total number of patients fetched.
* **`SearchFilterBar`** (`SearchFilterBar.tsx`): Consolidates all data querying UI elements into one bar. Includes inputs for text search, dropdowns for managing multiple medical issue filters, and select menus for sorting by specific fields and ordering.
* **`PatientGrid`** (`PatientGrid.tsx`): Renders the layout grid that houses the list of individual patient cards. Manages the visual loading state of the grid.
* **`PatientCard`** (`PatientCard.tsx`): A highly reusable presentation component responsible for displaying concise data about a single patient (photo, name, age, issue, contact info).
* **`Pagination`** (`Pagination.tsx`): Provides the navigation controls (Previous/Next, page numbers) to traverse through discrete pages of patient data.

### Type Definitions (`types/`)
* **`patient.ts`**: Contains all strict TypeScript type definitions used across the application to ensure data consistency:
  * `Patient`: Structure for a patient object.
  * `Contact`: Structure for an individual's contact references within a patient profile.
  * `PatientsApiResponse`: Definition for the structured paginated data returned by the `/api/patients` route.
  * `SortField`, `SortOrder`: Type aliases enforcing standard accepted values for sorting state.

### Hooks (`hooks/`)
* `useDebounce.ts`: A custom hook used inside the main page to prevent excessive API requests by delaying the search query execution until the user has stopped typing for a defined duration.