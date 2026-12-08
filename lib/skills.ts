import type { ResolvedProject } from "./projects";

const groupOf: Record<string, string> = {
  "Excel VBA": "Automation",
  "Power BI": "Analytics",
  "Power Query": "Analytics",
  DAX: "Analytics",
  "Deneb (Vega)": "Analytics",
  "SAP MRP": "Data sources",
  "SAP exports": "Data sources",
  HTML: "Display",
  PowerPoint: "Display",
};
const alias: Record<string, string> = { "SAP MRP": "SAP data", "SAP exports": "SAP data" };
/** Folds near-duplicate tool names into one label. */
export const canonicalTool = (t: string) => alias[t] ?? t;
const groupOrder = ["Automation", "Analytics", "Data sources", "Display"];

export const shortName: Record<string, string> = {
  "spare-parts-analytics": "SPA",
  "skill-matrix": "Skill Matrix",
  "shipment-report-generator": "Shipment Report",
  "master-data-generator": "Master Data",
  "ops-cell-board": "Cell Board",
  "a380-kit-tracker": "A380 Tracker",
  "short-shipment-tracker": "Short Shipment",
  "shopfloor-layout": "Shopfloor Layout",
  "internship-presentation": "Presentation",
};

export interface SkillGroup {
  group: string;
  skills: { name: string; projects: { id: string; name: string }[] }[];
}

/** Groups every tool used across the projects, with the projects that used it. */
export function buildSkills(projects: ResolvedProject[]): SkillGroup[] {
  const map = new Map<string, Map<string, { id: string; name: string }[]>>();
  for (const p of projects) {
    for (const t of p.tech) {
      const group = groupOf[t] ?? "Other";
      const name = alias[t] ?? t;
      const g = map.get(group) ?? new Map<string, { id: string; name: string }[]>();
      const list: { id: string; name: string }[] = g.get(name) ?? [];
      if (!list.some((x) => x.id === p.id)) list.push({ id: p.id, name: shortName[p.id] ?? p.title });
      g.set(name, list);
      map.set(group, g);
    }
  }
  return [...map.keys()]
    .sort((a, b) => (groupOrder.indexOf(a) + 99) % 99 - (groupOrder.indexOf(b) + 99) % 99)
    .map((group) => ({
      group,
      skills: [...map.get(group)!.entries()]
        .map(([name, projects]) => ({ name, projects }))
        .sort((a, b) => b.projects.length - a.projects.length),
    }));
}
