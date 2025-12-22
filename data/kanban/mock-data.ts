import { ColumnData, TaskItem } from "@/shared/kanban";

export const MOCK_TASKS: TaskItem[] = [
  { id: "t1", title: "Implement Auth Flow with Firebase", description: "Set up sign-in, sign-up, and session management using Firebase Authentication hooks.", date: "01/05/2026", statusColor: "red", assignedTo: "Alice" },
  { id: "t2", title: "Define Core Database Schema", description: "Finalize structure for Tasks, Users, and Columns in Firestore/Supabase.", date: "01/06/2026", statusColor: "red", assignedTo: "Bob" },
  { id: "t3", title: "Design Mobile-First Layout for Dashboard", description: "Ensure the Kanban and Analytics views are fully responsive below 640px.", date: "01/07/2026", statusColor: "red", assignedTo: "Charlie" },
  { id: "t4", title: "Research DND Library Options", description: "Evaluate react-beautiful-dnd vs. @dnd-kit for drag-and-drop implementation.", date: "01/08/2026", statusColor: "red", assignedTo: "Alice" },
  { id: "t5", title: "Create Reusable Button Component", description: "Develop primary, secondary, and disabled button variants with hover states.", date: "01/09/2026", statusColor: "red", assignedTo: "David" },
  { id: "t6", title: "Set up Tailwind CSS Configuration", description: "Define custom colors, fonts, and ensure utility classes are properly purged.", date: "01/10/2026", statusColor: "red", assignedTo: "David" },
  { id: "t7", title: "Refactor API Data Handling Hooks", description: "Abstract data fetching and mutation logic into custom React query hooks.", date: "01/11/2026", statusColor: "yellow", assignedTo: "Alice" },
  { id: "t8", title: "Implement Basic Task Filtering", description: "Add filtering by assignedTo and statusColor to the Kanban view.", date: "01/12/2026", statusColor: "yellow", assignedTo: "Bob" },
  { id: "t9", title: "Write Unit Tests for Task Card", description: "Test rendering, status color mapping, and the click handler for the delete button.", date: "01/13/2026", statusColor: "yellow", assignedTo: "Charlie" },
  { id: "t10", title: "Fix Header Responsiveness Bug", description: "Address horizontal scroll issue that appears on iPhone SE when User ID is visible.", date: "01/14/2026", statusColor: "yellow", assignedTo: "David" },
  { id: "t11", title: "Draft Content for Analytics View", description: "Placeholder text and chart components needed for initial view presentation.", date: "01/15/2026", statusColor: "yellow", assignedTo: "Alice" },
  { id: "t12", title: "Connect Task Card to Detail Modal", description: "Implement onClick logic to open a modal displaying full task details.", date: "01/16/2026", statusColor: "yellow", assignedTo: "Bob" },
  { id: "t13", title: "Set Up CI/CD Pipeline", description: "Configure GitHub Actions or equivalent for automated testing and deployment previews.", date: "01/17/2026", statusColor: "yellow", assignedTo: "Charlie" },
  { id: "t14", title: "Final Code Review and Linting", description: "Run linters, formatters, and ensure all code adheres to project standards.", date: "01/18/2026", statusColor: "yellow", assignedTo: "Team Lead" },
  { id: "t15", title: "Performance Testing on Load", description: "Test board performance with 50+ tasks per column on a low-end device.", date: "01/19/2026", statusColor: "yellow", assignedTo: "Team Lead" },
  { id: "t16", title: "Dependency Auditing and Cleanup", description: "Remove unused packages and update vulnerable dependencies.", date: "01/20/2026", statusColor: "yellow", assignedTo: "David" },
  { id: "t17", title: "Database Migration Complete", description: "All initial data successfully transferred and indexed.", date: "01/21/2026", statusColor: "green", assignedTo: "Bob" },
  { id: "t18", title: "Component Library Documentation", description: "Generated Storybook documentation for all reusable components.", date: "01/22/2026", statusColor: "green", assignedTo: "Alice" },
  { id: "t19", title: "Initial Deployment to Staging", description: "Application is live and accessible on the staging environment URL.", date: "01/23/2026", statusColor: "green", assignedTo: "Charlie" },
  { id: "t20", title: "Client Kick-off Meeting", description: "Presented the working prototype and gathered initial feedback.", date: "01/24/2026", statusColor: "green", assignedTo: "Team Lead" },
  { id: "t21", title: "Waiting for Design Assets", description: "Cannot proceed with final styling until vector icons and font files are received.", date: "01/25/2026", statusColor: "yellow", assignedTo: "Design Team" },
  { id: "t22", title: "External API Downtime", description: "Third-party service is experiencing an outage, blocking feature integration.", date: "01/26/2026", statusColor: "yellow", assignedTo: "Bob" },
];

export const MOCK_COLUMNS: ColumnData[] = [
  {
    id: "todo",
    title: "To Do",
    headerColor: "red",
    tasks: MOCK_TASKS.filter(t => t.statusColor === "red"),
    taskCount: MOCK_TASKS.filter(t => t.statusColor === "red").length,
  },
  {
    id: "inprogress",
    title: "In Progress",
    headerColor: "yellow",
    tasks: MOCK_TASKS.filter(t => t.statusColor === "yellow"),
    taskCount: MOCK_TASKS.filter(t => t.statusColor === "yellow").length,
  },
  {
    id: "review",
    title: "Code Review",
    headerColor: "yellow",
    tasks: MOCK_TASKS.filter(t => t.statusColor === "yellow"),
    taskCount: MOCK_TASKS.filter(t => t.statusColor === "yellow").length,
  },
  {
    id: "done",
    title: "Done",
    headerColor: "green",
    tasks: MOCK_TASKS.filter(t => t.statusColor === "green"),
    taskCount: MOCK_TASKS.filter(t => t.statusColor === "green").length,
  },
];