import type { PatientRecord } from "@/data/patients";

export type LabFlag = "Normal" | "High" | "Low";

export interface LabResult {
  id: string;
  test: string;
  value: string;
  unit: string;
  reference: string;
  flag: LabFlag;
  collectedAt: string;
}

export interface PatientVitals {
  bloodPressure: string;
  bpStatus: "Normal" | "Elevated" | "High";
  heartRate: number;
  temperature: string;
  spO2: number;
  respRate: number;
  weight: string;
  bmi: string;
  recordedAt: string;
}

export interface SoapNote {
  date: string;
  provider: string;
  encounterType: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface PatientClinicalChart {
  vitals: PatientVitals;
  labs: LabResult[];
  soapNotes: SoapNote[];
}

const explicitCharts: Partial<Record<string, PatientClinicalChart>> = {
  "MRN-48208": {
    vitals: {
      bloodPressure: "118/76",
      bpStatus: "Normal",
      heartRate: 88,
      temperature: "98.3°F",
      spO2: 99,
      respRate: 16,
      weight: "142 lb",
      bmi: "22.9",
      recordedAt: "Today, 09:42 AM",
    },
    labs: [
      {
        id: "lab-1",
        test: "Ferritin",
        value: "11",
        unit: "ng/mL",
        reference: "15–150",
        flag: "Low",
        collectedAt: "Dec 26, 2026",
      },
      {
        id: "lab-2",
        test: "Hemoglobin",
        value: "10.9",
        unit: "g/dL",
        reference: "12.0–16.0",
        flag: "Low",
        collectedAt: "Dec 26, 2026",
      },
      {
        id: "lab-3",
        test: "MCV",
        value: "78",
        unit: "fL",
        reference: "80–100",
        flag: "Low",
        collectedAt: "Dec 26, 2026",
      },
      {
        id: "lab-4",
        test: "WBC",
        value: "6.4",
        unit: "K/uL",
        reference: "4.5–11.0",
        flag: "Normal",
        collectedAt: "Dec 26, 2026",
      },
      {
        id: "lab-5",
        test: "Platelets",
        value: "285",
        unit: "K/uL",
        reference: "150–400",
        flag: "Normal",
        collectedAt: "Dec 26, 2026",
      },
    ],
    soapNotes: [
      {
        date: "Dec 26, 2026",
        provider: "Dr. Elena Alvarez",
        encounterType: "Office Visit",
        subjective: "Reports 4 weeks of progressive fatigue and occasional lightheadedness on standing. Taking ferrous sulfate every other day.",
        objective: "BP 118/76, HR 88, Temp 98.3°F, SpO2 99%. Mild conjunctival pallor; cardiopulmonary exam unremarkable.",
        assessment: "Iron deficiency anemia (Ferritin 11 ng/mL, Hgb 10.9 g/dL). Migraine without aura stable on PRN sumatriptan.",
        plan: "Continue ferrous sulfate with vitamin C for absorption. Recheck CBC/ferritin in 6 weeks; submit prior auth appeal to UnitedHealth.",
      },
    ],
  },
  "MRN-48209": {
    vitals: {
      bloodPressure: "134/82",
      bpStatus: "Elevated",
      heartRate: 74,
      temperature: "98.5°F",
      spO2: 98,
      respRate: 15,
      weight: "194 lb",
      bmi: "27.8",
      recordedAt: "Today, 09:15 AM",
    },
    labs: [
      {
        id: "lab-1",
        test: "LDL Cholesterol",
        value: "132",
        unit: "mg/dL",
        reference: "<100",
        flag: "High",
        collectedAt: "Dec 20, 2026",
      },
      {
        id: "lab-2",
        test: "Total Cholesterol",
        value: "212",
        unit: "mg/dL",
        reference: "<200",
        flag: "High",
        collectedAt: "Dec 20, 2026",
      },
      {
        id: "lab-3",
        test: "HDL Cholesterol",
        value: "48",
        unit: "mg/dL",
        reference: ">40",
        flag: "Normal",
        collectedAt: "Dec 20, 2026",
      },
      {
        id: "lab-4",
        test: "Potassium",
        value: "4.3",
        unit: "mEq/L",
        reference: "3.5–5.1",
        flag: "Normal",
        collectedAt: "Dec 20, 2026",
      },
      {
        id: "lab-5",
        test: "eGFR",
        value: "86",
        unit: "mL/min",
        reference: ">60",
        flag: "Normal",
        collectedAt: "Dec 20, 2026",
      },
    ],
    soapNotes: [
      {
        date: "Dec 27, 2026",
        provider: "Dr. Julian Brooks",
        encounterType: "Follow-up",
        subjective: "No chest pain, dyspnea, or dizziness. Adherent to Lisinopril 20 mg daily and nightly atorvastatin.",
        objective: "BP 134/82 mmHg, HR 74 bpm regular, no peripheral edema. Lungs clear bilaterally.",
        assessment: "Essential hypertension mildly above goal. Hyperlipidemia improving on statin therapy.",
        plan: "Maintain Lisinopril 20 mg daily and atorvastatin 40 mg nightly. Order fasting lipid panel before 6-week reassessment.",
      },
    ],
  },
  "MRN-48206": {
    vitals: {
      bloodPressure: "126/78",
      bpStatus: "Normal",
      heartRate: 71,
      temperature: "98.1°F",
      spO2: 97,
      respRate: 14,
      weight: "160 lb",
      bmi: "26.6",
      recordedAt: "Dec 24, 2026",
    },
    labs: [
      {
        id: "lab-1",
        test: "Hemoglobin A1C",
        value: "6.7",
        unit: "%",
        reference: "4.0–5.6",
        flag: "High",
        collectedAt: "Dec 23, 2026",
      },
      {
        id: "lab-2",
        test: "Fasting Glucose",
        value: "121",
        unit: "mg/dL",
        reference: "70–99",
        flag: "High",
        collectedAt: "Dec 23, 2026",
      },
      {
        id: "lab-3",
        test: "Creatinine",
        value: "0.84",
        unit: "mg/dL",
        reference: "0.60–1.10",
        flag: "Normal",
        collectedAt: "Dec 23, 2026",
      },
      {
        id: "lab-4",
        test: "Vitamin B12",
        value: "412",
        unit: "pg/mL",
        reference: "200–900",
        flag: "Normal",
        collectedAt: "Dec 23, 2026",
      },
    ],
    soapNotes: [
      {
        date: "Dec 24, 2026",
        provider: "Dr. Maya Patel",
        encounterType: "Lab Review",
        subjective: "Feels well overall. Walking 30 minutes daily and tolerating Metformin 500 mg BID without GI side effects.",
        objective: "BP 126/78, HR 71, A1C improved from 7.0% to 6.7%.",
        assessment: "Type 2 diabetes mellitus well controlled near target (<7.0%). Osteoarthritis symptoms managed with PRN acetaminophen.",
        plan: "Continue current regimen and repeat quarterly A1C in March 2027.",
      },
    ],
  },
};

export function getPatientClinicalChart(patient: PatientRecord): PatientClinicalChart {
  const existing = explicitCharts[patient.id];
  if (existing) {
    return existing;
  }

  const latestVisit = patient.visitTimeline[0];
  const digits = Number(patient.id.replace(/\D/g, "")) || 100;
  const systolic = 112 + (digits % 19);
  const diastolic = 70 + (digits % 13);
  const hr = 64 + (digits % 22);
  const spO2 = 97 + (digits % 3);

  return {
    vitals: {
      bloodPressure: `${systolic}/${diastolic}`,
      bpStatus: systolic >= 130 ? "Elevated" : "Normal",
      heartRate: hr,
      temperature: "98.4°F",
      spO2,
      respRate: 14 + (digits % 4),
      weight: `${132 + (digits % 55)} lb`,
      bmi: (21.5 + (digits % 60) / 10).toFixed(1),
      recordedAt: latestVisit ? latestVisit.date : patient.joined,
    },
    labs: [
      {
        id: `${patient.id}-cbc`,
        test: "Hemoglobin",
        value: (12.8 + (digits % 25) / 10).toFixed(1),
        unit: "g/dL",
        reference: "12.0–16.0",
        flag: "Normal",
        collectedAt: latestVisit ? latestVisit.date : patient.joined,
      },
      {
        id: `${patient.id}-wbc`,
        test: "WBC",
        value: (5.2 + (digits % 35) / 10).toFixed(1),
        unit: "K/uL",
        reference: "4.5–11.0",
        flag: "Normal",
        collectedAt: latestVisit ? latestVisit.date : patient.joined,
      },
      {
        id: `${patient.id}-glucose`,
        test: "Fasting Glucose",
        value: String(84 + (digits % 28)),
        unit: "mg/dL",
        reference: "70–99",
        flag: 84 + (digits % 28) > 99 ? "High" : "Normal",
        collectedAt: latestVisit ? latestVisit.date : patient.joined,
      },
      {
        id: `${patient.id}-vitd`,
        test: "Vitamin D (25-OH)",
        value: String(26 + (digits % 24)),
        unit: "ng/mL",
        reference: "30–100",
        flag: 26 + (digits % 24) < 30 ? "Low" : "Normal",
        collectedAt: latestVisit ? latestVisit.date : patient.joined,
      },
    ],
    soapNotes: latestVisit
      ? [
          {
            date: latestVisit.date,
            provider: latestVisit.provider,
            encounterType: latestVisit.type,
            subjective: `Patient presented for ${latestVisit.reason.toLowerCase()}. No acute distress reported.`,
            objective: `BP ${systolic}/${diastolic} mmHg, HR ${hr} bpm, SpO2 ${spO2}%, afebrile. Exam consistent with baseline status.`,
            assessment: patient.conditions.join("; ") || "Routine outpatient evaluation.",
            plan: latestVisit.notes,
          },
        ]
      : [],
  };
}
