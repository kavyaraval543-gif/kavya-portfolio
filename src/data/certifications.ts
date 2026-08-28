export type Certification = {
  name: string;
  issuer: string;
  status: "In Progress" | "Complete";
  category: "Product" | "Data" | "Process";
};

export const certifications: Certification[] = [
  {
    name: "AI Product Management",
    issuer: "IBM",
    status: "In Progress",
    category: "Product",
  },
  {
    name: "SQL Intermediate",
    issuer: "HackerRank",
    status: "Complete",
    category: "Data",
  },
  {
    name: "SQL Basic",
    issuer: "HackerRank",
    status: "Complete",
    category: "Data",
  },
  {
    name: "Product Management Basics",
    issuer: "Simplilearn",
    status: "Complete",
    category: "Product",
  },
  {
    name: "GenAI Powered Data Analytics",
    issuer: "Tata Forage",
    status: "Complete",
    category: "Data",
  },
  {
    name: "Operations Job Simulation",
    issuer: "Goldman Sachs Forage",
    status: "Complete",
    category: "Process",
  },
  {
    name: "Scrum Fundamentals Certified",
    issuer: "SCRUMstudy",
    status: "Complete",
    category: "Process",
  },
  {
    name: "Six Sigma White Belt",
    issuer: "CSSC",
    status: "Complete",
    category: "Process",
  },
  {
    name: "Project Manager Job Simulation",
    issuer: "Siemens Forage",
    status: "Complete",
    category: "Product",
  },
];
