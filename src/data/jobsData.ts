import type {
  Job,
  Interview,
} from "../types/job";

export const applications: Job[] = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer",
    location: "Bangalore, India",
    salary: "₹18 LPA",
    workMode: "Hybrid",
    status: "Applied",
    appliedDate: "12 Jun 2026",
  },
  {
    id: 2,
    company: "Amazon",
    role: "React Developer",
    location: "Hyderabad, India",
    salary: "₹16 LPA",
    workMode: "Remote",
    status: "Interview",
    appliedDate: "10 Jun 2026",
  },
  {
    id: 3,
    company: "Microsoft",
    role: "Software Engineer",
    location: "Noida, India",
    salary: "₹20 LPA",
    workMode: "Hybrid",
    status: "Offer",
    appliedDate: "08 Jun 2026",
  },
  {
    id: 4,
    company: "Infosys",
    role: "Full Stack Developer",
    location: "Chennai, India",
    salary: "₹6 LPA",
    workMode: "Onsite",
    status: "Rejected",
    appliedDate: "05 Jun 2026",
  },
];

export const interviews: Interview[] = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer",
    location: "Bangalore",
    round: "Technical Round",
    schedule:
      "24 Jun 2026 • 10:00 AM",
  },
  {
    id: 2,
    company: "Amazon",
    role: "React Developer",
    location: "Hyderabad",
    round: "HR Round",
    schedule:
      "26 Jun 2026 • 2:00 PM",
  },
];