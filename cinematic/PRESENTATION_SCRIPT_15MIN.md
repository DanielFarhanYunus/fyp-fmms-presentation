# CSP650 Project Progress Presentation — Full 15-Minute Speaker Script (Solo Presenter)

- **Project:** Development of Facilities Maintenance Management System (FMMS) with Dashboard Capability for AMKOR Technology Malaysia Sdn. Bhd.
- **Presenter:** Muhammad Daniel Farhan bin Ahmad Yunus (`2025119525`) — Individual FYP
- **Supervisor:** Madam Fauziah binti Ahmad
- **Examiner:** Ts. Dr. Maslina Binti Abdul Aziz
- **Duration:** 15 Minutes (12 Slides; Slide 09 hidden by default via `[M]` Slide Manager)
- **Tip:** Press **`S`** inside the presentation (`cinematic/index.html`) to view each slide's script live on screen, and click **`15:00`** on the top bar to start your countdown timer.

---

## Slide 01 — Title & Supervisor Name `[0:00 – 1:00 · 1 min]`

> Assalamualaikum warahmatullahi wabarakatuh, and a very good day to my examiner, Ts. Dr. Maslina Binti Abdul Aziz, and my project supervisor, Madam Fauziah binti Ahmad.
>
> My name is Muhammad Daniel Farhan bin Ahmad Yunus, student ID 2025119525, from the Bachelor of Information Systems (Hons.) Information Systems Engineering programme.
>
> Today, I am pleased to present my CSP650 Project Progress for the **Development of Facilities Maintenance Management System (FMMS) with Dashboard Capability for AMKOR Technology Malaysia Sdn. Bhd.**, located in Telok Panglima Garang, Selangor.
>
> Throughout this 15-minute presentation, I will not only walk through my background, literature review, and methodology, but also highlight **three major new findings and updates since my Proposal**:
> 1. Simplifying the system to **2 real plant roles**,
> 2. Upgrading my technology stack to **Next.js, Supabase, and Vercel**, and
> 3. Expanding my database from **4 to 6 tables** into a live, working **Prototype v2**.

---

## Slide 02 — Background of Study & Problem Statement `[1:00 – 2:30 · 1.5 min]`

> I will begin with the Background of Study and Problem Statement.
>
> AMKOR Technology Malaysia is a major semiconductor assembly and test plant operating 24 hours a day, 7 days a week across three shifts. Its Facilities Department manages hundreds of critical plant utility units — including Chillers, Cooling Towers, Air Compressors, Air Handling Units, Vacuum Pumps, Generators, and Scrubbers. As noted by Islam (2024), **30 to 45 percent** of semiconductor plant downtime is caused by unplanned equipment failures, where even a single hour of downtime can cost thousands of ringgit.
>
> However, despite being a high-tech facility, maintenance tracking at AMKOR is still heavily manual — as illustrated on the right, staff still rely on physical control-room logbooks, paper breakdown forms, informal WhatsApp chats, and phone calls.
>
> From my interviews with AMKOR staff, this creates three clear pain points:
> - First, **no central history** — technicians write on paper and supervisors re-type into Excel, causing double work and wasting **30 to 120 minutes** just to dig up old repair records.
> - Second, supervisors have **no real-time visibility** across shifts, so delays and preventive maintenance schedules are easily missed.
> - And third, breakdown response slows down and audit trails remain incomplete.

---

## Slide 03 — Aim, Project Objectives & Scope `[2:30 – 3:45 · 1.25 min]`

> To address these issues, my **Project Aim** is to develop a web-based Facilities Maintenance Management System that centralises maintenance records, provides real-time work order visibility, and replaces AMKOR's manual paper and Excel tracking.
>
> I have three clear objectives directly from my Proposal:
> - **Objective 1:** To identify the requirements of the Facilities Maintenance Management System for AMKOR Technology Malaysia.
> - **Objective 2:** To design the system with dashboard capability.
> - **Objective 3:** To develop the system with dashboard capability.
>
> On the right, my **Organisational Scope** focuses on AMKOR's Facilities Department in Kuala Langat; my **Functional Scope** covers the centralised database, real-time dashboard, maintenance history, preventive schedules, and one-click PDF/CSV reporting; and my **Methodology Scope** follows Modified Rapid Application Development up to the Construction phase — excluding factory Cutover and formal User Acceptance Testing.
>
> *(Point to Gold Card 04)* I would like to highlight a key **Chapter 4 scope update** in Card 4: after interviewing AMKOR staff, I simplified the user roles from 3 draft roles down to **2 real roles — Supervisor and Engineer** — because engineers handle on-site repairs directly. I also scoped equipment strictly to the **7 Facilities utility categories**, excluding Internet of Things sensors, Artificial Intelligence, and production-line machines.

---

## Slide 04 — Literature Review Table (1 of 2) `[3:45 – 5:00 · 1.25 min]`

> Moving to Chapter 2, Slides 4 and 5 summarise my Literature Review across six core studies.
>
> First, **Enchev et al. (2025)** developed a three-layer web-based maintenance system called *eShipMND* with a centralised database, role-based access control, and a dashboard showing Key Performance Indicators. This directly validates replacing paper logs with a centralised web platform.
>
> Second, **Mercado et al. (2025)** built a semiconductor monitoring dashboard with 1.4-second alert latency and three-colour visual indicators. I directly adopted this colour-coding standard across my entire FMMS dashboard: **Green** for completed on time, **Yellow or Amber** for in progress approaching the deadline, and **Red** for overdue tasks.
>
> Third, **Gananjaya et al. (2024)** demonstrated the effectiveness of Rapid Application Development with iterative user feedback, achieving an 86.49 percent satisfaction score. Together with Shaker et al. (2023), this justifies choosing Rapid Application Development over rigid Waterfall or team-heavy Agile for an individual Final Year Project.

---

## Slide 05 — Literature Review Table (2 of 2) `[5:00 – 6:15 · 1.25 min]`

> Continuing my Literature Review on Slide 5, I examined three more recent semiconductor and facilities studies:
>
> **Islam (2024)** proposed an Internet of Things and Machine Learning predictive maintenance framework achieving 87 percent failure accuracy and 64 percent downtime reduction — however, it requires expensive physical sensor infrastructure that is beyond a practical student project scope.
>
> Similarly, **Lee et al. (2026)** used Cumulative Degradation Time and Machine Learning models for semiconductor test boards, and **Le et al. (2026)** classified 29 facility electrical appliances using voltage-current signatures — both are strong in analytics, but neither manages day-to-day maintenance work orders, preventive schedules, or audit exports.
>
> Therefore, the **Research Gap** I identified is very clear: AMKOR Facilities needs a practical, **zero-sensor web-based maintenance system** that unites Corrective Work Orders, Preventive Maintenance Schedules, reversible audit trails, and one-click PDF and CSV reporting without requiring costly hardware sensors.

---

## Slide 06 — Research Methodology (1 of 2): RAD Adaptation `[6:15 – 7:30 · 1.25 min]`

> Next, I will explain how I adapted my Research Methodology in Chapter 3.
>
> On the left is the standard Rapid Application Development model by **Gananjaya et al. (2024)**, which starts directly at Requirement Analysis and ends with Cutover.
>
> On the right is my **Modified Rapid Application Development methodology (Figure 3.1)**. I made two deliberate modifications to suit an individual academic Final Year Project:
> - First, I added **Knowledge Acquisition** at Phase 1 so I could formally complete my literature review, AMKOR background study, and problem framing before gathering requirements.
> - Second, I kept the iterative User Design loop — Prototype, Test, and Refine — across **two full iterations (Prototype v1 and Prototype v2)**, and ended at the **Construction** phase, explicitly excluding factory Cutover and formal User Acceptance Testing.
>
> *(Action: Click either diagram if the examiner asks to inspect full-screen.)*

---

## Slide 07 — Research Methodology Table (Table 3.1) `[7:30 – 8:45 · 1.25 min]`

> Slide 7 presents **Table 3.1** from Chapter 3, mapping every phase directly to its activities, tools, deliverables, and Project Objectives.
>
> - **Knowledge Acquisition** established my Proposal Chapters 1 to 3.
> - **Requirements Analysis** achieved **Objective 1** through structured AMKOR interviews, my Use Case Diagram, and the Software Requirements Specification.
> - **Phase 3 User Design** achieved **Objective 2** across two rounds: Iteration 1 designed and tested Prototype v1, while Iteration 2 refined the architecture and wireframes into Prototype v2.
> - Finally, **Construction** achieves **Objective 3** by developing the operational database, front-end and back-end logic, interactive dashboard, and reporting module.
>
> *(Point to gold badge & Construction row)* I would like to emphasize one key **technology update since my Proposal**: I upgraded the implementation stack from the earlier draft of PHP, MySQL, and XAMPP to a modern single-codebase stack — **Next.js with TypeScript, Tailwind CSS, Supabase PostgreSQL, jsPDF, and Vercel Cloud Hosting** — giving AMKOR 1-to-3 second loading speed, built-in Row Level Security, and 24/7 cloud accessibility.

---

## Slide 08 — Chapter 4 Findings (1 of 2): Interviews & Use Case Diagram `[8:45 – 10:15 · 1.5 min]`

> Now I move into my **Chapter 4 Findings**.
>
> I conducted Preliminary and Structured Interviews with a **30-year veteran** from the AMKOR Facilities Department. Four crucial operational requirements emerged from those sessions:
> 1. There is **no public self-registration** — only the Supervisor creates user accounts.
> 2. Work orders use **3 statuses** (Pending, In Progress, Completed), and staff must be allowed to **revert a status** if an issue recurs, provided they enter a mandatory reason automatically logged in the audit trail.
> 3. Uploading a breakdown photo on-site must be **optional** so engineers are never blocked from submitting a report.
> 4. Notifications must be **in-app only**, replacing messy WhatsApp chats.
>
> Using **two formal Requirements Engineering techniques (Section 4.2.4)** — rather than assumptions — I systematically derived all requirements:
> - **User Goal Technique:** Identifies the 2 user roles (Supervisor and Engineer) and maps each actor's daily operational goals and interview keywords directly to traceable requirements.
> - **Create, Read, Update, and Delete Technique (Table 4.4):** Evaluates all 6 core data entities across Create, Read, Update, and Delete/Deactivate by role — preventing missing functions and enforcing strict audit integrity (for example, `work_orders` cannot be deleted, and `status_history` is strictly read-only once generated).
>
> Combining both techniques yielded **11 Functional Requirements and 4 Non-Functional Requirements**, which translate cleanly into the **2-Actor, 7-Use-Case Diagram** shown on the right.
>
> As you can see, the **Supervisor** has access to all 7 Use Cases — including managing users, equipment, and preventive schedules — while the **Engineer** is strictly scoped to Log In, Manage Work Orders, View Notifications, and their own Dashboard view.
>
> *(Action: Click the Use Case Diagram to zoom full-screen if Ts. Dr. Maslina wants a closer look.)*

---

## Slide 09 — Chapter 4 Findings (2 of 2): Prototype v1 → v2 `[Optional · Hidden by Default]`

> Slide 9 shows my key technical finding during Phase 3 User Design — specifically how AMKOR stakeholder feedback upgraded **Prototype v1 into Prototype v2** in three simple steps.
>
> - **Step 1:** Iteration 1 built Prototype v1 using **4 core database tables** — `profiles`, `equipment`, `work_orders`, and `status_history`. During review, **6 out of 7** functional criteria passed.
> - **Step 2:** AMKOR staff requested **five automation additions** for Iteration 2: a dedicated Preventive Maintenance scheduler, automated in-app due-date alerts (1 day before and on the due day), a combined Corrective and Preventive dashboard, search and priority filtering, and one-click PDF and CSV export.
> - **Step 3:** Prototype v2 upgraded the architecture and expanded my PostgreSQL database from **4 to 6 core tables** by adding `pm_schedules` and `notifications`, protected by Supabase Row Level Security so engineers only see their own assigned tasks.
>
> *(Action: Point to Figure 4.9a and Figure 4.9b on the right — click either diagram to zoom if requested.)*

---

## Slide 10 — Current State (1 of 2): Live Prototype v2 on Vercel `[11:30 – 13:30 · 2 min]`

> Moving to the **Current State of my project** — Slide 10 showcases my live **Prototype v2** already deployed 24/7 on Vercel and connected to Supabase.
>
> *(Action 1: Click **`v1 · Old Interface`** tab, then switch back to **`v2 · Dashboard`**)*
> Here you can directly compare my earlier Prototype v1 baseline against my redesigned Prototype v2 interface featuring AMKOR's corporate identity, a combined Corrective and Preventive table with 10-records-per-page pagination, in-page pop-up modals so users never lose context, and visual maintenance charts calculated strictly from maintenance records — with zero sensors.
>
> *(Action 2: Briefly click **`Preventive Schedule`**, **`In-App Alerts`**, and **`PDF & CSV Export`** tabs)*
> I have implemented all 7 Use Cases: dedicated Preventive Maintenance scheduling with prominent due dates, In-App Alerts triggered 1 day before and on due dates, and one-click single-file PDF and CSV history exports. Notice also my consistent status colour legend on the left: Green for completed on time, Amber for approaching deadline, and Red for overdue.
>
> *(Action 3: Offer quick live demo)* If you wish, Dr., I can click **Open Live FMMS** right here to show the live web application during Q&A.

---

## Slide 11 — Current State (2 of 2): Project Status Today `[13:30 – 14:30 · 1 min]`

> Finally, Slide 11 gives an honest, transparent picture of **exactly where my project stands today**.
>
> Looking at the 5-stage progress tracker across the top: Stages 1, 2, and 3 — Knowledge Acquisition, Requirements Analysis, and both Prototype v1 and v2 User Design iterations — are complete.
> Right now, I am at **Stage 4: Phase 4 Construction and Final Review**.
>
> In terms of deliverables:
> - My **Live Web System** covering all 7 Use Cases is **95 percent ready** and running on Vercel.
> - My **Software Requirements Specification** is currently **ongoing** — I am refining the latest Chapter 4 requirements and diagrams.
> - My **Thesis Report (Chapters 1–4)** is at **82 percent draft**, and my **Software Design Document** diagrams are **60 percent complete**.
>
> Over the final sprint to January 2027, only three tasks remain: collecting final AMKOR Prototype v2 review feedback and load-time evidence for Chapter 4, finalizing my Software Requirements Specification, Software Design Document, and Thesis Chapter 5, and preparing for my Final Year Project Exhibition. As noted at the bottom right, formal User Acceptance Testing and factory Cutover remain excluded from scope.
>
> *(Action: Click **`View Full Gantt Chart`** button if examiner asks to check timeline dates.)*

---

## Slide 12 — Closing & Questions `[14:30 – 15:00 · 0.5 min]`

> That concludes my CSP650 Project Progress Presentation for the AMKOR Facilities Maintenance Management System.
>
> Thank you very much, Ts. Dr. Maslina Binti Abdul Aziz and Madam Fauziah binti Ahmad, for your time, guidance, and valuable feedback.
>
> I am now open to any questions, comments, or suggestions — and I would be happy to launch the live FMMS application on screen for a quick walkthrough. Thank you.

---

## Quick Q&A Cheat Sheet (Likely Examiner Questions)

1. **"Why did you change from PHP/MySQL/XAMPP in your Proposal to Next.js + Supabase + Vercel?"**
   - *"XAMPP only runs locally on one office PC, which wouldn't solve AMKOR's 24/7 mobile on-site access across 3 shifts. Upgrading to Next.js + Supabase + Vercel gives me a single TypeScript codebase, 1–3 second loading speed, built-in PostgreSQL Row Level Security for role isolation, optional photo storage, and free 24/7 cloud hosting."*
2. **"Why only 2 roles instead of Admin, Supervisor, and Technician?"**
   - *"During my structured interview with AMKOR Facilities Department, the stakeholder confirmed that in real plant practice the Supervisor acts as the department administrator while Engineers also perform on-site repairs — merging into 2 roles eliminates unnecessary handoffs."*
3. **"Do your downtime charts use IoT sensors?"**
   - *"No, Dr. Zero sensors are used. Every chart is computed strictly from logged work order timestamps (`reported_at` to `completed_at`) in Supabase PostgreSQL."*
4. **"Why is there no formal UAT or Cutover?"**
   - *"Consistent with my Proposal Methodology Scope, my Modified RAD ends at the Construction phase after iterative stakeholder prototype reviews (v1 and v2); full factory Cutover and formal UAT lie outside an individual FYP scope."*
