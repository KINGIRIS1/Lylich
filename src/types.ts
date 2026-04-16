export interface TrainingRecord {
  school: string;
  major: string;
  startDate: string;
  endDate: string;
  form: string;
  certificate: string;
}

export interface WorkRecord {
  startDate: string;
  endDate: string;
  positionAndAgency: string;
}

export interface FamilyRecord {
  relation: string;
  fullName: string;
  yob: string;
  details: string;
}

export interface SalaryRecord {
  monthYear: string;
  code: string;
  level: string;
  coefficient: string;
}

export interface EmployeeData {
  fullName: string;
  otherName: string;
  dob: string;
  gender: string;
  birthPlace: string;
  hometown: string;
  ethnicity: string;
  religion: string;
  permanentAddress: string;
  currentAddress: string;
  initialOccupation: string;
  recruitDate: string;
  recruitAgency: string;
  currentPosition: string;
  concurrentPosition: string;
  mainJob: string;
  jobTitle: string;
  jobCode: string;
  salaryLevel: string;
  salaryCoefficient: string;
  salaryDate: string;
  salaryPosAllowance: string;
  salaryOtherAllowance: string;
  generalEducation: string;
  highestEducation: string;
  politicalTheory: string;
  stateManagement: string;
  specializedTraining: string;
  foreignLanguage: string;
  computerSkill: string;
  partyJoinDate: string;
  partyOfficialDate: string;
  socialOrgJoinDate: string;
  enlistDate: string;
  dischargeDate: string;
  highestRank: string;
  highestHonor: string;
  highestAcademicTitle: string;
  strongPoints: string;
  rewards: string;
  disciplines: string;
  healthStatus: string;
  height: string;
  weight: string;
  bloodType: string;
  invalidClass: string;
  policyFamily: string;
  idNumber: string;
  idIssueDate: string;
  socialInsuranceNumber: string;
  trainingHistory: TrainingRecord[];
  workHistory: WorkRecord[];
  familyHistorySelf: FamilyRecord[];
  familyHistorySpouse: FamilyRecord[];
  salaryHistory: SalaryRecord[];
  historicalNotes: string;
  foreignRelations: string;
  relativesAbroad: string;
}

export const emptyEmployeeData: EmployeeData = {
  fullName: '', otherName: '', dob: '', gender: '', birthPlace: '', hometown: '',
  ethnicity: '', religion: '', permanentAddress: '', currentAddress: '',
  initialOccupation: '', recruitDate: '', recruitAgency: '', currentPosition: '',
  concurrentPosition: '', mainJob: '', jobTitle: '', jobCode: '', salaryLevel: '',
  salaryCoefficient: '', salaryDate: '', salaryPosAllowance: '', salaryOtherAllowance: '',
  generalEducation: '', highestEducation: '', politicalTheory: '', stateManagement: '',
  specializedTraining: '', foreignLanguage: '', computerSkill: '', partyJoinDate: '',
  partyOfficialDate: '', socialOrgJoinDate: '', enlistDate: '', dischargeDate: '',
  highestRank: '', highestHonor: '', highestAcademicTitle: '', strongPoints: '',
  rewards: '', disciplines: '', healthStatus: '', height: '', weight: '', bloodType: '',
  invalidClass: '', policyFamily: '', idNumber: '', idIssueDate: '', socialInsuranceNumber: '',
  trainingHistory: [], workHistory: [], familyHistorySelf: [], familyHistorySpouse: [], salaryHistory: [],
  historicalNotes: '', foreignRelations: '', relativesAbroad: ''
};
