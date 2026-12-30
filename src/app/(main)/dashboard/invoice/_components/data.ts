import { addDays, format } from "date-fns";

import { patients } from "@/data/patients";

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceTaxOption {
  id: string;
  name: string;
  rate: number;
}

export type InvoiceDiscountType = "fixed" | "percent";

export const INVOICE_PAPER_WIDTH = 816;
export const INVOICE_PAPER_HEIGHT = 1056;
export const INVOICE_PAPER_SCALE = 0.6;

export interface InvoiceFromDetails {
  name: string;
  email: string;
  phone: string;
  website: string;
  addressLines: string[];
  taxId: string;
  paymentAccountName: string;
  routingNumber: string;
  issuerName: string;
}

export interface InvoiceToDetails {
  id: string;
  name: string;
  email: string;
  addressLines: string[];
  taxId: string;
}

export interface InvoiceFormValues {
  referenceNumber: string;
  issuedDate: string;
  paymentDueDate: string;
  from: InvoiceFromDetails;
  to: InvoiceToDetails;
  taxId: string;
  discountType: InvoiceDiscountType;
  discountValue: number;
  items: InvoiceLineItem[];
}

const today = new Date();

export const invoiceClients: InvoiceToDetails[] = patients.map((patient) => ({
  id: patient.id,
  name: patient.name,
  email: patient.email,
  addressLines: [patient.address, `Insurance: ${patient.plan}`],
  taxId: patient.id,
}));

export const defaultInvoiceValues: InvoiceFormValues = {
  referenceNumber: "STM-48209",
  issuedDate: format(today, "yyyy-MM-dd"),
  paymentDueDate: format(addDays(today, 30), "yyyy-MM-dd"),
  from: {
    name: "ClinicPulse Outpatient Center",
    email: "billing@clinicpulse.org",
    phone: "(555) 200-4400",
    website: "clinicpulse.org",
    addressLines: ["1400 Health Plaza, Suite 200", "Portland, OR 97205"],
    taxId: "NPI-1942857301",
    paymentAccountName: "ClinicPulse Patient Billing",
    routingNumber: "123000220",
    issuerName: "Elena Morales, CPC",
  },
  to: invoiceClients[1] ?? invoiceClients[0],
  // Stores selected insurance coverage plan tier (rate = % covered by insurance).
  taxId: "ppo-80",
  // Stores patient copay paid at check-in (fixed $ or % coinsurance).
  discountType: "fixed",
  discountValue: 35,
  items: [
    {
      id: "cpt-99214",
      description: "CPT 99214 — Established Office Visit (Level 4)",
      quantity: 1,
      unitPrice: 210,
    },
    {
      id: "cpt-93000",
      description: "CPT 93000 — 12-Lead Electrocardiogram (ECG)",
      quantity: 1,
      unitPrice: 125,
    },
    {
      id: "cpt-80061",
      description: "CPT 80061 — Fasting Lipid Panel",
      quantity: 1,
      unitPrice: 95,
    },
  ],
};

// Reused as Insurance Coverage options (rate = % covered by payer).
export const invoiceTaxOptions: InvoiceTaxOption[] = [
  {
    id: "ppo-80",
    name: "PPO Coverage",
    rate: 80,
  },
  {
    id: "hmo-85",
    name: "HMO Coverage",
    rate: 85,
  },
  {
    id: "medicare-80",
    name: "Medicare Part B",
    rate: 80,
  },
  {
    id: "medicaid-100",
    name: "Medicaid",
    rate: 100,
  },
  {
    id: "self-pay",
    name: "Self-Pay (No Insurance)",
    rate: 0,
  },
];

export function getLineAmount(item?: InvoiceLineItem) {
  if (!item) return 0;

  const quantity = Number.isFinite(item.quantity) ? item.quantity : 0;
  const unitPrice = Number.isFinite(item.unitPrice) ? item.unitPrice : 0;

  return quantity * unitPrice;
}

export function getInvoiceItems(invoice: InvoiceFormValues) {
  return invoice.items;
}

export function getInvoiceSubtotal(invoice: InvoiceFormValues) {
  return getInvoiceItems(invoice).reduce((subtotal, item) => subtotal + getLineAmount(item), 0);
}

export function getInvoiceTaxOption(invoice: InvoiceFormValues) {
  return invoiceTaxOptions.find((option) => option.id === invoice.taxId) ?? invoiceTaxOptions[0];
}

// Amount covered by insurance.
export function getInvoiceTax(invoice: InvoiceFormValues) {
  const coverageRate = getInvoiceTaxOption(invoice).rate;
  return getInvoiceSubtotal(invoice) * (coverageRate / 100);
}

// Copay paid by patient.
export function getInvoiceDiscount(invoice: InvoiceFormValues) {
  const subtotal = getInvoiceSubtotal(invoice);
  const value = Number.isFinite(invoice.discountValue) ? invoice.discountValue : 0;
  const copay = invoice.discountType === "percent" ? subtotal * (value / 100) : value;
  const remainingAfterInsurance = Math.max(subtotal - getInvoiceTax(invoice), 0);

  return Math.min(Math.max(copay, 0), remainingAfterInsurance);
}

// Patient Balance Due = Total Charges - Insurance Coverage - Copay Paid.
export function getInvoiceTotal(invoice: InvoiceFormValues) {
  return Math.max(getInvoiceSubtotal(invoice) - getInvoiceTax(invoice) - getInvoiceDiscount(invoice), 0);
}
