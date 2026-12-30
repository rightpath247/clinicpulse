import type { Metadata } from "next";

import { InventoryView } from "./_components/inventory-view";

export const metadata: Metadata = {
  title: "Inventory",
  description: "Track clinic supplies and medicines with low-stock and expiry alerts.",
};

export default function InventoryPage() {
  return <InventoryView />;
}
