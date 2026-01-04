import { IColumnData, ITaskItem } from "@/shared/kanban";

export const MOCK_TASKS: (ITaskItem)[] = [
  // --- PROJECT P-1: Alpha Release (Product Dev Team) ---
  { id: "p1-t1", title: "Implement Auth Flow with Firebase and Firebase and Firebase", description: "Set up sign-in, sign-up, and session management using Firebase Authentication hooks.", date: "01/01/2026", statusColor: "red", assignedTo: "Alice", projectId: "p-1" },
  { id: "p1-t2", title: "Define Core Database Schema", description: "Finalize structure for Tasks, Users, and Columns in Firestore/Supabase.", date: "01/01/2026", statusColor: "red", assignedTo: "Bob", projectId: "p-1" },
  { id: "p1-t3", title: "Design Mobile-First Layout for Dashboard", description: "Ensure the Kanban and Analytics views are fully responsive below 640px.", date: "01/01/2026", statusColor: "red", assignedTo: "Charlie", projectId: "p-1" },
  { id: "p1-t4", title: "Research DND Library Options", description: "Evaluate react-beautiful-dnd vs. @dnd-kit for drag-and-drop implementation.", date: "02/01/2026", statusColor: "red", assignedTo: "Alice", projectId: "p-1" },
  { id: "p1-t5", title: "Create Reusable Button Component", description: "Develop primary, secondary, and disabled button variants with hover states.", date: "01/01/2026", statusColor: "red", assignedTo: "David", projectId: "p-1" },
  { id: "p1-t6", title: "Set up Tailwind CSS Configuration", description: "Define custom colors, fonts, and ensure utility classes are properly purged.", date: "04/01/2026", statusColor: "red", assignedTo: "David", projectId: "p-1" },

  { id: "p1-t7", title: "Refactor API Data Handling Hooks", description: "Abstract data fetching and mutation logic into custom React query hooks.", date: "01/11/2026", statusColor: "yellow", assignedTo: "Alice", projectId: "p-1" },
  { id: "p1-t8", title: "Implement Basic Task Filtering", description: "Add filtering by assignedTo and statusColor to the Kanban view.", date: "01/12/2026", statusColor: "yellow", assignedTo: "Bob", projectId: "p-1" },
  { id: "p1-t9", title: "Write Unit Tests for Task Card", description: "Test rendering, status color mapping, and the click handler for the delete button.", date: "01/13/2026", statusColor: "yellow", assignedTo: "Charlie", projectId: "p-1" },
  { id: "p1-t10", title: "Fix Header Responsiveness Bug", description: "Address horizontal scroll issue that appears on iPhone SE when User ID is visible.", date: "01/02/2026", statusColor: "yellow", assignedTo: "David", projectId: "p-1" },
  { id: "p1-t11", title: "Draft Content for Analytics View", description: "Placeholder text and chart components needed for initial view presentation.", date: "01/02/2026", statusColor: "yellow", assignedTo: "Alice", projectId: "p-1" },
  { id: "p1-t12", title: "Connect Task Card to Detail Modal", description: "Implement onClick logic to open a modal displaying full task details.", date: "01/02/2026", statusColor: "yellow", assignedTo: "Bob", projectId: "p-1" },
  { id: "p1-t13", title: "Set Up CI/CD Pipeline", description: "Configure GitHub Actions or equivalent for automated testing and deployment previews.", date: "01/02/2026", statusColor: "yellow", assignedTo: "Charlie", projectId: "p-1" },
  { id: "p1-t14", title: "Final Code Review and Linting", description: "Run linters, formatters, and ensure all code adheres to project standards.", date: "01/02/2026", statusColor: "yellow", assignedTo: "Team Lead", projectId: "p-1" },
  { id: "p1-t15", title: "Performance Testing on Load", description: "Test board performance with 50+ tasks per column on a low-end device.", date: "01/02/2026", statusColor: "yellow", assignedTo: "Team Lead", projectId: "p-1" },
  { id: "p1-t16", title: "Dependency Auditing and Cleanup", description: "Remove unused packages and update vulnerable dependencies.", date: "01/02/2026", statusColor: "yellow", assignedTo: "David", projectId: "p-1" },

  { id: "p1-t17", title: "Database Migration Complete", description: "All initial data successfully transferred and indexed.", date: "01/02/2026", statusColor: "green", assignedTo: "Bob", projectId: "p-1" },
  { id: "p1-t18", title: "Component Library Documentation", description: "Generated Storybook documentation for all reusable components.", date: "01/02/2026", statusColor: "green", assignedTo: "Alice", projectId: "p-1" },
  { id: "p1-t19", title: "Initial Deployment to Staging", description: "Application is live and accessible on the staging environment URL.", date: "01/02/2026", statusColor: "green", assignedTo: "Charlie", projectId: "p-1" },
  { id: "p1-t20", title: "Client Kick-off Meeting", description: "Presented the working prototype and gathered initial feedback.", date: "01/24/2026", statusColor: "green", assignedTo: "Team Lead", projectId: "p-1" },
  { id: "p1-t21", title: "Code Review of Auth Module", description: "Review implementation of authentication flow and ensure secure handling.", date: "01/25/2026", statusColor: "blue", assignedTo: "Bob", projectId: "p-1" },
  { id: "p1-t22", title: "UI/UX Review for Dashboard", description: "Review mobile-first dashboard layout and provide feedback.", date: "01/26/2026", statusColor: "blue", assignedTo: "Charlie", projectId: "p-1" },
  { id: "p1-t23", title: "Test API Error Handling", description: "Ensure all API responses are correctly handled in UI and error states.", date: "01/27/2026", statusColor: "blue", assignedTo: "Alice", projectId: "p-1" },

  // --- PROJECT P-2: V3 Core Platform (Product Dev Team) ---
  { id: "p2-t1", title: "Define Microservices Architecture", description: "Document the split and interaction between core services and API gateway.", date: "02/01/2026", statusColor: "red", assignedTo: "Bob", projectId: "p-2" },
  { id: "p2-t2", title: "POC: Implement GraphQL Endpoint", description: "Proof of concept for replacing existing REST endpoints with GraphQL.", date: "02/05/2026", statusColor: "red", assignedTo: "Alice", projectId: "p-2" },
  { id: "p2-t3", title: "Set up Serverless Lambda Functions", description: "Configure and deploy three initial serverless functions for background processing.", date: "02/08/2026", statusColor: "red", assignedTo: "Charlie", projectId: "p-2" },
  { id: "p2-t4", title: "Review Scalability Benchmarks", description: "Analyze performance reports for current load and plan scaling strategy for 5x traffic.", date: "02/10/2026", statusColor: "red", assignedTo: "David", projectId: "p-2" },

  { id: "p2-t5", title: "Integrate New Telemetry System", description: "Replace old logging library with Prometheus and Grafana setup.", date: "02/12/2026", statusColor: "yellow", assignedTo: "Charlie", projectId: "p-2" },
  { id: "p2-t6", title: "Build Kubernetes Deployment Manifests", description: "Create and validate K8s files for staging and production environments.", date: "02/15/2026", statusColor: "yellow", assignedTo: "Bob", projectId: "p-2" },
  { id: "p2-t7", title: "Create Feature Flag Management Interface", description: "Implement UI for enabling/disabling new features for specific user groups.", date: "02/18/2026", statusColor: "yellow", assignedTo: "Alice", projectId: "p-2" },

  { id: "p2-t8", title: "Security Audit of User API", description: "Run vulnerability scans and fix identified high-priority security flaws.", date: "02/20/2026", statusColor: "green", assignedTo: "Team Lead", projectId: "p-2" },
  { id: "p2-t9", title: "Automated Backup Configuration", description: "Ensure daily backups are running and successfully tested for restoration.", date: "02/22/2026", statusColor: "green", assignedTo: "Charlie", projectId: "p-2" },

  { id: "p2-t10", title: "API Endpoint Review", description: "Verify GraphQL endpoint schema and resolvers before production.", date: "02/25/2026", statusColor: "blue", assignedTo: "Alice", projectId: "p-2" },
  { id: "p2-t11", title: "Microservices Integration Review", description: "Check communication between services for correct request/response handling.", date: "02/26/2026", statusColor: "blue", assignedTo: "Charlie", projectId: "p-2" },

  // --- PROJECT P-3: Q1 Campaign (Marketing Strategy) ---
  { id: "p3-t1", title: "Finalize Ad Copy", description: "Review and approve copy for social channels.", date: "02/01/2026", statusColor: "red", assignedTo: "Marketer A", projectId: "p-3" },
  { id: "p3-t2", title: "Design Landing Page Mockup", description: "Create mockups for campaign landing page.", date: "02/02/2026", statusColor: "red", assignedTo: "Designer B", projectId: "p-3" },

  { id: "p3-t3", title: "Set Up Analytics Tracking", description: "Configure GA4 events for conversion tracking.", date: "02/03/2026", statusColor: "yellow", assignedTo: "Analyst C", projectId: "p-3" },
  { id: "p3-t4", title: "A/B Test Email Subject Lines", description: "Run test campaign with three different subject lines to optimize open rates.", date: "02/05/2026", statusColor: "yellow", assignedTo: "Marketer A", projectId: "p-3" },
  { id: "p3-t5", title: "Configure CRM Integration", description: "Ensure new leads from the landing page are correctly synced to Salesforce.", date: "02/07/2026", statusColor: "yellow", assignedTo: "Analyst C", projectId: "p-3" },

  { id: "p3-t6", title: "Launch Initial Ad Spend", description: "Begin test campaigns on Facebook and Google.", date: "02/09/2026", statusColor: "green", assignedTo: "Marketer A", projectId: "p-3" },
  { id: "p3-t7", title: "Internal Campaign Review", description: "Hold meeting to assess initial performance metrics and adjust budget.", date: "02/10/2026", statusColor: "green", assignedTo: "Team Lead", projectId: "p-3" },

  // --- PROJECT P-4: Brand Refresh (Marketing Strategy) ---
  { id: "p4-t1", title: "Logo Redesign Review", description: "Present final three logo options to stakeholders for selection.", date: "03/01/2026", statusColor: "red", assignedTo: "Designer B", projectId: "p-4" },
  { id: "p4-t2", title: "Photography Style Guide Creation", description: "Document rules for image usage, filtering, and tone across all channels.", date: "03/03/2026", statusColor: "red", assignedTo: "Marketer A", projectId: "p-4" },
  { id: "p4-t3", title: "Finalize New Primary Color Palette", description: "Obtain final HEX/RGB/CMYK codes for the new color set.", date: "03/05/2026", statusColor: "red", assignedTo: "Designer B", projectId: "p-4" },
  { id: "p3-t8", title: "Creative Assets Review", description: "Review ad creatives for brand compliance.", date: "02/12/2026", statusColor: "blue", assignedTo: "Marketer A", projectId: "p-3" },
  { id: "p3-t9", title: "Email Template QA", description: "Check A/B test email templates for design issues and broken links.", date: "02/13/2026", statusColor: "blue", assignedTo: "Analyst C", projectId: "p-3" },

  { id: "p4-t4", title: "Update Brand Guidelines Document", description: "Incorporate new color palettes, typography, and voice standards.", date: "03/08/2026", statusColor: "yellow", assignedTo: "Marketer A", projectId: "p-4" },
  { id: "p4-t5", title: "Apply Refresh to Social Media Templates", description: "Update all reusable graphics and templates for Instagram, LinkedIn, and X.", date: "03/12/2026", statusColor: "yellow", assignedTo: "Designer B", projectId: "p-4" },
  { id: "p4-t6", title: "Review Legal and Trademark Filings", description: "Ensure all new visual elements comply with legal requirements.", date: "03/15/2026", statusColor: "yellow", assignedTo: "Legal Team", projectId: "p-4" },

  { id: "p4-t7", title: "Replace All Website Assets", description: "Update all imagery, icons, and logos across the corporate website.", date: "03/20/2026", statusColor: "green", assignedTo: "Web Dev Team", projectId: "p-4" },
  { id: "p4-t8", title: "Internal Training on New Voice", description: "Conduct session for content creators on the updated brand voice and tone.", date: "03/25/2026", statusColor: "green", assignedTo: "Marketer A", projectId: "p-4" },
  { id: "p4-t9", title: "Website Refresh QA", description: "Ensure all refreshed website assets render correctly across browsers.", date: "03/28/2026", statusColor: "blue", assignedTo: "Web Dev Team", projectId: "p-4" },
  { id: "p4-t10", title: "Social Media Template Review", description: "Confirm all templates match brand guidelines.", date: "03/29/2026", statusColor: "blue", assignedTo: "Marketer A", projectId: "p-4" },

  // --- PROJECT P-5: Model Optimization (Data Science Unit) ---
  { id: "p5-t1", title: "Data Cleaning Pipeline Setup", description: "Implement automated data scrubbing and normalization jobs for input data.", date: "04/01/2026", statusColor: "red", assignedTo: "Data Engineer X", projectId: "p-5" },
  { id: "p5-t2", title: "Evaluate Hyperparameter Tuning Frameworks", description: "Compare Keras Tuner, Optuna, and Ray Tune for current models.", date: "04/05/2026", statusColor: "red", assignedTo: "Data Scientist Y", projectId: "p-5" },
  { id: "p5-t3", title: "Acquire New Training Dataset", description: "Source and validate 500GB of new domain-specific training data.", date: "04/08/2026", statusColor: "red", assignedTo: "Data Engineer X", projectId: "p-5" },
  { id: "p5-t4", title: "Review Feature Selection Strategy", description: "Identify and remove low-impact features to reduce model complexity and training time.", date: "04/10/2026", statusColor: "red", assignedTo: "Data Scientist Y", projectId: "p-5" },

  { id: "p5-t5", title: "Run Model Training Batch 3", description: "Execute training on the latest cleaned dataset with updated parameters.", date: "04/15/2026", statusColor: "yellow", assignedTo: "Data Scientist Y", projectId: "p-5" },
  { id: "p5-t6", title: "Set up A/B Test Deployment Environment", description: "Configure environment to allow side-by-side comparison of old and new model in production.", date: "04/20/2026", statusColor: "yellow", assignedTo: "Data Engineer X", projectId: "p-5" },
  { id: "p5-t7", title: "Analyze Bias and Fairness Metrics", description: "Evaluate model performance across different demographic groups to ensure fairness.", date: "04/25/2026", statusColor: "yellow", assignedTo: "Data Scientist Y", projectId: "p-5" },

  { id: "p5-t8", title: "Document Performance Gains", description: "Write final report comparing new model metrics to the baseline model.", date: "04/30/2026", statusColor: "green", assignedTo: "Data Engineer X", projectId: "p-5" },
  { id: "p5-t9", title: "Integrate New Model into Production API", description: "Deploy the optimized model and route live traffic to the new endpoint.", date: "05/05/2026", statusColor: "green", assignedTo: "Data Engineer X", projectId: "p-5" },
  { id: "p5-t10", title: "Model Validation Review", description: "Review test results and evaluate metrics against benchmarks.", date: "05/10/2026", statusColor: "blue", assignedTo: "Data Scientist Y", projectId: "p-5" },
  { id: "p5-t11", title: "Deployment Pipeline QA", description: "Ensure the new model deployment runs correctly in staging.", date: "05/11/2026", statusColor: "blue", assignedTo: "Data Engineer X", projectId: "p-5" },
];