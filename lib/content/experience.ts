export type ExperienceItem = {
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Network Data Scientist / Network Analyst",
    company: "JamboJet",
    companyUrl: "https://www.jambojet.com/",
    location: "Nairobi, Kenya",
    start: "Dec 2023",
    end: "Present",
    highlights: [
      "Schedule planning: build optimisation and scenario models for a Q400 fleet across 10 routes and a nine-month horizon, helping raise scheduling efficiency by 15% and aircraft utilisation to 10 block hours a day.",
      "Forecasting: build demand models in Python (regression, clustering) on 10M+ booking, fare and operational records a year, at 95% forecast accuracy, capturing an 8% rise in seasonal demand.",
      "Route economics: model RASK, CASK and load factor by route, guiding capacity reallocation worth a 10% increase in revenue; built 3 route-launch business cases with market sizing and P&L scenarios.",
      "Data platform and BI: designed a governed reporting stack in SQL, Python, Microsoft Fabric and Power BI with automated validation, cutting reporting turnaround by 40%+.",
      "Punctuality: analyse delays and disruption with Operations and Maintenance, contributing to a 5% gain in on-time performance and 7% faster turnarounds.",
      "Partnering: work with 7 departments, including fare classification and fare-rule tests for Revenue Management, SQL quality assurance for IT and Finance, and CORSIA emissions leadership.",
    ],
  },
  {
    role: "Data Analyst",
    company: "Astral Aviation Ltd",
    companyUrl: "https://astral-aviation.com/",
    location: "Nairobi, Kenya",
    start: "Sep 2021",
    end: "Nov 2023",
    highlights: [
      "Analysed 5M+ flight, fuel, cargo and emissions records a year in SQL, R, Excel and Tableau, cutting reporting turnaround by 35%.",
      "Led a data-quality programme (validation rules, reconciliation, ownership) that lifted reporting accuracy by 20%+ across 10 operational datasets.",
      "Automated 8 recurring reports with IT, Internal Audit and department heads, reducing manual reporting work by 40%.",
      "Built an Excel load-sheet tool that saved about 30 minutes per flight across 806 flights a month.",
      "Led CORSIA data standards and reporting for 6 aircraft and 7 international routes, and trained 20 staff across 4 departments.",
      "Structured 1,500+ delay records in R and helped set up flight data monitoring, contributing to a 25% improvement in safety performance.",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Astral Aviation Ltd",
    companyUrl: "https://astral-aviation.com/",
    location: "Nairobi, Kenya",
    start: "May 2021",
    end: "Aug 2021",
    highlights: [
      "Built validation checks that cut data errors by 50%, and automated 10 recurring reports in R and Excel.",
    ],
  },
];

export type EducationItem = {
  qualification: string;
  institution: string;
  institutionUrl: string;
  location: string;
};

export const EDUCATION: EducationItem[] = [
  {
    qualification: "Bachelor of Applied Science in Statistics",
    institution: "Mount Kenya University",
    institutionUrl: "https://www.mku.ac.ke/",
    location: "Thika, Kenya",
  },
];

export type Certification = {
  name: string;
  provider: string;
  url?: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Network, Fleet & Schedule Planning (passed with distinction)",
    provider: "IATA",
  },
  { name: "Airline Planning Workshop", provider: "Boeing" },
  {
    name: "Google Data Analytics Professional Certificate",
    provider: "Google via Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/DSHCLUW3C7Z6",
  },
  { name: "Fabric Analyst in a Day", provider: "Royal Cyber" },
];
