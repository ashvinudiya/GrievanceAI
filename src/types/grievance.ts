export type Priority = 'Critical' | 'High' | 'Medium' | 'Low';

export type Status = 'Open' | 'In Progress' | 'Escalated' | 'Pending Review' | 'Resolved' | 'Closed';

export type Department =
  | 'Electricity Distribution (DISCOM)'
  | 'Public Health Engineering (Water)'
  | 'Municipal Administration & Sanitation'
  | 'Revenue & Land Records'
  | 'Food, Civil Supplies & PDS'
  | 'Public Works Department (Roads)'
  | 'Rural Development & Panchayats';

export interface Complaint {
  id: string; // e.g., GRV-2024-8192
  trackingNumber: string;
  citizenName: string;
  phoneMasked: string;
  district: string;
  block: string;
  department: Department;
  subCategory: string;
  description: string;
  dateFiled: string;
  resolutionDeadline: string;
  status: Status;
  priority: Priority;
  repeatCount: number; // how many times citizen re-filed similar complaint
  isRepeat: boolean;
  repeatClusterId?: string;
  slaBreachHours: number;
  rootCauseTag: string;
  assignedOfficer: string;
  sentimentScore: number; // -1.0 to 1.0 (synthetic NLP indicator)
  confidenceScore: number; // 0 to 100% synthetic classification confidence
  reopenReason?: string;
}

export interface RepeatCluster {
  id: string;
  title: string;
  department: Department;
  primaryDistrict: string;
  complaintCount: number;
  affectedCitizens: number;
  averageRecurrenceDays: number;
  severity: 'Critical' | 'High' | 'Medium';
  identifiedRootCause: string;
  firstReportedDate: string;
  latestActivityDate: string;
  churnRate: number; // % of complaints re-opened within 14 days
  keyIndicators: string[];
  complaintIds: string[];
  recommendedAction: string;
}

export interface RootCausePattern {
  id: string;
  title: string;
  department: Department;
  category: 'Process Bottleneck' | 'Infrastructure Deficit' | 'Vendor SLA Failure' | 'Data / Billing Asymmetry' | 'Staffing Constraint';
  affectedDistricts: string[];
  totalComplaintsAttributed: number;
  repeatPercentage: number;
  averageDaysToResolve: number;
  estimatedCitizenFrictionIndex: number; // 1-100
  underlyingDriver: string;
  systemicFailureMode: string;
  correctiveIntervention: string;
  preventivePotentialRate: number; // e.g. 74% reduction potential
}

export interface DistrictMetric {
  district: string;
  zone: 'Central' | 'Eastern' | 'Western' | 'Northern' | 'Southern';
  totalComplaints: number;
  repeatComplaints: number;
  repeatRate: number; // percentage
  resolvedCount: number;
  slaComplianceRate: number; // percentage
  topDepartment: Department;
  dominantRootCause: string;
  riskLevel: 'Severe' | 'Elevated' | 'Moderate' | 'Stable';
  activeInterventions: number;
}

export interface PreventiveRecommendation {
  id: string;
  title: string;
  targetDepartment: Department;
  targetDistricts: string[];
  category: 'Policy Amendment' | 'SOP Restructuring' | 'Automated Verification' | 'Vendor Penalty Framework' | 'Infrastructure Pre-emption';
  impactProjection: {
    repeatComplaintReductionPercent: number;
    estimatedMonthlyComplaintsAverted: number;
    citizenSatisfactionGain: string;
    implementationTimeWeeks: number;
  };
  confidence: number;
  feasibilityScore: number;
  rationale: string;
  recommendedSteps: string[];
  status: 'Ready for Review' | 'Approved by Department' | 'Pilot in Progress' | 'Implemented';
}

export interface Intervention {
  id: string;
  title: string;
  department: Department;
  districtsCovered: string[];
  ownerOfficer: string;
  startDate: string;
  targetCompletionDate: string;
  status: 'Planning' | 'Active Execution' | 'Validation Period' | 'Completed' | 'Deferred';
  baselineRepeatRate: number;
  currentRepeatRate: number;
  targetRepeatRate: number;
  complaintsAverted: number;
  budgetAllocatedLakhs: number;
  milestones: {
    name: string;
    dueDate: string;
    completed: boolean;
  }[];
  recentUpdate: string;
}

export type PageId =
  | 'overview'
  | 'complaints'
  | 'repeat-detection'
  | 'root-causes'
  | 'district-analytics'
  | 'recommendations'
  | 'interventions';
