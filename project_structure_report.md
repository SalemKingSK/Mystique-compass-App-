# Project Structure Report: Firebase Studio / Mystique Compass

## 1. Project Overview

The uploaded project is a Next.js web application, seemingly named "Firebase Studio" in its README but internally functioning as an astrology and numerology profile generator (often referred to as "Mystique Compass" or "Archivum of Souls" in the code). It allows users to input birth details (name, date of birth, gender) to generate comprehensive astrological and numerological insights. The project integrates with Firebase for backend services, including anonymous authentication and Firestore for data persistence.

## 2. Architecture and Tech Stack

The project utilizes a modern web development stack:

*   **Frontend Framework:** Next.js 15 (App Router) with React 19.
*   **Styling:** Tailwind CSS, enhanced with `tailwindcss-animate` and `tailwind-merge`.
*   **UI Components:** Radix UI primitives (Accordion, Dialog, Popover, etc.) and Framer Motion for animations.
*   **Data Visualization:** Chart.js and Recharts for rendering charts (e.g., personal year waves).
*   **Backend/Database:** Firebase (Authentication, Firestore) and Firebase Cloud Functions.
*   **Language:** TypeScript.
*   **AI Integration:** Google Gemini API (via `src/lib/ai-service.ts` and Cloud Functions) for generating transition advisories and oracle responses.

## 3. Directory Structure and Key Modules

The project is organized into several key directories:

### 3.1. `src/app` (Next.js App Router)
*   **`page.tsx`**: The main entry point, rendering the `ProfileGenerator` component.
*   **`layout.tsx`**: The root layout, setting up fonts (Cinzel, Cormorant), metadata, and wrapping the app in the `FirebaseClientProvider`.
*   **`actions.ts`**: Contains the server action `getAstroInsightAction`, which orchestrates the parallel execution of astrology and numerology calculations.
*   **`api/`**: Contains edge API routes.
    *   `api/biography/route.ts`: Fetches biographical data from Wikipedia/Wikidata.
    *   `api/cloud-sync/route.ts`: A proxy route to trigger background data ingestion.

### 3.2. `src/components` (UI Components)
*   **`profile-generator/`**: The core feature module.
    *   `index.tsx`: The main orchestrator component (`ProfileGenerator`). It manages state (form data, results, history), handles IndexedDB for local history storage, syncs history to Firestore, and toggles between the input form and results display.
    *   `profile-form.tsx`: The input form component.
    *   `results-display.tsx`: The component responsible for rendering the generated insights.
    *   `types.ts`: TypeScript interfaces for the domain data (`AstroInsightInput`, `NumerologyData`, etc.).
    *   Various sub-components for displaying specific insights (e.g., `astro-display.tsx`, `numerology-display.tsx`, `psychomatrix-display.tsx`).

### 3.3. `src/lib` (Core Business Logic)
This directory contains the domain-specific calculation engines.
*   **`astrology.ts`**: Calculates Western and Chinese zodiac signs based on birth dates.
*   **`numerology.ts`**: The core numerology engine. It calculates Psyche, Destiny, and Kua numbers, generates the Lo Shu grid, and identifies arrows of strength/weakness.
*   **`numerology/data/`**: Contains extensive static data dictionaries for interpreting numbers (e.g., `meanings.ts`, `psychomatrixData.ts`).
*   **`ai-service.ts`**: A wrapper for calling the Gemini API to generate AI-driven advisories.
*   **`famous-birthdays.ts`**: Likely contains a dataset or logic for searching famous individuals' birth dates.

### 3.4. `functions/` (Firebase Cloud Functions)
*   **`src/index.ts`**: The entry point for Cloud Functions. It defines an `onCall` function `consultoracle` that uses the Gemini API to answer user questions based on their generated report.
*   **`src/ingestVault.ts`**: A background ingestion subsystem that fetches birth records from Wikidata and populates Firestore (`cosmic_vault_people`, `cosmic_vault_meta`).

### 3.5. Configuration Files
*   **`package.json`**: Defines dependencies and scripts.
*   **`firebase.json` & `firestore.rules`**: Firebase configuration and security rules. The rules allow public read/write to `cosmic_vault_*` collections but restrict user data to the authenticated user.
*   **`tailwind.config.ts`**: Tailwind CSS configuration.

## 4. Core Workflow

1.  **User Input:** The user enters their details in the `ProfileForm` (or selects a famous person).
2.  **Submission:** The form submits the data to the `ProfileGenerator` orchestrator.
3.  **Server Action:** The orchestrator calls the `getAstroInsightAction` server action.
4.  **Calculation:** The server action runs `getAstroInsight` (Western/Chinese zodiac) and `generateLoShuData` (Numerology, Kua, Lo Shu grid) in parallel.
5.  **Result Rendering:** The calculated data is returned to the client and rendered via the `ResultsDisplay` component.
6.  **Persistence:** The `ProfileGenerator` saves the input data to local IndexedDB (`MystiqueArchivum`) and backs it up to Firestore under the user's anonymous profile (`users/{uid}/history/{soulId}`).

## 5. Conclusion

The project is a well-structured, modern Next.js application that combines complex domain logic (astrology/numerology calculations) with a rich, animated user interface. It effectively uses Next.js server actions for data processing and Firebase for seamless backend integration and data persistence. The inclusion of Cloud Functions for AI interactions and background data ingestion indicates a robust and scalable architecture.
