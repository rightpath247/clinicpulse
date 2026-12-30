"use client";

import * as React from "react";

import { AlertTriangle, CalendarClock, Package, Pill, Plus, Search } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type InventoryCategory = "Medicine" | "Supply";
type AlertState = "OK" | "Low Stock" | "Expiring Soon" | "Low & Expiring";

interface InventoryItem {
  sku: string;
  name: string;
  category: InventoryCategory;
  quantity: number;
  unit: string;
  reorderLevel: number;
  expiryDate: string;
  daysToExpiry: number;
  location: string;
}

const inventoryItems: InventoryItem[] = [
  { sku: "MED-101", name: "Epinephrine Auto-Injector 0.15 mg", category: "Medicine", quantity: 4, unit: "units", reorderLevel: 8, expiryDate: "2027-02-10", daysToExpiry: 42, location: "Pediatrics Fridge" },
  { sku: "MED-102", name: "Albuterol Sulfate Inhaler 90 mcg", category: "Medicine", quantity: 6, unit: "inhalers", reorderLevel: 10, expiryDate: "2027-09-30", daysToExpiry: 274, location: "Central Pharmacy" },
  { sku: "MED-103", name: "Lidocaine 1% Injectable Vial", category: "Medicine", quantity: 14, unit: "vials", reorderLevel: 10, expiryDate: "2027-01-24", daysToExpiry: 25, location: "Procedure Room A" },
  { sku: "MED-104", name: "Saline IV Bag 0.9% (1000 mL)", category: "Medicine", quantity: 48, unit: "bags", reorderLevel: 20, expiryDate: "2028-03-15", daysToExpiry: 441, location: "Supply Closet B" },
  { sku: "MED-105", name: "Amoxicillin 500 mg Capsules", category: "Medicine", quantity: 120, unit: "caps", reorderLevel: 60, expiryDate: "2027-11-20", daysToExpiry: 325, location: "Central Pharmacy" },
  { sku: "SUP-201", name: "Nitrile Exam Gloves (Medium)", category: "Supply", quantity: 7, unit: "boxes", reorderLevel: 15, expiryDate: "2029-01-01", daysToExpiry: 733, location: "Main Storage" },
  { sku: "SUP-202", name: "ECG Snap Electrodes", category: "Supply", quantity: 3, unit: "packs", reorderLevel: 10, expiryDate: "2027-02-02", daysToExpiry: 34, location: "Cardiology Suite" },
  { sku: "SUP-203", name: "Surgical Masks (ASTM Level 3)", category: "Supply", quantity: 42, unit: "boxes", reorderLevel: 15, expiryDate: "2028-08-12", daysToExpiry: 591, location: "Main Storage" },
  { sku: "SUP-204", name: "Rapid Strep Test Kits", category: "Supply", quantity: 9, unit: "kits", reorderLevel: 12, expiryDate: "2027-01-31", daysToExpiry: 32, location: "Lab Station" },
  { sku: "SUP-205", name: "Alcohol Prep Pads (Sterile)", category: "Supply", quantity: 36, unit: "boxes", reorderLevel: 12, expiryDate: "2029-04-01", daysToExpiry: 823, location: "Exam Rooms 1–6" },
  { sku: "SUP-206", name: "Blood Draw Vacutainer Tubes (EDTA)", category: "Supply", quantity: 55, unit: "packs", reorderLevel: 20, expiryDate: "2027-07-19", daysToExpiry: 201, location: "Lab Station" },
  { sku: "MED-106", name: "Influenza Vaccine (2026–27)", category: "Medicine", quantity: 18, unit: "doses", reorderLevel: 15, expiryDate: "2027-01-18", daysToExpiry: 19, location: "Cold Chain Fridge" },
];

function getAlertState(item: InventoryItem): AlertState {
  const low = item.quantity <= item.reorderLevel;
  const expiring = item.daysToExpiry <= 45;
  if (low && expiring) return "Low & Expiring";
  if (low) return "Low Stock";
  if (expiring) return "Expiring Soon";
  return "OK";
}

function alertBadgeVariant(state: AlertState): "destructive" | "secondary" | "outline" {
  if (state === "Low & Expiring" || state === "Low Stock") return "destructive";
  if (state === "Expiring Soon") return "outline";
  return "secondary";
}

export function InventoryView() {
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState<"all" | InventoryCategory>("all");

  const lowStockCount = inventoryItems.filter((i) => i.quantity <= i.reorderLevel).length;
  const expiringCount = inventoryItems.filter((i) => i.daysToExpiry <= 45).length;

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return inventoryItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl leading-none tracking-tight">Inventory</h1>
          <p className="text-muted-foreground text-sm">
            Clinic supplies and medicines with automated low-stock and expiration alerts.
          </p>
        </div>
        <Button size="sm">
          <Plus data-icon="inline-start" />
          Add item
        </Button>
      </header>

      {(lowStockCount > 0 || expiringCount > 0) && (
        <Alert variant="destructive">
          <AlertTriangle />
          <AlertTitle>Attention Required</AlertTitle>
          <AlertDescription>
            {lowStockCount} items are at or below reorder threshold and {expiringCount} items expire within 45 days.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Package className="size-4" />
              Total SKUs
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{inventoryItems.length}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Tracked across clinic storage</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <Pill className="size-4" />
              Medicines
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">
              {inventoryItems.filter((i) => i.category === "Medicine").length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Cold chain &amp; pharmacy stock</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <AlertTriangle className="size-4" />
              Low-Stock Alerts
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{lowStockCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">At or below reorder level</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <CalendarClock className="size-4" />
              Expiring Soon
            </CardDescription>
            <CardTitle className="text-3xl tabular-nums">{expiringCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-xs">Within the next 45 days</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Supplies &amp; Medicines</CardTitle>
            <CardDescription>Review quantities, reorder thresholds, storage locations, and expiry dates.</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
              <Input
                className="h-8 w-52 pl-8 sm:w-64"
                placeholder="Search item, SKU, location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={category} onValueChange={(v) => setCategory(v as "all" | InventoryCategory)}>
              <SelectTrigger size="sm" className="w-36" aria-label="Filter category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All categories</SelectItem>
                  <SelectItem value="Medicine">Medicines</SelectItem>
                  <SelectItem value="Supply">Supplies</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="border-t">
                <TableRow>
                  <TableHead className="px-4">SKU</TableHead>
                  <TableHead className="px-4">Item</TableHead>
                  <TableHead className="px-4">Category</TableHead>
                  <TableHead className="px-4">On Hand</TableHead>
                  <TableHead className="px-4">Expiry Date</TableHead>
                  <TableHead className="px-4">Location</TableHead>
                  <TableHead className="px-4">Alert</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => {
                  const state = getAlertState(item);
                  return (
                    <TableRow key={item.sku}>
                      <TableCell className="px-4 font-mono text-xs">{item.sku}</TableCell>
                      <TableCell className="px-4 font-medium">{item.name}</TableCell>
                      <TableCell className="px-4">
                        <Badge variant="outline">{item.category}</Badge>
                      </TableCell>
                      <TableCell className="px-4 text-sm tabular-nums">
                        <span className={item.quantity <= item.reorderLevel ? "text-destructive font-semibold" : undefined}>
                          {item.quantity} {item.unit}
                        </span>
                        <span className="text-muted-foreground text-xs"> (min {item.reorderLevel})</span>
                      </TableCell>
                      <TableCell className="px-4 text-sm tabular-nums">
                        <div>{item.expiryDate}</div>
                        <div className="text-muted-foreground text-xs">{item.daysToExpiry}d remaining</div>
                      </TableCell>
                      <TableCell className="text-muted-foreground px-4 text-sm whitespace-nowrap">
                        {item.location}
                      </TableCell>
                      <TableCell className="px-4">
                        <Badge variant={alertBadgeVariant(state)}>{state}</Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
