import { Team } from "@/shared/team";

export const MOCK_TEAMS: Team[] = [
  { id: "t-1", name: "Product Dev Team", projects: [{ id: "p-1", name: "Alpha Release" }, { id: "p-2", name: "V3 Core Platform" }] },
  { id: "t-2", name: "Marketing Strategy", projects: [{ id: "p-3", name: "Q1 Campaign" }, { id: "p-4", name: "Brand Refresh" }] },
  { id: "t-3", name: "Data Science Unit", projects: [{ id: "p-5", name: "Model Optimization" }] },
];

export const MOCK_TEAM_MEMBERS = [
  { id: "1", name: "Alice" },
  { id: "2", name: "Bob" },
  { id: "3", name: "Charlie" },
  { id: "4", name: "David" },
  { id: "5", name: "Team Lead" },
];