import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "ClinicPulse",
  url: "https://clinicpulse.example.com",
  repository: "https://github.com/clinicpulse/dashboard",
  // Set to false to disable screen guides globally.
  showScreenGuide: false as boolean,
  version: packageJson.version,
  copyright: `© ${currentYear}, ClinicPulse.`,
  meta: {
    title: "ClinicPulse — Healthcare & Clinic Operations Dashboard",
    description: () =>
      "Modern outpatient clinic and healthcare operations dashboard for patient registry, scheduling, clinical monitoring, billing, and administration.",
  },
};
