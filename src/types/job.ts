export type JobStatus =
  | "Applied"
  | "Interview"
  | "Rejected"
  | "Offer";

export type WorkMode =
  | "Remote"
  | "Hybrid"
  | "Onsite";

export type InterviewRound =
  | "HR Round"
  | "Technical Round"
  | "System Design"
  | "Machine Test"
  | "Final Round";

export type Job = {
  id: number;
  company: string;
  role: string;
  location: string;
  salary: string;
  workMode: WorkMode;
  status: JobStatus;
  appliedDate: string;
};

export type Interview = {
  id: number;
  company: string;
  role: string;
  location: string;
  round: InterviewRound;
  schedule: string;
};