# GrievanceAI

**Grievance Root-Cause Intelligence & Repeat-Complaint Prevention**  
Built for the **PromptWars P1 Challenge**.

---

## 🏛️ Executive Summary

In public administration, grievance redressal systems frequently measure efficiency purely by ticket throughput and nominal SLA closure speeds. However, this metric often incentivizes superficial closures where tickets are marked "Resolved" on paper while the physical ground failure persists. As a result, citizens are forced into frustrating repeat grievance loops.

**GrievanceAI** shifts the administrative paradigm from **reactive ticket handling** to **proactive root-cause intelligence**:
1. **Detects Repeat Grievance Cycles:** Algorithmic clustering by citizen hash, spatial proximity, and recurrence windows.
2. **Diagnoses Systemic Root Causes:** Identifies spare parts buffer depletion, premature SLA-driven closures, asynchronous portal sync errors, and biometric reader degradation.
3. **Formulates Preventive Policy Actions:** Prescribes actionable SOP revisions, closed-loop citizen OTP sign-offs, and automated deemed approvals.
4. **Tracks Intervention Telemetry:** Monitors real-time repeat complaint churn drop, budget allocation, and averted grievance counts.

---

## ⚠️ Synthetic Data & Ethical Compliance Disclaimer

> **IMPORTANT DISCLAIMER:**  
> All records, citizen names, phone numbers, tracking IDs, and departmental metrics displayed in GrievanceAI are **100% synthetically generated** for algorithmic simulation, benchmarking, and prototyping in the PromptWars P1 challenge.
> - **Zero connection** to live citizen personal data or CM Helpline 181 production databases.
> - **Zero fabricated AI results** or mock official government endorsements.
> - Transparent heuristic and rule-based diagnostic models.

---

## 🚀 Key Features & Modules

| Module | Purpose |
| :--- | :--- |
| **1. Overview Dashboard** | Executive KPIs, longitudinal grievance vs. repeat inflow velocity, root-cause share, and high-urgency repeat hotspots. |
| **2. Complaints Explorer** | Multi-parameter search and filtering across 7 departments, 10 districts, SLA breach hours, and repeat counts with full modal drilldown. |
| **3. Repeat Complaint Detection** | Cluster engine tracking recurrence windows (e.g., 8.4-day average), citizen churn rates, and repeat cycle phases. |
| **4. Root Cause Intelligence** | Institutional failure modes (e.g., Buffer depletion, SLA paper closures, database locks) with friction indices and preventive potential rates. |
| **5. District-wise Analytics** | Cross-district comparative league table, repeat rate vs. SLA compliance correlation, and district spotlight drilldown. |
| **6. Preventive Recommendations** | Policy and operational interventions with projected repeat complaint reduction percentages and step-by-step checklists. |
| **7. Intervention Tracking** | Real-world telemetry tracking baseline vs. current repeat rates, milestones, budgets, and cumulative averted grievances. |

---

## 🛠️ Technology Stack

- **Frontend Framework:** React 18 with TypeScript
- **Bundler & Build Tool:** Vite
- **Styling & Theme:** Tailwind CSS with custom **Navy & Purple** government-tech theme
- **Data Visualizations:** Recharts (ComposedChart, AreaChart, BarChart, PieChart)
- **Icons:** Lucide Icons (`lucide-react`)
- **Typography:** Inter & JetBrains Mono

---

## 💻 Setup & Local Development

### Prerequisites
- **Node.js**: v18.0.0 or later (Tested on Node v24.19)
- **npm**: v9.0.0 or later

### Installation

1. Navigate to the project directory:
   ```bash
   cd GrievanceAI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

### Production Build
To create a production-optimized build and check TypeScript types:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📁 Project Architecture

```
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
    │   └── grievance.ts             # Core data contracts & interfaces
    ├── data/
    │   └── syntheticData.ts         # High-fidelity synthetic dataset & metrics
    └── components/
        ├── common/
        │   ├── Badge.tsx            # Status, priority & severity tags
        │   ├── Header.tsx           # Global search, profile & status
        │   ├── MetricCard.tsx       # KPI cards with delta trends & accents
        │   ├── Sidebar.tsx          # Responsive navy-purple navigation
        │   ├── SyntheticBanner.tsx  # Transparency & evaluation disclaimer
        │   └── ComplaintModal.tsx   # Detailed grievance audit trail modal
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

## 🏆 PromptWars P1 Deliverable Verification

- [x] Responsive desktop and mobile layout with dark navy/purple visual theme.
- [x] All 7 required pages fully implemented with active navigation and rich interactions.
- [x] Recharts analytics (Area, Composed, Horizontal/Vertical Bars, Donut).
- [x] Complete synthetic dataset with zero claims of live CM Helpline 181 connections.
- [x] Type-safe codebase passing strict TypeScript compilation.
