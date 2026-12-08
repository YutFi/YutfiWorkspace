// Short, non-confidential takeaways from the project logs.
export const lessons: { title: string; text: string; from: string[] }[] = [
  {
    title: "Count shared fields once per material",
    text: "Stock and PO values repeat across rows of the same material. Take one value per material, not a sum, or every total is inflated.",
    from: ["SPA"],
  },
  {
    title: "Set the date locale explicitly",
    text: "Day-first dates are mis-read with default US settings. Setting the culture in the query avoids wrong dates.",
    from: ["SPA"],
  },
  {
    title: "Check for silent blanks",
    text: "A small header difference returns empty values instead of an error, so new files need a quick check for blank columns.",
    from: ["SPA"],
  },
  {
    title: "Confirm the rule with the business owner early",
    text: "The shortage rule changed twice after review. Agreeing what each field means first saves rework later.",
    from: ["SPA", "Skill Matrix"],
  },
  {
    title: "Plan handover storage early",
    text: "Files kept in a personal account disappear when it closes. Team-owned storage should be the plan from the start.",
    from: ["SPA", "Skill Matrix"],
  },
  {
    title: "Test each layer before the next",
    text: "Check the query, the model, the columns, the measures and then the visuals, using dummy data that matches the real schema.",
    from: ["SPA", "Skill Matrix"],
  },
  {
    title: "One setup macro beats one-off fixes",
    text: "A single macro that rebuilds everything is easier to use than separate fix macros that can be missed.",
    from: ["A380 Tracker"],
  },
  {
    title: "Keep changing lists in sheets, not code",
    text: "Part lists and prices live in a sheet anyone can edit, so changes never need a code edit.",
    from: ["A380 Tracker"],
  },
];
