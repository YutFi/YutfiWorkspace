// Each chain reads left to right: where the data starts, the tool I built, what it produces.
// A step with a projectId links to that project's card; others are plain inputs and outputs.
export interface Step {
  label: string;
  projectId?: string;
  /** Tools that sit inside this same box (e.g. a source that includes a generator). */
  includes?: { label: string; projectId: string }[];
}

export const chains: { title: string; steps: Step[] }[] = [
  {
    title: "Daily reporting",
    steps: [
      { label: "Daily SAP exports" },
      { label: "Shipment Report Generator", projectId: "shipment-report-generator" },
      { label: "Daily shipment report" },
    ],
  },
  {
    title: "Master data to kit tracking",
    steps: [
      {
        label: "Daily source files",
        includes: [{ label: "Shipment Report Generator", projectId: "shipment-report-generator" }],
      },
      { label: "Master Data Generator", projectId: "master-data-generator" },
      { label: "A380 Kit Tracker", projectId: "a380-kit-tracker" },
    ],
  },
  {
    title: "Spare-part shortages",
    steps: [
      { label: "Daily SAP MRP exports" },
      { label: "Spare Parts Analytics", projectId: "spare-parts-analytics" },
      { label: "Procurement dashboard" },
    ],
  },
  {
    title: "People and shopfloor",
    steps: [
      { label: "Skill scores" },
      { label: "Skill Matrix", projectId: "skill-matrix" },
      { label: "Operations Cell Board", projectId: "ops-cell-board" },
      { label: "HEX, ACM and Valve TVs" },
    ],
  },
  {
    title: "Shopfloor layout to TV operations: HEX",
    steps: [
      { label: "Shopfloor Layout", projectId: "shopfloor-layout" },
      { label: "TV Operations", projectId: "ops-cell-board" },
      { label: "HEX TV" },
    ],
  },
  {
    title: "Shopfloor layout to TV operations: ACM",
    steps: [
      { label: "Shopfloor Layout", projectId: "shopfloor-layout" },
      { label: "TV Operations", projectId: "ops-cell-board" },
      { label: "ACM TV" },
    ],
  },
  {
    title: "Shopfloor layout to TV operations: Valve",
    steps: [
      { label: "Shopfloor Layout", projectId: "shopfloor-layout" },
      { label: "TV Operations", projectId: "ops-cell-board" },
      { label: "Valve TV" },
    ],
  },
  {
    title: "Shipment shortages",
    steps: [
      { label: "Short-shipment data" },
      { label: "Short Shipment Tracker", projectId: "short-shipment-tracker" },
      { label: "One-page PDF report" },
    ],
  },
];
