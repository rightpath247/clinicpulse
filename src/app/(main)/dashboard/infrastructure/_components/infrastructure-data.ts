import type { SimpleIcon } from "simple-icons";
import { siNextdotjs, siNodedotjs, siReact, siRemix } from "simple-icons";

export interface InfrastructureEnvironment {
  domain: string;
  platform: {
    name: string;
    icon: SimpleIcon;
  };
  environment: "Expired" | "Production" | "Staging";
  status: "Online" | "Unhealthy";
  latency: string;
  uptime: string;
  server: string;
  countryCode: string;
  plan: string;
  resources: {
    cpu: number;
    ram: number;
    disk: number;
  };
}

export interface InfrastructureGroup {
  name: string;
  organization: string;
  rows: InfrastructureEnvironment[];
}

export const infrastructureGroups: InfrastructureGroup[] = [
  {
    name: "EHR Core & Patient Portal",
    organization: "ClinicPulse Clinical IT",
    rows: [
      {
        domain: "ehr.clinicpulse.org/charting",
        platform: {
          name: "HL7 FHIR R4",
          icon: siNextdotjs,
        },
        environment: "Production",
        status: "Online",
        latency: "42ms",
        uptime: "99.98% (48d)",
        server: "On-Prem Primary",
        countryCode: "US",
        plan: "Portland DC-1, HA Pair",
        resources: { cpu: 38, ram: 54, disk: 46 },
      },
      {
        domain: "portal.clinicpulse.org/patients",
        platform: {
          name: "Next.js",
          icon: siReact,
        },
        environment: "Production",
        status: "Online",
        latency: "64ms",
        uptime: "99.95% (48d)",
        server: "HIPAA Cloud",
        countryCode: "US",
        plan: "us-west-2, Oregon",
        resources: { cpu: 29, ram: 41, disk: 33 },
      },
    ],
  },
  {
    name: "Lab & Imaging Interfaces",
    organization: "Diagnostic Integrations",
    rows: [
      {
        domain: "hl7-gw.clinicpulse.org/pacific-quest",
        platform: {
          name: "HL7 v2.5.1",
          icon: siNodedotjs,
        },
        environment: "Production",
        status: "Online",
        latency: "118ms",
        uptime: "99.91% (21d)",
        server: "Interface Engine",
        countryCode: "US",
        plan: "Portland DC-1, Mirth",
        resources: { cpu: 24, ram: 39, disk: 58 },
      },
      {
        domain: "dicom.clinicpulse.org/cascade-imaging",
        platform: {
          name: "DICOM Relay",
          icon: siRemix,
        },
        environment: "Staging",
        status: "Unhealthy",
        latency: "412ms",
        uptime: "97.40% (6d)",
        server: "PACS Gateway",
        countryCode: "US",
        plan: "Westside Suite Node",
        resources: { cpu: 78, ram: 82, disk: 69 },
      },
    ],
  },
  {
    name: "Bedside Medical Devices",
    organization: "Biomedical Engineering",
    rows: [
      {
        domain: "telemetry.clinicpulse.org/monitors-wing-a",
        platform: {
          name: "ECG Stream",
          icon: siNodedotjs,
        },
        environment: "Production",
        status: "Online",
        latency: "19ms",
        uptime: "99.99% (62d)",
        server: "Wing A IoMT Hub",
        countryCode: "US",
        plan: "12 active monitors",
        resources: { cpu: 18, ram: 31, disk: 22 },
      },
      {
        domain: "vitals.clinicpulse.org/obs-bays",
        platform: {
          name: "PulseOx Bridge",
          icon: siReact,
        },
        environment: "Production",
        status: "Online",
        latency: "27ms",
        uptime: "99.96% (34d)",
        server: "Wing B IoMT Hub",
        countryCode: "US",
        plan: "8 active bays",
        resources: { cpu: 22, ram: 28, disk: 19 },
      },
    ],
  },
];
