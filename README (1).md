# DeadlinePilot - Autonomous Deadline Rescue Agent

## Google x Coding Ninjas Vibe2Ship / Vibeathon Submission

**Problem Statement Selected:** Problem Statement 1 - The Last-Minute Life Saver.

### Solution Overview
DeadlinePilot is an Autonomous Deadline Rescue Agent designed to eliminate deadline crises before they happen. It continuously monitors your active commitments, calculates real-time deadline risks, and intervenes proactively by generating executable rescue plans and securing focus blocks on your calendar.

### Key Features
*   **Cognitive 5-Stage Architecture:** Operates on a continuous loop of Perceive, Reason, Plan, Act, and Learn.
*   **Live Agent Trace Telemetry:** Exposes the internal reasoning and planning processes of the AI.
*   **Google Calendar Sync:** Autonomously schedules focus blocks and holds time natively in your Google Workspace.
*   **Natural Language Task Intake:** Describe a task in plain English and the agent parses out deadlines, priority, and buffer requirements.
*   **Global Risk Score:** Computes overall schedule vulnerability and displays rescued tasks and recovered focus hours.
*   **Judge Demo Mode:** Seeds the workspace with 4 diverse, high-stress crisis scenarios (Student, Founder, Professional, Personal) with a single click.

### Technologies Used
*   **Core:** React, TypeScript, Tailwind CSS, Vite
*   **Google Technologies:**
    *   **Google AI Studio Build:** End-to-end development, compilation, and cloud deployment.
    *   **Gemini 2.5 Flash API:** Server-side structured output generation for strategic planning.
    *   **Google Workspace OAuth & Calendar API:** Real-time scheduling and free/busy queries.
    *   **Firebase Firestore:** Real-time database for agent trace persistence and state management.
    *   **Firebase Authentication:** Secure Google Sign-In.

### Architecture: Perceive -> Reason -> Plan -> Act -> Learn
1.  **Perceive:** The agent queries Firestore for active tasks and the Google Calendar API for free/busy intervals.
2.  **Reason:** The agent identifies deadline compression and computes a numeric Global Risk Score.
3.  **Plan:** Gemini 2.5 Flash constructs subtasks and time-boxed schedules.
4.  **Act:** The agent suggests actionable "Focus Blocks" that can be injected into the user's real Google Calendar.
5.  **Learn:** If estimates are frequently missed, the agent bumps its Category Procrastination Multiplier to increase future safety buffers automatically.

### Real Integrations & Graceful Fallback
*   **Real Integration:** When the user approves Workspace OAuth scopes, DeadlinePilot natively queries actual Calendar availability and writes Focus Blocks directly to Google Calendar.
*   **Graceful Fallback:** If OAuth scopes are restricted by Workspace admin policies or denied by the user, the app will not break. It catches permission errors and falls back to an "Offline confirmed" mode. This ensures the Judge Demo remains flawlessly operational.

### How to Run the Judge Demo (3-Minute Script)
1.  **Sign In:** Authenticate securely using Google Workspace.
2.  **Start Judge Demo:** Click the "Start Judge Demo" button on the Command Center to seed 4 complex crisis scenarios.
3.  **Observe Risk:** Note the critically high initial Global Risk Score.
4.  **Run Agent Cycle:** Trigger the agent loop and watch the "Agent Trace Console" feed.
5.  **Review Impact:** Look at the Agent Impact metrics (Risk Mitigated, Tasks Rescued).
6.  **Accept Focus Block:** Go to the Calendar View and accept a block to see it sync (or gracefully fall back).
7.  **Built On:** Emphasize that the app was written and deployed entirely within Google AI Studio.

### How to Deploy from Google AI Studio
1.  Open the project in Google AI Studio Build.
2.  Click the "Share" or "Deploy" button in the top right.
3.  The agent will automatically execute `npm run build` and provision the Cloud Run infrastructure.

### How to Run Locally
1.  Clone the repository.
2.  Run `npm install` to install dependencies.
3.  Set up your `.env` file with `GEMINI_API_KEY`.
4.  Run `npm run dev` to start the local Vite server.

### Submission Checklist for BlockseBlock
- [ ] Deploy the app using Google AI Studio.
- [ ] Export the codebase to GitHub and make the repository public.
- [ ] Create a Google Doc with the project details (Problem Statement, Solution, Tech Stack).
- [ ] Submit all three links (App, GitHub, Doc) on the BlockseBlock platform before the deadline.

### Known Limitations
*   Depending on the organization's Google Workspace policies, the Google Calendar API scope might require admin approval. The graceful offline fallback handles this smoothly for demonstration purposes.
