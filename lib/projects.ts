import fs from "node:fs";
import path from "node:path";
import { roots as defaultRoots, type RootKey } from "./config";

export type IconName =
  | "chart" | "users" | "truck" | "database" | "monitor" | "plane" | "package" | "presentation";

export type ProjectStatus =
  | "Ongoing"
  | "Completed"
  | "Completed but open for issue"
  | "Still in review"
  | "Needs review";

export interface Project {
  id: string;
  title: string;
  /** Short label shown above the title, e.g. "Power BI · Analytics". */
  category: string;
  /** One short sentence shown on the collapsed card. */
  summary: string;
  /** Full description, shown when the card is expanded. */
  description: string;
  /** Three short "what it does" points. */
  highlights: string[];
  tech: string[];
  icon: IconName;
  status?: ProjectStatus;
  /** Start date only (no finish dates). `order` sorts the timeline. */
  started?: { label: string; order: number };
  /** One-line problem and result, shown in the expanded card and the timeline. */
  before?: string;
  now?: string;
  /** Optional web links shown as buttons next to Copy path. */
  links?: { label: string; url: string }[];
  root: RootKey;
  /** Path relative to the root. Use "\\" separators. */
  path: string;
  /** Optional: several named places (each gets its own Copy path button). Replaces `path` on the card. */
  /** `cardButton`: also show a button with this text on the card that copies that file's path. */
  /** `openFolder`: in the pop-up, the path is a link to its folder. */
  locations?: { label: string; file?: string; path: string; cardButton?: string; openFolder?: boolean }[];
}

// Titles and descriptions are summarised from the Drive "Summary Project Logs".
// No internal figures or names are included. Real paths live in data/paths.local.json.
export const projects: Project[] = [
  {
    id: "spare-parts-analytics",
    title: "Spare Parts Analytics (SPA) Dashboard",
    category: "Power BI · Analytics",
    started: { label: "7 Sep 2026", order: 1 },
    before: "Spare-part shortages were tracked in a slow, multi-team Excel process.",
    now: "One daily-refreshed dashboard shows what is missing and what to buy.",
    summary: "Power BI dashboard showing procurement which spare parts are short.",
    description:
      "Replaces a slow, multi-team Excel routine for tracking aircraft spare-part shortages. Daily SAP MRP exports are prepared by a macro, loaded with Power Query into a DAX model and published with scheduled refresh, so procurement can see what is missing and what needs buying.",
    highlights: [
      "Live view plus historical snapshot browsing",
      "Shortage rules refined with the senior material planner",
      "Order tracking and drill-through by LRU",
    ],
    tech: ["Power BI", "Power Query", "DAX", "Excel VBA", "SAP MRP"],
    icon: "chart",
    links: [
      {
        label: "Data capture folder",
        url: "https://rtxusers-my.sharepoint.us/my?id=%2Fpersonal%2Fe40138585%5Fadxuser%5Fcom%2FDocuments%2FSpare%5FParts%5FAnalytics%2F01%5FRaw%5FDaily&sortField=LinkFilename&isAscending=true&viewid=7901e927%2Da56f%2D42af%2D9909%2D7c8bb6f9da4a&sharingv2=true&fromShare=true&FolderCTID=0x0120004E69228082B76A44A49BFFE7120B6260",
      },
      {
        label: "Power BI dashboard",
        url: "https://app.high.powerbigov.us/groups/d6fea8e4-4daa-4150-bd97-068c8ef4bb59/reports/e6ca6a77-5708-4172-a4d3-e3b8dda28e4f/a7f4af6f4bd5558ae745?ctid=7a18110d-ef9b-4274-acef-e62ab0fe28ed&experience=power-bi",
      },
      {
        label: "SPA Converter Macros",
        url: "ms-excel:ofe|u|file:///S:/Material/Mat_Internal/Reporting%20Husna/1.%20Logbook%20Material%20Master/SPA_Converter_Latest.xlsm",
      },
    ],
    status: "Completed but open for issue",
    root: "onedrive",
    path: "Spare_Parts_Analytics",
  },
  {
    id: "skill-matrix",
    title: "Skill Matrix",
    category: "Power BI · Workforce",
    started: { label: "24 Sep 2026", order: 2 },
    before: "Skill scores lived on printed forms, hard to compare across processes.",
    now: "Scores roll up into process maturity, weak skills and who needs supervision.",
    summary: "Process maturity, skill gaps and supervision needs in Excel and Power BI.",
    description:
      "Turns the printed skill-matrix forms into a scored Excel workbook and a Power BI report that answers three questions: how mature is each process, which skills have the fewest competent people, and who needs supervision. It covers the HEX, ACM and Valve areas.",
    highlights: [
      "Excel input form with VBA buttons",
      "Radar charts per team and per person",
      "Skill detail page to see who is competent",
    ],
    tech: ["Excel VBA", "Power Query", "DAX", "Deneb (Vega)", "Power BI"],
    icon: "users",
    status: "Completed",
    root: "network",
    path: "Projects\\Skill_Matrix",
    locations: [
      {
        label: "Macro data capture",
        file: "Skills_Matrix_Master.xlsm",
        path: "Projects\\Skill_Matrix\\Skill_Matrix_Master_Dashboard_Data",
      },
      {
        label: "Dashboard",
        file: "Prototype 2 Skill Matrix.pbix",
        path: "Projects\\Skill_Matrix",
        // Power BI files have no Office-style link to open them, so this copies the path.
        cardButton: "Copy dashboard path",
      },
    ],
  },
  {
    id: "shipment-report-generator",
    title: "Shipment Report Generator",
    category: "Excel Automation",
    started: { label: "12 Oct 2026", order: 3 },
    before: "Three SAP exports were opened and cross-checked by hand every day.",
    now: "One click builds the daily shipment working file.",
    summary: "One-click macro that builds the daily shipment report from SAP exports.",
    description:
      "Replaces a daily routine of opening three SAP exports one by one and cross-referencing them by hand. One click builds the working file of the daily shipment report from the latest billing, delivery and previous-day report, carrying yesterday's ETA forward.",
    highlights: [
      "Detects each file type from its name and ticks the newest",
      "Pulls ETA history from the previous report",
      "Modern buttons with a one-click Run all",
    ],
    tech: ["Excel VBA", "SAP exports"],
    icon: "truck",
    status: "Completed but open for issue",
    root: "network",
    path: "Projects\\Logbook_Material_Master",
    locations: [
      { label: "Macros", file: "Shipment_Report_Generator_Auto.xlsm", path: "Projects\\Logbook_Material_Master" },
    ],
  },
  {
    id: "master-data-generator",
    title: "Master Data Generator",
    category: "Excel Automation",
    started: { label: "13 Oct 2026", order: 4 },
    before: "Up to nine daily source files had to be combined by hand.",
    now: "One dated Master Data workbook is generated in three steps.",
    summary: "Merges up to nine daily source files into one dated Master Data workbook.",
    description:
      "Merges up to nine daily source workbooks into one dated Master Data file, with a row per material and a detailed sheet behind it. Built for planners who do not use macros, and tuned to stay fast on a network share.",
    highlights: [
      "Three-step flow: add folder, generate, download",
      "Edit Work sheet and tick-boxes for non-technical users",
      "Feeds other trackers such as the A380 Kit Tracker",
    ],
    tech: ["Excel VBA"],
    icon: "database",
    status: "Completed but open for issue",
    root: "network",
    path: "Projects\\Logbook_Material_Master",
    locations: [
      { label: "Macros", file: "Master Data Generator (Latest 13-11-2026).xlsm", path: "Projects\\Logbook_Material_Master" },
    ],
  },
  {
    id: "ops-cell-board",
    title: "Operations Cell Board Macros",
    category: "Shopfloor Display",
    started: { label: "20 Oct 2026", order: 5 },
    before: "Shopfloor boards needed manual updates to show current numbers.",
    now: "Excel edits publish straight to each cell's TV.",
    summary: "Excel-driven dashboards and slides published live to the shopfloor TVs.",
    description:
      "One Excel control workbook publishes live dashboards, loop slides and a skill matrix to three shopfloor TVs, one each for HEX, ACM and Valve. The manager edits Excel files and the boards update from them, with no manual web work.",
    highlights: [
      "A control sheet picks what each TV shows",
      "Own colour theme and page per process",
      "Run log to catch and trace errors",
    ],
    tech: ["Excel VBA", "HTML", "PowerPoint"],
    icon: "monitor",
    status: "Completed",
    root: "network",
    path: "Projects\\OpsCellBoardMacros_kit",
    locations: [
      {
        label: "Macros for data capture & control for index (TV)",
        file: "OpsCellBoardMacros.xlsm",
        path: "Projects\\OpsCellBoardMacros_kit",
        openFolder: true,
      },
      { label: "Index file", file: "index", path: "Projects\\OpsCellBoardMacros_kit" },
      // A folder has no Office-style link to open it, so this copies the path.
      { label: "PowerPoint slides", path: "Projects\\OpsCellBoardMacros_kit\\PowerPoint", cardButton: "PowerPoint", openFolder: true },
    ],
  },
  {
    id: "a380-kit-tracker",
    title: "A380 Kit Tracker",
    category: "Planning Tracker",
    started: { label: "~5 Nov 2026", order: 6 },
    before: "Each kit part was looked up by hand in the daily Master Data file.",
    now: "A macro fills the RH, LH and supporting-part tables in one run.",
    summary: "Excel tracker for A380 kit parts, filled by macro from the daily Master Data.",
    description:
      "An Excel tracker for A380 kit parts, split into the right-hand kit, the left-hand kit and the other parts that support them. A macro fills it from the daily Master Data workbooks, and the standard work is documented for the team.",
    highlights: [
      "Three groups tracked in one workbook",
      "Filled by macro from daily Master Data",
      "Standard work written down for handover",
    ],
    tech: ["Excel VBA"],
    icon: "plane",
    status: "Completed",
    root: "network",
    path: "Projects\\Planning_2026",
    locations: [{ label: "Macros", file: "A380_Kit_Tracker.xlsm", path: "Projects\\Planning_2026" }],
  },
  {
    id: "short-shipment-tracker",
    title: "Short Shipment Tracker",
    category: "Reporting",
    started: { label: "11 Nov 2026", order: 7 },
    before: "Short shipments were hard to see, yet they blocked invoicing.",
    now: "KPIs, aging and a one-page PDF come from one button press.",
    summary: "Turns short-shipment data into KPIs, aging charts and a one-page PDF.",
    description:
      "When received quantities fall short of what was ordered, invoicing is blocked until the missing items arrive. Paste or type the data, press one button, and the tool builds KPIs, aging tables and charts, then exports a one-page PDF for the manager.",
    highlights: [
      "Aging view of items still not received",
      "A4 portrait PDF export in one click",
      "Colours and formatting stay editable",
    ],
    tech: ["Excel VBA"],
    icon: "package",
    status: "Completed",
    root: "network",
    path: "Projects\\Short_Shipment_Tracker",
    locations: [{ label: "Macros", file: "Short Shipment Report (13-11-26).xlsm", path: "Projects\\Short_Shipment_Tracker" }],
  },
  {
    id: "shopfloor-layout",
    title: "Shopfloor Layout: Valve & ACM",
    category: "Presentation",
    started: { label: "12 Nov 2026", order: 8 },
    before: "The shopfloor layout needed to be enhanced across the process areas.",
    now: "An updated layout deck covers Valve and ACM. HEX is still to be completed.",
    summary: "Valve and ACM layouts are in. The HEX layout is not complete yet.",
    description:
      "The latest shopfloor layout presentation, kept alongside the Operations Cell Board material it supports. The Valve and ACM areas are in; the HEX layout is not complete yet and the deck still needs review.",
    highlights: [
      "Valve and ACM areas on one deck",
      "HEX layout still to be completed",
      "Still needs review before it is final",
    ],
    tech: ["PowerPoint"],
    icon: "presentation",
    status: "Needs review",
    root: "network",
    path: "Projects",
    locations: [{ label: "PowerPoint", file: "Shopfloor_Latest_Layout_Valve_ACM.pptx", path: "Projects" }],
  },
];

interface LocalOverride {
  roots?: Partial<Record<RootKey, string>>;
  projects?: Record<string, { root?: RootKey; path?: string; locations?: string[] }>;
}

/** SharePoint links (backup folder and reports), read from data/links.json. */
interface LocalLinks {
  /** Link to the backup folder that holds all project files (opened in a new tab). */
  backupUrl?: string;
  /** Flow links shown above the reports on the hero card. */
  flows?: { label: string; url: string }[];
  /** Report documents shown as buttons on the hero card. */
  reports?: { label: string; url: string }[];
}

function loadLinks(): LocalLinks {
  const file = path.join(process.cwd(), "data", "links.json");
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as LocalLinks;
  } catch {
    return {}; // no links file: the link buttons are not shown
  }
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
  resolvedLocations?: { label: string; file?: string; fullPath: string; cardButton?: string; folder?: { path: string; url: string } }[];
  /** Full path of the card's main file (first location with a file name), else the project folder. */
  primaryPath: string;
  /** Office link that opens primaryPath in Excel, PowerPoint or Word. Undefined for other file types. */
  openUri?: string;
}

const OFFICE_SCHEMES: Record<string, string> = {
  xlsm: "ms-excel", xlsx: "ms-excel", xlsb: "ms-excel", xls: "ms-excel",
  pptx: "ms-powerpoint", ppt: "ms-powerpoint",
  docx: "ms-word", doc: "ms-word",
};

/** Turns "S:\a\b c.xlsm" into "file:///S:/a/b%20c.xlsm" and "\\\\server\\share\\x" into "file://server/share/x". */
function toFileUrl(winPath: string): string {
  const s = winPath.replace(/\\/g, "/");
  if (/^[A-Za-z]:/.test(s)) {
    return "file:///" + s.slice(0, 2) + s.slice(2).split("/").map(encodeURIComponent).join("/");
  }
  return "file:" + s.split("/").map(encodeURIComponent).join("/");
}

/**
 * Office URI scheme: browsers block plain file:// links from a web page, but Office
 * registers ms-excel:/ms-powerpoint:/ms-word: handlers that a click can open.
 * Chrome and Edge ask once to open the app. Not verified in Chrome or Edge yet.
 */
export function officeOpenUri(winPath: string): string | undefined {
  const scheme = OFFICE_SCHEMES[winPath.split(".").pop()?.toLowerCase() ?? ""];
  return scheme ? `${scheme}:ofe|u|${toFileUrl(winPath)}` : undefined;
}

/** Runs at build time only (server side). Undefined when no backupUrl is set in data/links.json. */
export function getBackupUrl(): string | undefined {
  const url = loadLinks().backupUrl?.trim();
  return url ? url : undefined;
}

/** Runs at build time only (server side). Empty when no flows are set in data/links.json. */
export function getFlows(): { label: string; url: string }[] {
  return (loadLinks().flows ?? []).filter((r) => r.label && r.url);
}

/** Runs at build time only (server side). Empty when no reports are set in data/links.json. */
export function getReports(): { label: string; url: string }[] {
  return (loadLinks().reports ?? []).filter((r) => r.label && r.url);
}

/** Runs at build time only (server side). */
export function getProjects(): ResolvedProject[] {
  const override = loadOverride();
  const roots = { ...defaultRoots, ...override.roots };
  const clean = (x: string) => x.replace(/^[\\/]+|[\\/]+$/g, "");
  const join = (root: RootKey, ...parts: string[]) =>
    [roots[root].replace(/[\\/]+$/, ""), ...parts.map(clean).filter(Boolean)].join("\\");

  return projects.map((p) => {
    const o = override.projects?.[p.id];
    const root = o?.root ?? p.root;
    const fullPath = join(root, o?.path ?? p.path);
    const resolvedLocations = p.locations?.map((l, i) => {
      const dir = join(root, o?.locations?.[i] ?? l.path);
      return {
        label: l.label,
        file: l.file,
        cardButton: l.cardButton,
        // With a file name, copy the full file path (folder + file). Without one, copy the folder.
        fullPath: l.file ? join(root, o?.locations?.[i] ?? l.path, l.file) : dir,
        folder: l.openFolder ? { path: dir, url: toFileUrl(dir) } : undefined,
      };
    });
    const primary = resolvedLocations?.find((l) => l.file);
    const primaryPath = primary?.fullPath ?? fullPath;
    return { ...p, fullPath, resolvedLocations, primaryPath, openUri: primary ? officeOpenUri(primary.fullPath) : undefined };
  });
}
