import fs from "node:fs";
import path from "node:path";
import { roots as defaultRoots, PROTOCOL, type RootKey } from "./config";

export type IconName =
  | "chart" | "users" | "truck" | "database" | "monitor" | "plane" | "package" | "presentation";

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  icon: IconName;
  status?: "Completed" | "Ongoing";
  root: RootKey;
  /** Path relative to the root. Use "\" separators. */
  path: string;
  /** "file" opens the containing folder with the file highlighted (it never runs the file). */
  kind: "folder" | "file";
}

// Titles/descriptions come from the Drive "Summary Project Logs".
// The paths below are generic placeholders: real ones go in data/paths.local.json.
export const projects: Project[] = [
  {
    id: "spare-parts-analytics",
    title: "Spare Parts Analytics (SPA) Dashboard",
    description:
      "Power BI dashboard that turns daily SAP MRP exports into a live view of spare-part shortages, with snapshot history for the procurement team.",
    tech: ["Power BI", "Power Query", "SAP MRP"],
    icon: "chart",
    status: "Ongoing",
    root: "onedrive",
    path: "Spare_Parts_Analytics",
    kind: "folder",
  },
  {
    id: "skill-matrix",
    title: "Skill Matrix",
    description:
      "Excel scoring workbook plus Power BI overview showing process maturity (HEX, ACM, Valve), weakest skills and who needs supervision.",
    tech: ["Excel", "Power BI"],
    icon: "users",
    status: "Ongoing",
    root: "network",
    path: "Projects\\Skill_Matrix",
    kind: "folder",
  },
  {
    id: "shipment-report-generator",
    title: "Shipment Report Generator",
    description:
      "One-click VBA macro that builds the daily shipment report from SAP billing, delivery and previous-report exports, replacing manual cross-checking.",
    tech: ["Excel VBA", "SAP exports"],
    icon: "truck",
    status: "Ongoing",
    root: "network",
    path: "Projects\\Shipment_Report_Generator_Auto.xlsm",
    kind: "file",
  },
  {
    id: "master-data-generator",
    title: "Master Data Generator",
    description:
      "VBA macro that merges up to nine daily source files into a single daily Master Data workbook for materials planners.",
    tech: ["Excel VBA"],
    icon: "database",
    status: "Ongoing",
    root: "network",
    path: "Projects\\Master_Data_Generator.xlsm",
    kind: "file",
  },
  {
    id: "ops-cell-board",
    title: "Operations Cell Board Macros",
    description:
      "Excel-driven dashboards, slides and skill matrix published to the shopfloor TVs for the HEX, ACM and Valve cells.",
    tech: ["Excel VBA", "HTML"],
    icon: "monitor",
    status: "Ongoing",
    root: "network",
    path: "Projects\\OpsCellBoardMacros_kit",
    kind: "folder",
  },
  {
    id: "a380-kit-tracker",
    title: "A380 Kit Tracker",
    description:
      "Excel tracker for A380 kit parts, filled by a macro from the daily Master Data workbooks.",
    tech: ["Excel VBA"],
    icon: "plane",
    status: "Ongoing",
    root: "network",
    path: "Projects\\A380_Kit_Tracker.xlsm",
    kind: "file",
  },
  {
    id: "short-shipment-tracker",
    title: "Short Shipment Tracker",
    description:
      "Excel VBA tool that turns short-shipment data into a KPI, aging and chart report exported as a one-page PDF for the manager.",
    tech: ["Excel VBA"],
    icon: "package",
    status: "Ongoing",
    root: "network",
    path: "Projects\\Short_Shipment_Report.xlsm",
    kind: "file",
  },
  {
    id: "shopfloor-layout",
    title: "Shopfloor Layout: Valve & ACM",
    description:
      "Latest shopfloor layout presentation for the Valve and ACM process areas.",
    tech: ["PowerPoint"],
    icon: "presentation",
    root: "network",
    path: "Projects\\Shopfloor_Latest_Layout_Valve_ACM.pptx",
    kind: "file",
  },
];

interface LocalOverride {
  roots?: Partial<Record<RootKey, string>>;
  projects?: Record<string, { root?: RootKey; path?: string }>;
}

function loadOverride(): LocalOverride {
  const file = path.join(process.cwd(), "data", "paths.local.json");
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as LocalOverride;
  } catch {
    return {}; // no private file: placeholders are used
  }
}

export interface ResolvedProject extends Project {
  fullPath: string;
  openUrl: string;
}

/** Runs at build time only (server side). */
export function getProjects(): ResolvedProject[] {
  const override = loadOverride();
  const roots = { ...defaultRoots, ...override.roots };
  return projects.map((p) => {
    const o = override.projects?.[p.id];
    const root = o?.root ?? p.root;
    const rel = (o?.path ?? p.path).replace(/^[\\/]+/, "");
    const fullPath = `${roots[root].replace(/[\\/]+$/, "")}\\${rel}`;
    return {
      ...p,
      fullPath,
      openUrl: `${PROTOCOL}://open?kind=${p.kind}&path=${encodeURIComponent(fullPath)}`,
    };
  });
}
