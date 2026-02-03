

export enum UserRole {
  CLINIC_STAFF = 'CLINIC_STAFF',
  AGENT = 'AGENT',
  MANAGEMENT = 'MANAGEMENT',
  CLINIC = 'CLINIC'
}

export enum WorkflowType {
  EV = 'Eligibility Verification',
  PA = 'Prior Authorization',
  PI = 'Personal Injury',
  POSTING = 'EOB Posting'
}

export enum WorkStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  FAILED = 'Failed',
  NEEDS_INFO = 'Needs Info'
}

// Fixed: Adding missing WorkItem interface to resolve import error in Worklist.tsx
export interface WorkItem {
  id: string;
  type: WorkflowType;
  status: WorkStatus;
  priority: 'High' | 'Medium' | 'Low';
  patientId: string;
  clinicId: string;
  createdAt: string;
  metadata: {
    patient: string;
    carrier: string;
  };
}

export interface PatientRecord {
  id: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  dob: string;
  ehrAccountNumber?: string;
  caseName?: string;
  insuranceId: string;
  carrier: string;
  groupNumber?: string;
  subscriberName?: string;
  address?: string;
  hasSecondaryInsurance?: boolean;
  secondaryCarrier?: string;
  secondaryPolicyId?: string;
  secondaryGroupNumber?: string;
  secondarySubscriberName?: string;
  // PI Specific Fields
  dateOfAccident?: string;
  caseType?: string;
  insuranceClaimNumber?: string;
  insuranceCompanyContact?: {
    phone: string;
    fax: string;
    email: string;
  };
  adjusterContact?: {
    phone: string;
    fax: string;
    email: string;
  };
  piWcClaimNumber?: string;
  hasAttorney?: boolean;
  attorneyName?: string;
  attorneyPhone?: string;
  attorneyFax?: string;
  attorneyEmail?: string;
  lopSentToAttorney?: boolean;
  hasMedicalInsurance?: boolean;
}

export interface AuditLogEntry {
  timestamp: string;
  action: string;
  userId: string;
  details: string;
}

export interface OCRResult {
  confidence: number;
  data: Partial<PatientRecord>;
}

export interface StrengthOfCase {
  score: 'A' | 'B' | 'C' | 'D';
  reasoning: string;
}
