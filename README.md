# GrievanceAI

**Grievance Root-Cause Intelligence & Repeat-Complaint Prevention Dashboard**  
*Built for the PromptWars P1 Challenge*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Render-7C3AED?style=for-the-badge)](https://grievanceai-21rg.onrender.com)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## 🌐 Live Demo

Explore the deployed application here:  
👉 **[https://grievanceai-21rg.onrender.com](https://grievanceai-21rg.onrender.com)**

---

## ⚠️ Important Disclaimer: Synthetic Demo Data & Prototype Scope

> **Please Read Carefully Before Evaluating:**
> - **Synthetic Data Only:** All grievance records, citizen names, masked phone numbers, district metrics, cluster counts, confidence scores, and intervention telemetry in this application are **100% synthetically generated** in [`src/data/syntheticData.ts`](src/data/syntheticData.ts) for prototyping and demonstration purposes.
> - **No Live Government Integration:** GrievanceAI is **not connected** to any real government portal, citizen database, or live CM Helpline 181 system.
> - **No Live AI/ML Backend:** The current implementation is a pure client-side React + TypeScript frontend prototype. Analytical tags, sentiment/confidence scores, repeat clusters, and root-cause summaries are pre-structured demonstration fixtures rather than outputs from a live machine learning or LLM backend.

---

## 1. Project Overview

**GrievanceAI** is an interactive public-sector analytics dashboard prototype designed for the **PromptWars P1 Challenge**. It demonstrates how public grievance redressal workflows can shift from reactive, ticket-by-ticket closure tracking to proactive **repeat-complaint detection**, **systemic root-cause diagnosis**, and **preventive intervention monitoring**.

Designed with a dark navy and purple institutional theme, the dashboard provides responsive desktop and mobile navigation across seven specialized analytical views, interactive chart visualizations, multi-criteria filtering, and record-level drilldown modals.

---

## 2. Problem Statement

Conventional public grievance systems typically evaluate departmental performance using surface-level metrics such as total ticket throughput and nominal Service Level Agreement (SLA) closure times. While useful for tracking volume, this approach creates several systemic blind spots:

1. **Premature Administrative Closures:** Tickets may be marked `"Resolved"` on paper to meet SLA deadlines even when the underlying issue (e.g., a failed distribution transformer or contaminated water line) remains unresolved on the ground.
2. **Hidden Repeat-Complaint Loops:** Citizens forced to re-file the same issue multiple times generate duplicate workload, inflate complaint counts, and erode public trust, yet repeat filings are often treated as isolated new tickets.
3. **Lack of Systemic Visibility:** Without grouping grievances by recurring failure patterns across blocks, departments, and root causes (such as spare-parts depletion, database sync deadlocks, or vendor non-compliance), administrators treat symptoms rather than underlying institutional bottlenecks.

---

## 3. Proposed Solution

**GrievanceAI** models an intelligence-first workflow built around four pillars:

1. **Repeat-Complaint Clustering:** Surfaces recurring grievance loops across citizens, departments, and geographic pockets, highlighting churn rates and average recurrence windows alongside the 4-phase anatomy of a chronic grievance loop.
2. **Root-Cause Taxonomy:** Maps recurring tickets to structural failure categories—*Process Bottleneck*, *Infrastructure Deficit*, *Vendor SLA Failure*, and *Data / Billing Asymmetry*—complete with friction indices and preventive potential estimates.
3. **Geographic & Departmental Benchmarking:** Compares repeat complaint rates against SLA compliance across districts and departments to pinpoint high-risk hotspots.
4. **Closed-Loop Preventive Action & Tracking:** Connects root-cause findings to actionable SOP/policy recommendations and monitors ground-level intervention missions from baseline repeat rates toward target thresholds.

---

## 4. Key Features & Modules

The application is structured around a responsive sidebar and top global search header (`src/App.tsx`), providing seven interactive pages and a complaint drilldown modal:

| # | Module | Source File | Implemented Capabilities |
| :--- | :--- | :--- | :--- |
| 1 | **Overview Dashboard** | [`OverviewDashboard.tsx`](src/components/pages/OverviewDashboard.tsx) | Executive KPI summary cards (28,450 total demo batch volume, 22.6% repeat rate, 14 active clusters, 18,200 projected annual grievances averted), 6-month inflow vs. repeat velocity `ComposedChart`, root-cause share `PieChart`, departmental repeat breakdown `BarChart`, and top high-severity repeat clusters. |
| 2 | **Complaints Explorer** | [`ComplaintsExplorer.tsx`](src/components/pages/ComplaintsExplorer.tsx) | Interactive triage table over 12 detailed synthetic grievance records across 7 departments and 10 districts. Supports global/local text search, dropdown filters (department, district, status, priority), a **Repeat Complaints Only** toggle, sorting (date, repeat count, SLA breach hours), and a full audit modal ([`ComplaintModal.tsx`](src/components/common/ComplaintModal.tsx)). |
| 3 | **Repeat Complaint Detection** | [`RepeatComplaintDetection.tsx`](src/components/pages/RepeatComplaintDetection.tsx) | Visualizes the 4-phase chronic grievance lifecycle and provides master-detail exploration across 6 synthetic failure clusters (`CLUST-TRF-01`, `CLUST-WTR-02`, `CLUST-PDS-03`, `CLUST-REV-04`, `CLUST-PWD-05`, `CLUST-DIS-07`) with linked sample complaints that open in the drilldown modal. |
| 4 | **Root Cause Intelligence** | [`RootCauseIntelligence.tsx`](src/components/pages/RootCauseIntelligence.tsx) | Domain filter pills (*Process Bottleneck*, *Infrastructure Deficit*, *Vendor SLA Failure*, *Data / Billing Asymmetry*), a grouped Recharts `BarChart` comparing repeat rate, friction index, and preventive potential, and 5 diagnostic cards (`RC-01` to `RC-05`) detailing drivers, failure modes, and remedies. |
| 5 | **District-wise Analytics** | [`DistrictAnalytics.tsx`](src/components/pages/DistrictAnalytics.tsx) | Regional zone filters (*Central*, *Eastern*, *Western*, *Northern*, *Southern*), district search, Recharts comparison of Repeat Rate % vs. SLA Compliance %, sortable 10-district league table, and an interactive District Spotlight panel. |
| 6 | **Preventive Recommendations** | [`PreventiveRecommendations.tsx`](src/components/pages/PreventiveRecommendations.tsx) | Pipeline status filtering (*Approved by Department*, *Pilot in Progress*, *Implemented*, *Ready for Review*) and master-detail breakdown of 5 policy/SOP recommendations (`REC-01` to `REC-05`) showing projected monthly averted grievances, feasibility scores, and implementation steps. |
| 7 | **Intervention Tracking** | [`InterventionTracking.tsx`](src/components/pages/InterventionTracking.tsx) | Tracks 4 intervention missions (`INT-2024-01` through `INT-2024-04`) with allocated budgets, baseline vs. current vs. target repeat-rate progress bars, field update notes, and milestone verification checklists. |

---

## 5. Technologies Used

From [`package.json`](package.json) and project configuration:

- **Framework:** React `18.3.1` with TypeScript `5.6.3` (strict mode enabled)
- **Build Tool & Dev Server:** Vite `6.0.1` (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS `3.4.16`, PostCSS, Autoprefixer, custom dark navy & purple palette in [`tailwind.config.js`](tailwind.config.js)
- **Data Visualization:** Recharts `2.13.3` (`ComposedChart`, `Area`, `Line`, `BarChart`, `Bar`, `PieChart`, `Pie`, `ResponsiveContainer`)
- **Icons:** Lucide React `1.16.0`
- **Fonts:** Inter & JetBrains Mono (via Google Fonts in [`index.html`](index.html))

---

## 6. How to Run the Project Locally

### Prerequisites
- **Node.js** v18.0.0 or higher (tested on Node v24.19.0)
- **npm** v9.0.0 or higher (tested on npm 11.17.0)

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd GrievanceAI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open your browser and visit `http://localhost:5173`.

4. **Type-check and build for production (optional)**
   ```bash
   npm run build
   ```

5. **Preview the production build locally (optional)**
   ```bash
   npm run preview
   ```

---

## 7. Project Structure

```text
GrievanceAI/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── grievance.ts                  # TypeScript interfaces & domain types
    ├── data/
    │   └── syntheticData.ts              # Synthetic demo dataset & chart series
    └── components/
        ├── common/
        │   ├── Badge.tsx                 # Priority, status & severity badges
        │   ├── ComplaintModal.tsx        # Grievance detail & reopen audit modal
        │   ├── Header.tsx                # Global search, page title & reset action
        │   ├── MetricCard.tsx            # KPI summary cards with trend indicators
        │   ├── Sidebar.tsx               # Responsive navigation sidebar
        │   └── SyntheticBanner.tsx       # Persistent synthetic data disclosure
        └── pages/
            ├── OverviewDashboard.tsx
            ├── ComplaintsExplorer.tsx
            ├── RepeatComplaintDetection.tsx
            ├── RootCauseIntelligence.tsx
            ├── DistrictAnalytics.tsx
            ├── PreventiveRecommendations.tsx
            └── InterventionTracking.tsx
```

---

## 8. Screenshots

All screenshots below were captured from the running GrievanceAI application using the synthetic demonstration dataset (`1440px` full-page desktop views):

### 1. Overview Dashboard
![Overview Dashboard](docs/screenshots/01-overview.png)
*Executive KPIs, 6-month grievance vs. repeat velocity chart, root-cause share breakdown, departmental vulnerability chart, and high-severity repeat clusters.*

### 2. Complaints Explorer
![Complaints Explorer](docs/screenshots/02-complaints-explorer.png)
*Multi-parameter grievance table with search, department/district/status/priority filters, repeat-only toggle, SLA breach indicators, and audit drilldown.*

### 3. Repeat Detection
![Repeat Detection](docs/screenshots/03-repeat-detection.png)
*4-phase chronic grievance loop anatomy, failure cluster cards, churn metrics, and linked synthetic grievances.*

### 4. Root Cause Intelligence
![Root Cause Intelligence](docs/screenshots/04-root-cause-intelligence.png)
*Pathology domain filters, failure mode friction vs. repeat vulnerability comparison chart, and diagnostic cards (`RC-01`–`RC-05`).*

### 5. Preventive Actions
![Preventive Actions](docs/screenshots/05-preventive-actions.png)
*Prescriptive policy & SOP recommendations (`REC-01`–`REC-05`) with projected repeat reduction metrics and implementation steps.*

---

## 📄 License / Hackathon Context

Created as a prototype submission for the **PromptWars P1 Challenge**. All data shown is synthetic and intended strictly for demonstration and UI/workflow evaluation.
