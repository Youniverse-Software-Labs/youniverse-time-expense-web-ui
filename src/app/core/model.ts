export interface Service {
  service_name?: string;
  service_amount?: number;
}

export interface CreateDocumentDetails {
  performance_period_start: string;
  performance_period_end: string;
  suppressSumRow?: boolean;
  suppressTaxesRow?: boolean;
  suppressTotalRow?: boolean;
  company_contact_person: string;
  company_contact_person_id: string;
  document_id: string;
  document_name: string;
  offerDate?: string;
  hourlyRate: number;
  due_date: number;
  due_days: number;
  type: string;
}

export interface ReportBillingRow {
  project_member_day_time_expense_id: number;
  rows: any[];
}

export interface TimeExpenseDetailsSheet {
  employee_name: string;
  headers: string[];
  rows: ReportBillingRow[];
  allSelected?: boolean;
  selected_rows_index?: number[];
  status: string;
}

export interface DocumentResponse {
  document_name: string;
  url: string;
}

export interface CreateDocumentTable {
  rows?: [];
  details_sheets?: TimeExpenseDetailsSheet[];
}

export interface CreateDocument {
  document_type: string;
  include_taxes: boolean;
  include_total: boolean;
  include_subtotal: boolean;
  document_id: string;
  document_name: string;
  customer: Customer;
  hourly_rate: number;
  performance_period_start: string;
  performance_period_end: string;
  contact_person: ProjectMember;
  details: CreateDocumentDetails;
  table: CreateDocumentTable;
  services: [];
  timeExpenses: TimeExpenseDetailsSheet[];
}

export interface Document {
  document_type?: string;
  id: string;
  created_at: string;
  name?: string;
  document_name: string;
  title: string;
  hours: number;
  cash: number;
  url?: string;
  creator?: string;
  selected?: boolean;
}

export interface User {
  email: string;
  name: string;
  roles: string[];
  projectMemberId: string;
}

export interface ProjectMember extends ProjectMemberCreate {
  id: string;
  totalHours?: number;
  daysLogged?: number;
}

export interface ProjectMemberCreate {
  firstName: string;
  lastName: string;
  position: string;
  startDate: string;
  dailyMinutesToWork: number;
  dailyHoursToWork: string;
}
export interface BookableSubProject {
  subProjectId: string;
  name: string;
}
export interface BookableProject {
  projectId: string;
  name: string;
  subProjects: BookableSubProject[];
}

export interface Project extends ProjectCreate {
  id: string;
}

export interface ProjectMemberWorkingDetails {
  id: number;
  name: string;
  projectMemberId: number;
  contractedVacations: string;
  vacationThisYear: string;
  vacationLeftOverFromLastYear: string;
  vacationSpentThisYear: string;
  vacationLeftThisYear: string;
  vacationSpentUnpaid: string;
  year: string;
}

export interface ProjectLead {
  projectMemberId: string;
}

export interface ProjectCreate {
  name: string;
  customerId: string;
  projectLeads: ProjectLead[];
  subProjects: SubProject[];
  archived?: boolean;
}

export interface SubProject extends SubProjectCreate {
  id: string;
}

export enum RateType {
  'NONE' = 'NONE',
  'HOURLY' = 'HOURLY',
  'FIXED' = 'FIXED',
}

export interface SubProjectCreate {
  projectName?: string;
  name: string;
  projectId: string;
  startDate: string;
  endDate?: string;
  archived?: boolean;
  projectMembers: Rate[];
  plannedMinutes: number;
  blockOnOverBudget: boolean;
  trackedMinutesTotal?: number;
  trackedMinutesThisMonth?: number;
  rateAmount?: number;
  rateType?: RateType;
}

export interface Rate {
  id: string;
  hourlyRate: number;
}

export interface Customer extends CustomerCreate {
  id: string;
}

export interface CustomerCreate {
  name: string;
  mail: string;
  phone: string;
  contactPerson: string;
  customerNumber: string;
  address: Address;
  customerSince: string;
}

export interface Address {
  street: string;
  zipCode: string;
  city: string;
  country: string;
}

export interface TimeExpense extends TimeExpenseCreate {
  id: string;
}

export interface TimeExpenseReport {
  projectMemberId: string;
  subProjectId: string;
  sliceInfo?: string;
  projectId: string;
  projectName?: string;
  customerId: string;
  subProjectName?: string;
  totalWorkMinutes: any;
  totalBreakMinutes: any;
  totalCost?: any;
}

export interface TimeExpenseReportRequest {
  startDate: string;
  endDate: string;
  aggregateBy: string;
}

export interface SubProjectTimeExpense {
  projectId: string;
  subProjectId: string;
  durationInMinutes: number;
  comment: string;
}

export interface TimeExpenseCreate {
  projectMemberId: string;
  date: string;
  startTime: string;
  endTime: string;
  subProjectsTimeExpenses: SubProjectTimeExpense[];
  totalWorkDurationInMinutes: number;
  breakDurationMinutes: number;
}

export enum HolidayStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
  NationalHoliday = 'NationalHoliday',
}

export interface Holiday extends HolidayCreate {
  id: string;
  status: HolidayStatus;
}

export interface HolidayCreate {
  projectMemberId: string;
  startDate: string;
  endDate: string;
  halfDay: boolean;
  paid: boolean;
  comment?: string;
}

export enum NotificationMessageStatus {
  New = 'New',
  Seen = 'Seen',
  Archived = 'Archived',
}

export enum NotificationMessageType {
  PendingHolidayRequest = 'PendingHolidayRequest',
  Info = 'Info',
}

export interface NotificationMessage extends NotificationMessageCreate {
  id: string;
  status: NotificationMessageStatus;
}

export interface NotificationMessageCreate {
  title: string;
  message: string;
  link: string;
  projectMemberId: string;
  timeStamp: string;
  // type: NotificationMessageType;
  // caller: string;
}

export enum SickLeaveStatus {
  Reported = 'reported',
  Rejected = 'rejected',
  DocCertSubmitted = 'DocCertSubmitted',
  DocCertConfirmed = 'DocCertConfirmed',
  Completed = 'Completed',
  Canceled = 'Canceled',
}

export interface SickLeaveCreate {
  projectMemberId: string;
  reportTime: string;
  startDate: string;
  expectedSickTime: string;
  endDate?: string;
  comment: string;
  status: SickLeaveStatus;
}

export interface ServiceVersion {
  version: string;
  subProjectsTimeExpenses: SubProjectTimeExpense[];
  totalWorkDurationInMinutes: number;
  breakDurationMinutes: number;
}

export interface Holiday extends HolidayCreate {
  id: string;
  status: HolidayStatus;
}

export interface HolidayCreate {
  projectMemberId: string;
  startDate: string;
  endDate: string;
  halfDay: boolean;
  paid: boolean;
  comment?: string;
}

export interface SickLeaveCreate {
  projectMemberId: string;
  reportTime: string;
  startDate: string;
  expectedSickTime: string;
  endDate?: string;
  comment: string;
  status: SickLeaveStatus;
}

export interface ServiceVersion {
  version: string;
}
