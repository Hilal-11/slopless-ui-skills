export type SkillStatus = "available" | "planned";

export interface SkillEntry {
  id: string;
  name: string;
  description: string;
  status: SkillStatus;
}

export interface SkillLayer {
  code: string;
  name: string;
  summary: string;
  skills: SkillEntry[];
}

const planned = (id: string, name: string, description: string): SkillEntry => ({
  id,
  name,
  description,
  status: "planned",
});

export const layers: SkillLayer[] = [
  {
    code: "L0",
    name: "Foundations",
    summary: "Rules that hold in every framework",
    skills: [
      planned("spacing", "Spacing and layout", "One scale, real grids, consistent rhythm."),
      planned("typography", "Typography", "Type scale, weights, measure and hierarchy."),
      planned("color", "Color and contrast", "Semantic roles and readable pairs in both themes."),
      planned("states", "Component states", "Hover, focus, disabled, loading, empty and error."),
      planned("motion", "Motion", "Short, purposeful, and off when asked."),
      planned("microcopy", "Microcopy", "Labels, errors and empty states that say something."),
    ],
  },
  {
    code: "L1",
    name: "Platforms",
    summary: "Conventions users already know",
    skills: [
      planned("web", "Web", "Responsive layout, pointer and keyboard behavior."),
      planned("ios", "iOS", "Human Interface Guidelines, safe areas, Dynamic Type."),
      planned("android", "Android", "Material 3, edge-to-edge, predictive back."),
    ],
  },
  {
    code: "L2",
    name: "Frameworks",
    summary: "Idiomatic code for each stack",
    skills: [
      planned("nextjs", "Next.js and Tailwind", "Tokens, server components, loading UI."),
      planned("react-native", "React Native", "Pressable states, safe areas, native sheets."),
      planned("flutter", "Flutter", "ThemeData, extensions and adaptive widgets."),
      planned("swiftui", "SwiftUI", "Semantic fonts, materials and detents."),
      planned("compose", "Jetpack Compose", "Color schemes, shapes and Material components."),
    ],
  },
  {
    code: "L3",
    name: "Patterns",
    summary: "Screens people build every week",
    skills: [
      planned("forms", "Forms", "Labels, validation and submission feedback."),
      planned("data-table", "Data tables", "Density, sorting, selection and empty states."),
      planned("dashboard", "Dashboards", "Priorities first, charts that answer a question."),
      planned("onboarding", "Onboarding", "One idea per step, always skippable."),
    ],
  },
  {
    code: "L4",
    name: "Domains",
    summary: "What each industry expects",
    skills: [
      planned("fintech", "Fintech", "Numbers, trust and irreversible actions."),
      planned("ecommerce", "E-commerce", "Product, cart and checkout flows."),
    ],
  },
  {
    code: "L5",
    name: "Presets",
    summary: "A visual direction as tokens and rules",
    skills: [
      {
        id: "devtool-noir-agent-skill",
        name: "Devtool Noir",
        description: "Monochrome, hairline borders, one accent. This site uses it.",
        status: "available",
      },
      planned("editorial", "Editorial", "Serif display type and generous reading measure."),
      planned("swiss", "Swiss", "Strict grid, flat color, typographic hierarchy."),
      planned("dense", "Enterprise Dense", "Compact controls for people who live in the tool."),
    ],
  },
  {
    code: "L6",
    name: "Audit",
    summary: "Find and repair what already shipped",
    skills: [
      planned("de-slop", "De-slop", "Detects generic AI patterns and proposes fixes."),
      planned("accessibility", "Accessibility", "WCAG 2.2 AA checks for interface code."),
    ],
  },
];
