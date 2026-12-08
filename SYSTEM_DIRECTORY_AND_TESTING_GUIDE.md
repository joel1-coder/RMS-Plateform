# Research Management System (RMS) – Autonomous AI Testing Specification & System Directory

> **Document Type**: Automated AI Agent Test Protocol, QA Manual & Architecture Specification
> **Target Audience**: Autonomous AI Testing Agents (Playwright / Cypress / Puppeteer / Claude / GPT / Antigravity Agents), QA Engineers, and Academic Administrators
> **System Architecture**: Single Page Application (React 18 + React Router v6 + Vite) connected to Node.js/Express REST API (`/api/*`) & LocalStorage State Fallback
> **Default Test Host**: `http://localhost:5173` (Frontend) | `http://localhost:5000` (Backend API)

---

## Executive Summary: System Totals & Role Directory

| Role / Module Column | Route Prefix | Total Web Pages / Routes | Core Purpose & Scope | Primary Data Managed |
| :--- | :--- | :---: | :--- | :--- |
| **0. Public & Auth** | `/`, `/login`, `/register` | **3** | Public landing showcase, unified role login with instant demo switcher, and new scholar enrollment. | Session tokens, registration drafts |
| **1. System Admin** | `/admin/*` | **12** | Master user CRUD, scholar application acceptance, guide assignment, thesis defense tracking, audit trail, institutional reporting. | Master users, departments, audit logs, system configs |
| **2. PhD Scholar** | `/scholar/*` | **11** | Candidate self-service portal for research proposal, synopsis/thesis tracking, document vault, coursework results, progress reports, publications. | Research proposals, synopsis/thesis drafts, publications |
| **3. Research Supervisor**| `/supervisor/*`| **22** | Faculty guide portal for scholar mentoring, synopsis/thesis evaluations, direct thesis upload, DC constitution, DC meeting scheduling with minutes upload, coursework mark entry with E-scripts, and Viva Voce scheduling. | Scholar evaluations, DC committees, coursework marks, Viva schedules |
| **4. Head of Dept (HOD)** | `/hod/*` | **7** | Departmental governance, supervisor vacancy tracking, scholar-supervisor allocation, department scholar roster, and departmental analytics. | Department allocations, faculty quotas, departmental metrics |
| **5. DRC Portal** | `/drc/*` | **8** | Statutory Doctoral Research Committee portal for synopsis approvals, 4-column meeting scheduling, scholar directory with recent joiner badges, and meeting minutes (MoM). | Synopsis approvals, committee boards, review minutes |
| **GRAND TOTAL** | **Entire RMS Platform** | **63** | **Full Academic Ph.D. Lifecycle (Admissions to Degree Award)** | **End-to-End Doctoral Management** |

---

## Section 0: Autonomous AI Agent Execution Protocol

If you are an **AI Testing Agent** or automated test runner, follow this deterministic operating procedure:

```
[START TEST RUN]
       │
       ▼
Phase 0: Pre-Flight Check (Verify server online at http://localhost:5173 & http://localhost:5000/health)
       │
       ▼
Phase 1: Public & Authentication Test Suite (Verify Landing, Login, Demo Switchers, Registration)
       │
       ▼
Phase 2: Admin Operations Test Suite (User CRUD, Intake Acceptance, Assign Scholar, Settings)
       │
       ▼
Phase 3: HOD Allocation & Department Oversight Test Suite (Quotas, Allocation, Scholar Directory)
       │
       ▼
Phase 4: Scholar Life-Cycle Test Suite (Profile, Proposal, Synopsis, Progress, Publications, Schedule)
       │
       ▼
Phase 5: Supervisor Mentorship & Evaluation Test Suite (DC Constitution, Coursework Marks, Thesis Upload, Viva Schedule)
       │
       ▼
Phase 6: DRC Committee Governance Test Suite (Synopsis Approval, 4-Col Meetings, MoM Minutes, Recent Highlights)
       │
       ▼
Phase 7: End-to-End Ph.D. Lifecycle Integration Pipeline (Continuous multi-role handoff test)
       │
       ▼
[GENERATE AUDIT & PASS/FAIL TEST REPORT]
```

### AI Agent Grounding Rules:
1. **Authentication State**: To switch roles rapidly without manual password entry, click the **Role Badges** located at the top of `/login` (`Admin`, `Scholar`, `Supervisor`, `HOD`, `DRC`), then click the submit button.
2. **Session Storage Hooks**: The app stores authentication state in `sessionStorage`:
   - `rms_token`: JWT Bearer token
   - `rms_user`: JSON object with `{ id, name, email, role, dept }`
3. **Local Storage Persistence Keys**:
   - `rms_all_users`: Master array of all users across roles.
   - `rms_thesis_submissions`: Array of thesis drafts with status (`Under Review`, `Approved`, `Revision Required`).
   - `rms_viva_voce_meetings`: Array of scheduled Viva Voce sessions with examiner details.
   - `rms_meetings`: Array of DRC review meetings.
   - `rms_dc_members_{scholarReg}`: Array of doctoral committee members for a scholar.
4. **Modal Viewport Verification**: Modals use `.modal-backdrop` with `overflow-y: auto` and `align-items: flex-start`. When testing on smaller viewport heights (e.g. 768px or 600px height), assert that modal headers and action buttons are fully accessible without viewport clipping.

---

## Section 1: Complete Web Page Inventory & Process Matrix (All 63 Pages)

### Part 1.0: Public & Authentication Layer (3 Pages)

#### Page 1: Landing Page
- **Route**: `http://localhost:5173/`
- **Component**: `LandingPage.jsx`
- **Role Required**: Public / Unauthenticated
- **Primary Process**: Institutional showcase presenting Ph.D. program metrics, research thrust areas, guidelines, and portal entry points.
- **Key DOM Elements & Selectors**:
  - Hero CTA Button: `a[href="/login"]` or button containing text `"Portal Login"`
  - Stats Counters: Elements showing numbers for scholars, supervisors, and publications
- **AI Step-by-Step Test Sequence**:
  1. Navigate to `/`.
  2. Assert HTTP 200 and page title contains `"Research RMS"` or `"Academic Administration"`.
  3. Assert visibility of stats counters.
  4. Click `"Portal Login"`; assert browser navigates to `/login`.

#### Page 2: Unified Login Portal
- **Route**: `http://localhost:5173/login`
- **Component**: `LoginPage.jsx`
- **Role Required**: Public / Unauthenticated
- **Primary Process**: Secure multi-role authentication with credential validation, error feedback, and one-click quick demo login pills.
- **Key DOM Elements & Selectors**:
  - Role Switcher Pills: `.role-pill` or buttons with text `"Admin"`, `"Scholar"`, `"Supervisor"`, `"HOD"`, `"DRC"`
  - Email Input: `input[type="email"]` or `input[name="email"]`
  - Password Input: `input[type="password"]` or `input[name="password"]`
  - Submit Button: `button[type="submit"]` containing `"Sign In"` or `"Login"`
- **AI Step-by-Step Test Sequence**:
  1. Navigate to `/login`.
  2. Test Invalid Login: Fill `email="invalid@test.com"`, `password="wrongpass"`, click submit. Assert toast error appears.
  3. Click `"Admin"` demo pill. Assert inputs auto-populate with `admin@rms.edu` / `admin123`.
  4. Click submit. Assert redirect to `/admin` and `sessionStorage.getItem('rms_user')` contains `role: "admin"`.
  5. Log out and repeat for `"Scholar"`, `"Supervisor"`, `"HOD"`, and `"DRC"`.

#### Page 3: Scholar Registration & Onboarding
- **Route**: `http://localhost:5173/register`
- **Component**: `ScholarRegistration.jsx`
- **Role Required**: Public or Scholar Test Account
- **Primary Process**: Candidate self-registration collecting academic history, entrance eligibility (NET/GATE), PG degree credentials, and preliminary research topic.
- **Key DOM Elements & Selectors**:
  - Form Fields: `input[name="name"]`, `input[name="email"]`, `input[name="phone"]`, `select[name="department"]`, `textarea[name="proposal"]`
  - Submit Button: `button` with text `"Submit Application"`
- **AI Step-by-Step Test Sequence**:
  1. Navigate to `/register`.
  2. Submit with blank fields; assert native HTML5 or toast validation triggers.
  3. Fill valid details: Name `"Kavitha R"`, Email `"kavitha.test@rms.edu"`, Department `"Computer Science"`.
  4. Click `"Submit Application"`. Assert success alert and candidate is placed in Admin's approval queue.

---

### Part 1.1: System Administrator Portal (12 Pages)

#### Page 4: Admin Dashboard
- **Route**: `http://localhost:5173/admin`
- **Component**: `AdminDashboard.jsx`
- **Role Required**: `admin`
- **Primary Process**: Executive operational overview with real-time KPI metrics, pending approvals counter, faculty guidance load, and recent system audit feed.
- **Key DOM Elements**: KPI cards, recent activities table, quick navigation shortcuts.
- **AI Test Action**: Assert KPI counts are positive integers. Click shortcut buttons to verify deep-links.

#### Page 5: User Management
- **Route**: `http://localhost:5173/admin/users`
- **Component**: `UserManagement.jsx`
- **Role Required**: `admin`
- **Primary Process**: Master CRUD management for all platform accounts across all roles.
- **Key DOM Elements**: Filter tabs/dropdowns for roles, search input, `"+ Add User"` button, modal with Name, Email, Role, Department.
- **AI Test Action**: Click `"+ Add User"`, create a new Supervisor user `"Dr. Test Guide"`, assert entry appears in the table.

#### Page 6: Accepting Registration (Intake Approvals)
- **Route**: `http://localhost:5173/admin/accepting-registration`
- **Component**: `AcceptingRegistration.jsx`
- **Role Required**: `admin`
- **Primary Process**: Reviews newly registered PhD applicants, verifies eligibility, assigns official Ph.D. Registration Numbers, and executes approval or rejection.
- **Key DOM Elements**: Pending applicants list, `"Approve"` button, `"Reject"` button, Registration number input/modal.
- **AI Test Action**: Click `"Approve"` on a pending scholar; assert modal opens, generate/confirm registration number, assert scholar moves to approved status.

#### Page 7: Scholar Management
- **Route**: `http://localhost:5173/admin/scholar-management`
- **Component**: `ScholarManagement.jsx`
- **Role Required**: `admin`
- **Primary Process**: Master directory of all officially enrolled scholars with enrollment mode (Full-time / Part-time), fellowship status, supervisor pairing, and stage tracking.
- **Key DOM Elements**: Search input, department filter, scholar detail drawer/modal.
- **AI Test Action**: Type scholar name in search bar; assert table filters in real-time.

#### Page 8: Research Oversight
- **Route**: `http://localhost:5173/admin/research`
- **Component**: `ResearchManagement.jsx`
- **Role Required**: `admin`
- **Primary Process**: University-wide research project and thrust area configuration, funding grant monitoring, and departmental research classifications.
- **Key DOM Elements**: Thrust area table, Add Research Category button, grant status badges.
- **AI Test Action**: Create a new research thrust area (e.g. `"Quantum Machine Learning"`); assert table updates.

#### Page 9: Viva Voce Administration
- **Route**: `http://localhost:5173/admin/viva`
- **Component**: `VivaVoce.jsx`
- **Role Required**: `admin`
- **Primary Process**: High-level administrative tracking of final Ph.D. defense examinations, external examiner clearance, and degree completion certificates.
- **Key DOM Elements**: Viva sessions table, defense date filter, status badges (`Scheduled`, `Completed`).
- **AI Test Action**: Filter viva sessions by month; assert matching exams are displayed.

#### Page 10: Assign Scholar to Supervisor
- **Route**: `http://localhost:5173/admin/assign`
- **Component**: `AssignScholar.jsx`
- **Role Required**: `admin`
- **Primary Process**: Allocates unassigned scholars to authorized supervisors based on faculty vacancy quotas and specialization matching.
- **Key DOM Elements**: Unassigned scholars dropdown, Supervisor selector showing vacancies, `"Assign Guide"` button.
- **AI Test Action**: Select an unassigned candidate, choose a supervisor with vacancy > 0, click `"Assign Guide"`. Assert vacancy count decreases by 1 and confirmation toast displays.

#### Page 11: Meetings & DRC Oversight
- **Route**: `http://localhost:5173/admin/drc`
- **Component**: `DRCManagement.jsx`
- **Role Required**: `admin`
- **Primary Process**: University-level monitoring of all scheduled Doctoral Research Committee meetings across all academic faculties.
- **Key DOM Elements**: Calendar overview, department filter, meeting details modal.
- **AI Test Action**: Toggle department filter; verify meeting schedule updates.

#### Page 12: Institutional Reports & Analytics
- **Route**: `http://localhost:5173/admin/reports`
- **Component**: `Reports.jsx`
- **Role Required**: `admin`
- **Primary Process**: Generates comprehensive institutional statistics (Ph.D. awards per year, average duration to defense, gender diversity, publication counts).
- **Key DOM Elements**: `"Export PDF"`, `"Export CSV"` buttons, date range selector, analytical charts.
- **AI Test Action**: Click `"Export CSV"`; verify browser triggers file download.

#### Page 13: System Audit Log
- **Route**: `http://localhost:5173/admin/audit`
- **Component**: `AuditLog.jsx`
- **Role Required**: `admin`
- **Primary Process**: Immutable, time-stamped security log recording all logins, role impersonations, mark entries, document approvals, and data mutations.
- **Key DOM Elements**: Audit log table with Timestamp, Actor, Action, Target, and IP columns.
- **AI Test Action**: Perform a status change on another page, navigate to `/admin/audit`, assert the action is recorded at the top of the table.

#### Page 14: Admin Notifications
- **Route**: `http://localhost:5173/admin/notifications`
- **Component**: `Notifications.jsx`
- **Role Required**: `admin`
- **Primary Process**: System-wide broadcast center and administrative alert log for critical approval requests.
- **Key DOM Elements**: Notification items, `"Mark All as Read"` button, `"Send Broadcast"` modal.
- **AI Test Action**: Click `"Mark All as Read"`; assert unread indicator badge clears.

#### Page 15: System Settings
- **Route**: `http://localhost:5173/admin/settings`
- **Component**: `SystemSettings.jsx`
- **Role Required**: `admin`
- **Primary Process**: Global institution settings: semester deadlines, coursework passing thresholds (default: 50), attendance criteria, and automated email reminders.
- **Key DOM Elements**: Config toggle switches, passing marks input, save configuration button.
- **AI Test Action**: Change coursework minimum threshold, click save, refresh page, assert updated value persists.

---

### Part 1.2: PhD Scholar Portal (11 Pages)

#### Page 16: Scholar Dashboard
- **Route**: `http://localhost:5173/scholar`
- **Component**: `ScholarDashboard.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Central student command center displaying research progress timeline, milestone percentage, guide details, and urgent notices.
- **Key DOM Elements**: Stage progress meter, quick action cards, upcoming meeting widget.
- **AI Test Action**: Verify active research stage is highlighted and progress percentage matches student records.

#### Page 17: My Profile
- **Route**: `http://localhost:5173/scholar/profile`
- **Component**: `ScholarProfile.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Scholar's academic bio, fellowship category, date of registration, PG specialization, supervisor contact info, and editable contact details.
- **Key DOM Elements**: Profile avatar, phone input, address input, `"Save Profile"` button.
- **AI Test Action**: Modify phone number, click `"Save Profile"`, assert success toast.

#### Page 18: My Research Topic & Proposal
- **Route**: `http://localhost:5173/scholar/research`
- **Component**: `ScholarResearch.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Records the Ph.D. research title, problem definition, methodology summary, and approved research thrust area.
- **Key DOM Elements**: Research Title header, methodology text, edit proposal button.
- **AI Test Action**: Edit research objectives, save, assert changes reflect in read-only summary.

#### Page 19: Synopsis Submission
- **Route**: `http://localhost:5173/scholar/synopsis`
- **Component**: `ScholarSynopsis.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Submission portal for pre-synopsis draft. Requires uploading synopsis document (PDF), bibliography details, and publication links.
- **Key DOM Elements**: File upload dropzone (`input[type="file"]`), synopsis title input, `"Submit Synopsis"` button.
- **AI Test Action**: Attach sample PDF, enter synopsis title, click submit. Assert status updates to `"Submitted - Under Supervisor Review"`.

#### Page 20: Thesis Submission
- **Route**: `http://localhost:5173/scholar/thesis`
- **Component**: `ScholarThesis.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Formal submission portal for the final doctoral dissertation. Includes plagiarism score entry, certificates upload, and thesis draft PDF upload.
- **Key DOM Elements**: Plagiarism percentage input, thesis file input, submission checklist checkboxes, `"Submit Thesis"` button.
- **AI Test Action**: Check all compliance checkboxes, attach thesis file, click submit. Assert status updates to `"Under Review"`.

#### Page 21: Document Vault
- **Route**: `http://localhost:5173/scholar/documents`
- **Component**: `ScholarDocuments.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Secure digital archive of all official university orders (Admission Order, DC Constitution Order, Coursework Marksheet, Synopsis Approval Letter).
- **Key DOM Elements**: Document list items, download button/icon for each document.
- **AI Test Action**: Click download icon next to an available certificate; assert file download is initiated.

#### Page 22: Viva Voce Status
- **Route**: `http://localhost:5173/scholar/viva`
- **Component**: `ScholarViva.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Live status tracking of the candidate's public viva examination, showing defense date, time, venue, and board confirmation.
- **Key DOM Elements**: Defense date badge, venue location card, examiner status tracker.
- **AI Test Action**: Verify defense date and venue match what the supervisor scheduled.

#### Page 23: Semester Progress Reports
- **Route**: `http://localhost:5173/scholar/progress`
- **Component**: `ScholarProgress.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Bi-annual progress report submission. Candidate outlines milestones achieved, experimental results, and work plan for the next semester.
- **Key DOM Elements**: `"New Progress Report"` button, semester selector, achievements textarea, work plan textarea, submit button.
- **AI Test Action**: Click `"New Progress Report"`, fill semester summary, submit. Assert report displays status `"Pending Guide Evaluation"`.

#### Page 24: Research Publications
- **Route**: `http://localhost:5173/scholar/publications`
- **Component**: `ScholarPublications.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Academic paper portfolio tracking peer-reviewed journal papers (SCI/Scopus), conference proceedings, DOI URLs, and ISSN numbers.
- **Key DOM Elements**: `"+ Add Publication"` button, paper title input, journal name input, indexing dropdown (Scopus/SCI/UGC CARE), DOI input.
- **AI Test Action**: Click `"+ Add Publication"`, fill required fields, click save. Assert publication row appears with indexing badge.

#### Page 25: Academic Schedule
- **Route**: `http://localhost:5173/scholar/schedule`
- **Component**: `ScholarSchedule.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Interactive academic calendar displaying DC meetings, coursework exam dates, seminar schedules, and university reporting deadlines.
- **Key DOM Elements**: Calendar grid, month navigation arrows, event detail modal.
- **AI Test Action**: Click on an event badge in the calendar; assert event details popup opens.

#### Page 26: Scholar Notifications
- **Route**: `http://localhost:5173/scholar/notifications`
- **Component**: `ScholarNotifications.jsx`
- **Role Required**: `scholar`
- **Primary Process**: Alerts stream notifying candidate of committee review dates, guide feedback, mark entries, and administrative circulars.
- **Key DOM Elements**: Notification cards, mark as read toggle, clear button.
- **AI Test Action**: Click on unread notification; verify read state updates.

---

### Part 1.3: Research Supervisor Portal (22 Pages)

#### Page 27: Supervisor Dashboard
- **Route**: `http://localhost:5173/supervisor`
- **Component**: `SupervisorDashboard.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Faculty command center displaying assigned scholars count, review queue badge (e.g. `"12 items pending"`), upcoming DC meetings, and quick links.
- **Key DOM Elements**: Pending review alert badge, scholar roster quick cards, meeting schedule widget.
- **AI Test Action**: Verify review queue count matches total pending items across synopsis, thesis, and progress reports.

#### Page 28: My Scholars List
- **Route**: `http://localhost:5173/supervisor/scholars`
- **Component**: `MyScholars.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Complete roster of all PhD scholars guided by this faculty member, displaying registration number, research stage, joining year, and profile link.
- **Key DOM Elements**: Scholar cards/rows, search bar, `"View Profile"` button.
- **AI Test Action**: Search by scholar name; assert list filters instantly.

#### Page 29: Synopsis Review
- **Route**: `http://localhost:5173/supervisor/synopsis`
- **Component**: `SynopsisReview.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Detailed evaluation of candidate's synopsis draft. Guide inputs critical feedback remarks and decides to Approve & Forward to DRC, Request Revision, or Reject.
- **Key DOM Elements**: Pending synopsis table, `"Review"` button, review modal with remarks textarea, `"✓ Approve Draft"`, `"Request Revisions"`, `"Reject Draft"` buttons.
- **AI Test Action**: Click `"Review"`, type feedback remarks, click `"✓ Approve Draft"`. Assert success toast and synopsis moves to approved status.

#### Page 30: Thesis Review
- **Route**: `http://localhost:5173/supervisor/thesis`
- **Component**: `ThesisReview.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Complete thesis review dashboard. Features the **"＋ Upload Thesis"** button in the header allowing the supervisor to directly upload a thesis draft on behalf of an assigned scholar, review submissions, and manage draft revisions.
- **Key DOM Elements**:
  - Topbar Button: `button` with text `"＋ Upload Thesis"`
  - Upload Modal (`UploadThesisModal`):
    - Scholar Dropdown: `select` with label `"Select Scholar *"` (loaded dynamically from `rms_all_users`)
    - Title Input: `input` with label `"Thesis Title *"`
    - File Dropzone: Clickable zone with id `thesisFileInput` accepting PDF/DOCX
    - Submit Button: `button[type="submit"]` with text `"Upload Thesis"`
  - Review Modal: Remarks textarea, `"Reject Draft"`, `"Request Revisions"`, `"✓ Approve Draft"` buttons
- **AI Test Action**:
  1. Click `"＋ Upload Thesis"`. Assert modal opens.
  2. Select scholar from dropdown, enter title `"AI-Driven Autonomous Systems"`, attach sample file, click `"Upload Thesis"`.
  3. Assert success toast, modal closes, and new thesis appears at the top of the table.
  4. Verify data persists in `localStorage.getItem('rms_thesis_submissions')`.
  5. Click `"Review"` on any thesis, enter feedback, click `"✓ Approve Draft"`. Assert status updates to `"Approved"`.

#### Page 31: Publications Review
- **Route**: `http://localhost:5173/supervisor/publications`
- **Component**: `PublicationsReview.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Validates scholar publications against university doctoral guidelines (checking Scopus/Web of Science indexing, author order, and affiliation).
- **Key DOM Elements**: Publication verification table, `"Verify"` button, `"Flag Ineligible"` button.
- **AI Test Action**: Click `"Verify"` on a pending paper; assert status updates to `"Verified"`.

#### Page 32: DC Members Management (Constitution)
- **Route**: `http://localhost:5173/supervisor/dc-members`
- **Component**: `DCMembersManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Constitutes the Doctoral Committee (DC) for an assigned scholar. Features instant autocomplete suggestions and autofill for previously used internal/external faculty members.
- **Key DOM Elements**: Scholar dropdown, DC member form fields (Name, Designation, Department, Institution, Email), autocomplete suggestions dropdown, save button.
- **AI Test Action**: Select scholar, type a faculty name; assert autocomplete dropdown appears with matching existing members. Click a suggestion; assert all fields auto-fill. Click save; assert committee saved in `localStorage.getItem('rms_dc_members_{regNo}')`.

#### Page 33: Schedule DC Meeting
- **Route**: `http://localhost:5173/supervisor/schedule-dc-meeting`
- **Component**: `ScheduleDCMeeting.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Schedules 1st, 2nd, or 3rd DC meetings. Features the **"Minutes Upload"** right-side panel for uploading meeting minutes, presentations, and committee reports.
- **Key DOM Elements**:
  - Scholar search/dropdown
  - Meeting Type selector (`1st DC Meeting`, `2nd DC Meeting`, `3rd DC Meeting`, `Pre-Synopsis`, `Comprehensive Viva`)
  - Date input, Time input, Mode radio buttons (Offline / Online), Venue input
  - Right-side Panel: Card titled **`"Minutes Upload"`** with file drag & drop input (`#fileInput`)
  - Submit Button: `button[type="submit"]` with text `"📅 Schedule Meeting"`
- **AI Test Action**:
  1. Verify right-side card title is `"Minutes Upload"`.
  2. Select scholar, set meeting type, date, time, and venue.
  3. Attach file in `"Minutes Upload"` zone; assert file badge appears with remove icon.
  4. Click `"📅 Schedule Meeting"`; assert success toast `"DC Meeting scheduled successfully!"`.

#### Page 34: DC Meetings & Minutes
- **Route**: `http://localhost:5173/supervisor/dc-meetings`
- **Component**: `DCMeetingsManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Archive of all past DC meetings conducted, signed recommendations, and attendance logs.
- **Key DOM Elements**: Meeting history table, filter by scholar, view minutes button.
- **AI Test Action**: Click on a past meeting; assert modal displays signed committee recommendations.

#### Page 35: Synopsis Submission Oversight
- **Route**: `http://localhost:5173/supervisor/synopsis-submission`
- **Component**: `SynopsisSubmissionManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Departmental overview of synopsis submissions with revision history and external review status.
- **Key DOM Elements**: Submissions table, status filter, view details button.
- **AI Test Action**: Filter by revision status; assert table filters correctly.

#### Page 36: Add / Nominate Co-Supervisor
- **Route**: `http://localhost:5173/supervisor/co-supervisor`
- **Component**: `AddCoSupervisor.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Formal nomination of an internal or external Co-Supervisor for interdisciplinary research scholars.
- **Key DOM Elements**: Scholar dropdown, Co-Supervisor Name, Institution, Area of Specialization, Justification textarea, submit button.
- **AI Test Action**: Fill Co-Supervisor nomination form and submit; assert pending approval toast.

#### Page 37: Coursework List
- **Route**: `http://localhost:5173/supervisor/coursework-list`
- **Component**: `CourseworkListManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Tabular directory of registered coursework subjects across scholars with search bar, page size selector (10, 25, 50), and pagination controls.
- **Key DOM Elements**: Records-per-page dropdown, search input, coursework table, pagination buttons.
- **AI Test Action**: Change records-per-page to 25; assert table page size adjusts.

#### Page 38: Coursework Details & Mark Entry
- **Route**: `http://localhost:5173/supervisor/coursework-details`
- **Component**: `CourseworkDetailsManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Dedicated mark entry table featuring:
  - Subject Name input
  - **COURSE-WORK** type dropdown (`Core Course`, `Elective Course`, `Research Methodology`, `Special Paper`)
  - Exam Date picker
  - Max Mark (100)
  - **INTERNAL** mark input field
  - **EXTERNAL** mark input field
  - **E-SCRIPT** upload option in each row (displays filename chip with clear cross icon)
  - Credit Mark input field
  - Dynamic **RESULT** auto-calculation (`PASS` if internal + external $\ge 50$, else `FAIL`)
  - `"➕ Add Subject Row"` button and row delete button
  - `"💾 Save Details"` button
- **Key DOM Elements**: Table rows, mark inputs, E-script file inputs (`#escript-file-0`), `"➕ Add Subject Row"` button.
- **AI Test Action**:
  1. In row 1, set `Internal = 25` and `External = 35`. Assert Result dynamically updates to `"✅ PASS"`.
  2. In row 2, set `Internal = 15` and `External = 20`. Assert Result dynamically updates to `"❌ FAIL"`.
  3. Click `"Upload"` in E-SCRIPT column of row 1, select a file; assert file name chip appears with remove icon.
  4. Click `"➕ Add Subject Row"`; assert new row appends with default values.
  5. Click `"💾 Save Details"`; assert success toast.

#### Page 39: Thesis Submission Management
- **Route**: `http://localhost:5173/supervisor/thesis-submission`
- **Component**: `ThesisSubmissionManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Lists all candidate thesis submissions with revision metadata (Revision 1, Revision 2, Final Copy) and document links.
- **Key DOM Elements**: Submissions table, search input, `"View Thesis"` button.
- **AI Test Action**: Click `"View Thesis"`; verify thesis inspection dialog triggers.

#### Page 40: Viva Voce Meeting Scheduling
- **Route**: `http://localhost:5173/supervisor/thesis-viva`
- **Component**: `ThesisVivaVoce.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Dedicated Viva Voce examination scheduling dashboard:
  - Topbar Button: `"📅 Schedule Meeting"`
  - Scheduling Modal (`ScheduleVivaModal`):
    - Select Scholar dropdown (loaded from `rms_all_users` with fallbacks)
    - Date picker (`input[name="date"]`)
    - Time picker (`input[name="time"]`)
    - Venue input (`input[name="venue"]`)
    - **Viva Examiner Sub-Section**:
      - Examiner Name (`input[name="examinerName"]`)
      - Department (`input[name="examinerDept"]`)
      - Address (`input[name="examinerAddress"]`)
      - School Studied (`input[name="examinerSchool"]`)
    - Submit Button: `"Schedule Viva"`
  - Table displaying candidate, venue, full examiner profiles, status, and delete action.
  - Persistent storage in `localStorage.getItem('rms_viva_voce_meetings')`.
- **AI Test Action**:
  1. Click `"📅 Schedule Meeting"`. Assert modal opens.
  2. Select scholar, set Date, Time, Venue, and fill all 4 Examiner fields (Name, Dept, Address, School Studied).
  3. Click `"Schedule Viva"`. Assert success toast and modal closes.
  4. Verify new meeting appears in table showing candidate and examiner details.
  5. Refresh browser; assert meeting persists.
  6. Click `"Remove"` on a meeting; confirm prompt; assert row is deleted.

#### Page 41: Examiner Panel Management
- **Route**: `http://localhost:5173/supervisor/examiner-panel`
- **Component**: `ExaminerPanelManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Submits confidential panel of 6 external examiners (3 Indian, 3 International) to the Controller of Examinations for thesis adjudication.
- **Key DOM Elements**: Examiner nomination cards, CV file upload inputs, submit panel button.
- **AI Test Action**: Add an examiner with designation, institution, and CV attachment.

#### Page 42: Ph.D. Cancellation Management
- **Route**: `http://localhost:5173/supervisor/cancellation`
- **Component**: `CancellationManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Official procedure to initiate candidate termination or voluntary withdrawal due to non-compliance or time-limit expiry.
- **Key DOM Elements**: Scholar dropdown, reason selector, justification textarea, submit cancellation button.
- **AI Test Action**: Select scholar, enter reason, submit recommendation.

#### Page 43: General Meetings Calendar
- **Route**: `http://localhost:5173/supervisor/meetings`
- **Component**: `MeetingsManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Unified calendar aggregating one-on-one scholar reviews, lab meetings, and departmental sessions.
- **Key DOM Elements**: Event modal, date selector, meeting list.
- **AI Test Action**: Create a custom reminder meeting; verify it appears in calendar.

#### Page 44: Progress Reports Review
- **Route**: `http://localhost:5173/supervisor/progress`
- **Component**: `ProgressReports.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Evaluates semester progress reports submitted by scholars, assigns grades (`Satisfactory` / `Unsatisfactory`), and signs off.
- **Key DOM Elements**: Progress reports table, evaluate button, remarks textarea, grade radio buttons, submit button.
- **AI Test Action**: Open a pending report, set grade to `"Satisfactory"`, enter feedback, submit. Assert status updates.

#### Page 45: Supervisor Analytics & Reports
- **Route**: `http://localhost:5173/supervisor/reports`
- **Component**: `ReportsAnalytics.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Analytical visualizations of scholar graduation velocity, publication impact factors, and review turnaround times.
- **Key DOM Elements**: Trend charts, publication graphs, export report button.
- **AI Test Action**: Change academic year filter; assert analytics charts re-render.

#### Page 46: Supervisor Notifications
- **Route**: `http://localhost:5173/supervisor/notifications`
- **Component**: `Notifications.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Real-time notification feed for thesis submissions, DC member approvals, and viva confirmations.
- **Key DOM Elements**: Notification cards, mark as read toggle, clear button.
- **AI Test Action**: Mark unread notifications as read.

#### Page 47: Supervisor Profile
- **Route**: `http://localhost:5173/supervisor/profile`
- **Component**: `Profile.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Faculty guide profile displaying guide recognition ID, department, scholar intake capacity (e.g. 8 scholars), current vacancies, and specialization areas.
- **Key DOM Elements**: Profile card, specialization tags, contact update form.
- **AI Test Action**: Update office room number or phone; assert update succeeds.

#### Page 48: User Management (Supervisor Auxiliary Scope)
- **Route**: `http://localhost:5173/supervisor/users`
- **Component**: `UserManagement.jsx`
- **Role Required**: `supervisor`
- **Primary Process**: Directory view of departmental faculty and assigned research scholars.
- **Key DOM Elements**: User search bar, role filter.
- **AI Test Action**: Search for scholars; verify scholar records display.

---

### Part 1.4: Head of Department (HOD) Portal (7 Pages)

#### Page 49: HOD Dashboard
- **Route**: `http://localhost:5173/hod`
- **Component**: `HODDashboard.jsx`
- **Role Required**: `hod`
- **Primary Process**: Department executive overview showing total faculty guides, registered scholars, unallocated candidates, and department publications.
- **Key DOM Elements**: Pending allocation warning badge (`"X scholars unassigned"`), stats overview, quick actions.
- **AI Test Action**: Verify pending allocation notice matches unassigned scholar count.

#### Page 50: Department Scholars
- **Route**: `http://localhost:5173/hod/scholars`
- **Component**: `DepartmentScholars.jsx`
- **Role Required**: `hod`
- **Primary Process**: Department-wide directory of all PhD scholars across all guides with research topic and enrollment status.
- **Key DOM Elements**: Scholar table, department filter, search bar.
- **AI Test Action**: Search by scholar name; verify table filters.

#### Page 51: Department Supervisors
- **Route**: `http://localhost:5173/hod/supervisors`
- **Component**: `SupervisorsManagement.jsx`
- **Role Required**: `hod`
- **Primary Process**: Faculty guide management displaying each supervisor's scholar quota, currently guided scholars, and available vacancies.
- **Key DOM Elements**: Supervisor vacancy cards, quota edit button.
- **AI Test Action**: Verify supervisor vacancies update when scholars are allocated.

#### Page 52: User Management (HOD Scope)
- **Route**: `http://localhost:5173/hod/users`
- **Component**: `UserManagement.jsx`
- **Role Required**: `hod`
- **Primary Process**: Departmental user directory and credential management for departmental faculty and scholars.
- **Key DOM Elements**: Search input, role filter.
- **AI Test Action**: Filter by `"Scholar"`; assert only departmental scholars are listed.

#### Page 53: Scholar-Supervisor Allocations
- **Route**: `http://localhost:5173/hod/allocations`
- **Component**: `HODAllocations.jsx`
- **Role Required**: `hod`
- **Primary Process**: Official allocation interface. HOD pairs unallocated scholars with available supervisors based on research area alignment and vacancy.
- **Key DOM Elements**: Unassigned scholars list, supervisor dropdown, `"Confirm Allocation"` button.
- **AI Test Action**: Pair an unassigned scholar with a supervisor, click confirm. Assert scholar moves to allocated status and header badge decrements.

#### Page 54: Departmental Reports
- **Route**: `http://localhost:5173/hod/reports`
- **Component**: `HODReports.jsx`
- **Role Required**: `hod`
- **Primary Process**: Compiles departmental Ph.D. completion stats, average time to degree, and annual publication output for accreditation (NAAC/NIRF).
- **Key DOM Elements**: Report generator dropdown, export PDF button.
- **AI Test Action**: Generate annual department report; assert report renders.

#### Page 55: HOD Notifications
- **Route**: `http://localhost:5173/hod/notifications`
- **Component**: `HODNotifications.jsx`
- **Role Required**: `hod`
- **Primary Process**: Alerts regarding co-supervisor nominations, allocation requests, and thesis defense intimations.
- **Key DOM Elements**: Notification cards, mark as read toggle.
- **AI Test Action**: Mark notification as read.

---

### Part 1.5: Doctoral Research Committee (DRC) Portal (8 Pages)

#### Page 56: DRC Dashboard
- **Route**: `http://localhost:5173/drc`
- **Component**: `DRCDashboard.jsx`
- **Role Required**: `drc`
- **Primary Process**: Committee command center showing pending synopsis reviews, scheduled review panels, and recent minutes.
- **Key DOM Elements**: KPI counters, pending synopsis list, meeting calendar widget.
- **AI Test Action**: Assert pending synopsis count matches approval queue.

#### Page 57: View Scholars Directory
- **Route**: `http://localhost:5173/drc/scholars`
- **Component**: `DRCViewScholars.jsx`
- **Role Required**: `drc`
- **Primary Process**: Committee directory displaying all research scholars and their assigned supervisors. Automatically highlights **recently joined scholars** (joined $\ge 2024$) with a distinctive green border and `✨ RECENTLY JOINED` badge. Features **"View Full Profile"** modal.
- **Key DOM Elements**:
  - Scholar Cards / Table with green glowing border for scholars joining $\ge 2024$
  - Badge with text `"✨ RECENTLY JOINED"`
  - Button with text `"View Full Profile"`
  - Profile Modal displaying complete scholar credentials
  - Search input for scholar or supervisor name
- **AI Test Action**:
  1. Navigate to `/drc/scholars`.
  2. Assert scholars with joining year 2024 or later display the `"✨ RECENTLY JOINED"` badge and green border.
  3. Click `"View Full Profile"` on a scholar. Assert modal opens with academic details.
  4. Search by supervisor name; assert list filters correctly.

#### Page 58: Synopsis Approval Panel
- **Route**: `http://localhost:5173/drc/synopsis`
- **Component**: `DRCSynopsisApproval.jsx`
- **Role Required**: `drc`
- **Primary Process**: Formal DRC synopsis evaluation. Committee reviews guide comments, inspects publication proof, and grants official approval for thesis drafting.
- **Key DOM Elements**: Synopsis queue table, review modal, approval remarks textarea, `"Approve Synopsis"`, `"Request Revision"` buttons.
- **AI Test Action**: Open a pending synopsis, enter committee remarks, click `"Approve Synopsis"`. Assert status updates to `"Approved"`.

#### Page 59: Committee Management
- **Route**: `http://localhost:5173/drc/committee`
- **Component**: `CommitteeManagement.jsx`
- **Role Required**: `drc`
- **Primary Process**: Oversees membership of various DRC evaluation boards across faculty disciplines.
- **Key DOM Elements**: Committee board cards, faculty members roster, add member modal.
- **AI Test Action**: View board members for Computer Science; assert member details display.

#### Page 60: Meeting Schedule
- **Route**: `http://localhost:5173/drc/meetings`
- **Component**: `DRCMeetingManagement.jsx`
- **Role Required**: `drc`
- **Primary Process**: Meeting scheduler specifically organized into 4 exact items:
  1. **Candidate Name**
  2. **Meeting Date, Time & Venue**
  3. **Regards Title**
  4. **Status**
  Features `"+ Meeting Schedule"` button and modal to coordinate reviews.
- **Key DOM Elements**:
  - Header: `"Meeting Schedule"`
  - Topbar Button: `"＋ Meeting Schedule"`
  - Table Columns: Exact 4 columns: `Candidate Name`, `Meeting Date, Time & Venue`, `Regards Title`, `Status`, plus `Actions`
  - Modal with Candidate search dropdown, Date, Time, Venue, Regards Title, and Status select
- **AI Test Action**:
  1. Assert table headers display exactly: `Candidate Name`, `Meeting Date, Time & Venue`, `Regards Title`, `Status`.
  2. Click `"＋ Meeting Schedule"`.
  3. Enter Candidate, Date, Time, Venue, Regards Title (`"Synopsis Defense"`), Status (`"Scheduled"`).
  4. Click submit. Assert new meeting appears in table with exact 4-field structure.
  5. Edit or delete meeting; assert state updates.

#### Page 61: Meeting Minutes (MoM)
- **Route**: `http://localhost:5173/drc/minutes`
- **Component**: `MeetingMinutes.jsx`
- **Role Required**: `drc`
- **Primary Process**: Records, reviews, and digitally signs official DRC Meeting Minutes. Modal features top-aligned flex layout with backdrop scrolling (`overflow-y: auto`) to prevent header/footer clipping on any screen height.
- **Key DOM Elements**:
  - Topbar Button: `"＋ Record Minutes"`
  - Minutes Modal: Committee dropdown, Date picker, Agenda input, Decisions textarea, Cancel & Save buttons
  - Table with `"Finalize Minutes"` button
- **AI Test Action**:
  1. Set browser viewport height to 600px.
  2. Click `"＋ Record Minutes"`.
  3. Assert modal header `"Record DRC Meeting Minutes"` and `"Save Minutes"` button are fully visible and accessible via scroll.
  4. Fill Date, Agenda, Decisions, and click `"Save Minutes"`. Assert entry appends to table.
  5. Click `"Finalize Minutes"`; assert status badge turns to `"Finalized"`.

#### Page 62: DRC Reports & Analytics
- **Route**: `http://localhost:5173/drc/reports`
- **Component**: `DRCReports.jsx`
- **Role Required**: `drc`
- **Primary Process**: Statistical summaries on synopsis approvals, rejection ratios, and average committee turnaround times.
- **Key DOM Elements**: Date range picker, analytical breakdown charts, export button.
- **AI Test Action**: Filter by date range; assert metrics re-calculate.

#### Page 63: DRC Notifications
- **Route**: `http://localhost:5173/drc/notifications`
- **Component**: `DRCNotifications.jsx`
- **Role Required**: `drc`
- **Primary Process**: Alerts committee members regarding upcoming review panels and pending synopsis drafts.
- **Key DOM Elements**: Notification cards, mark as read toggle.
- **AI Test Action**: Mark unread notifications as read.

---

## Section 2: Step-by-Step Autonomous AI Test Execution Sequences

An AI test agent should execute these test suites in sequential order.

### Test Suite A: Public & Authentication Test Sequence
1. `GET http://localhost:5173/` -> Assert HTTP 200, title present.
2. `CLICK` `a[href="/login"]` -> Assert URL is `/login`.
3. `TYPE` `email="wrong@rms.edu"`, `password="wrong"` -> `CLICK` submit -> Assert error toast appears.
4. `CLICK` button `"Scholar"` (demo pill) -> `CLICK` submit -> Assert redirect to `/scholar`.
5. `CLICK` Logout -> Assert redirect to `/login`.
6. Repeat step 4 for `"Supervisor"`, `"HOD"`, `"DRC"`, and `"Admin"`.

### Test Suite B: Scholar Lifecycle & Direct Thesis Upload
1. Log in as `Supervisor` (`supervisor@rms.edu` / `supervisor123`).
2. Navigate to `/supervisor/thesis`.
3. Click button `"＋ Upload Thesis"`.
4. In modal, select Scholar from dropdown, type title `"Deep Learning in Genomic Sequencing"`, attach mock file, click `"Upload Thesis"`.
5. Assert toast `"Thesis draft uploaded successfully!"`.
6. Assert submission appears at top of table with status `"Under Review"`.
7. Assert `localStorage.getItem('rms_thesis_submissions')` contains the new record.

### Test Suite C: Coursework Marks & Auto-Calculation
1. Log in as `Supervisor`.
2. Navigate to `/supervisor/coursework-details`.
3. Assert table headers include: `COURSE-WORK`, `INTERNAL`, `EXTERNAL`, `E-SCRIPT`.
4. In row 1:
   - Select Coursework type: `"Research Methodology"`.
   - Type Internal: `"26"`.
   - Type External: `"32"`.
   - Assert dynamic Result text reads `"✅ PASS"` ($26 + 32 = 58 \ge 50$).
5. In row 2:
   - Type Internal: `"12"`.
   - Type External: `"18"`.
   - Assert dynamic Result text reads `"❌ FAIL"` ($12 + 18 = 30 < 50$).
6. In row 1, attach mock file in `E-SCRIPT` column; assert filename chip displays with remove button.
7. Click `"💾 Save Details"`; assert toast `"Coursework details saved successfully!"`.

### Test Suite D: DC Meeting Scheduling & Minutes Upload
1. Log in as `Supervisor`.
2. Navigate to `/supervisor/schedule-dc-meeting`.
3. Assert right-side panel card title is `"Minutes Upload"` (not "Pre-read Documents").
4. Select Scholar, choose meeting type `"1st DC Meeting"`, pick Date and Time, set Venue.
5. In `"Minutes Upload"` card, attach mock file; assert file chip displays.
6. Click `"📅 Schedule Meeting"`; assert toast `"DC Meeting scheduled successfully!"`.

### Test Suite E: Viva Voce Meeting Scheduling with Examiner Profile
1. Log in as `Supervisor`.
2. Navigate to `/supervisor/thesis-viva`.
3. Assert page title is `"Viva Voce Meeting Schedule"`.
4. Click topbar button `"📅 Schedule Meeting"`.
5. In modal, fill:
   - Scholar: Select candidate.
   - Date: `2026-11-15`.
   - Time: `10:30 AM`.
   - Venue: `Main Auditorium`.
   - Examiner Name: `Dr. K. S. Raman`.
   - Department: `Computer Applications`.
   - Address: `Anna University, Guindy, Chennai - 600025`.
   - School Studied: `University of Madras`.
6. Click `"Schedule Viva"`.
7. Assert toast `"Viva Voce exam scheduled successfully!"`.
8. Assert row appends to table displaying candidate name, venue, full examiner address, and status.
9. Refresh page; assert meeting persists via `localStorage.getItem('rms_viva_voce_meetings')`.

### Test Suite F: DRC Scholars Directory & 4-Column Meeting Schedule
1. Log in as `DRC` (`drc@rms.edu` / `drc123`).
2. Navigate to `/drc/scholars`.
3. Assert scholars with joining year $\ge 2024$ show `"✨ RECENTLY JOINED"` badge and green highlighted card.
4. Click `"View Full Profile"` on any scholar; assert academic detail modal opens.
5. Navigate to `/drc/meetings`.
6. Assert table columns strictly follow:
   - `Candidate Name`
   - `Meeting Date, Time & Venue`
   - `Regards Title`
   - `Status`
   - `Actions`
7. Click `"＋ Meeting Schedule"`. Enter details, submit; assert meeting appears in 4-column format.

### Test Suite G: DRC Meeting Minutes (MoM) Viewport Overflow Check
1. Log in as `DRC`.
2. Set viewport dimensions to `1024x600` (short screen height).
3. Navigate to `/drc/minutes`.
4. Click `"＋ Record Minutes"`.
5. Assert modal backdrop allows vertical scrolling (`overflow-y: auto`).
6. Assert modal header `"Record DRC Meeting Minutes"` and footer buttons (`Cancel`, `Save Minutes`) are completely accessible and not clipped.
7. Fill fields and save. Click `"Finalize Minutes"`; assert status updates to `"Finalized"`.

---

## Section 3: Test Credentials & State Seeding Reference

| Role Name | Demo Email | Demo Password | Quick Switcher Pill Text | Default Landing Route |
| :--- | :--- | :--- | :--- | :--- |
| **System Administrator** | `admin@rms.edu` | `admin123` | `"Admin"` | `http://localhost:5173/admin` |
| **PhD Research Scholar** | `scholar@rms.edu` | `scholar123` | `"Scholar"` | `http://localhost:5173/scholar` |
| **Research Supervisor** | `supervisor@rms.edu` | `supervisor123` | `"Supervisor"` | `http://localhost:5173/supervisor` |
| **Head of Dept (HOD)** | `hod@rms.edu` | `hod123` | `"HOD"` | `http://localhost:5173/hod` |
| **DRC Chairman** | `drc@rms.edu` | `drc123` | `"DRC"` | `http://localhost:5173/drc` |

### Key LocalStorage Schemas for Testing Agents:
```javascript
// rms_viva_voce_meetings
[
  {
    id: 1730000000000,
    regNo: "BDU2020410331",
    name: "VIMAL VANI K",
    discipline: "COMPUTER SCIENCE",
    date: "2026-08-15",
    time: "10:00 AM",
    venue: "Seminar Hall A",
    examinerName: "Dr. Ramesh Babu",
    examinerDept: "Computer Science",
    examinerAddress: "123 University Ave, Chennai",
    examinerSchool: "IIT Madras",
    status: "Scheduled"
  }
]

// rms_thesis_submissions
[
  {
    id: 1730000000001,
    scholarName: "Ahmed Mansoor",
    scholarId: "PH2021008",
    dept: "Computer Science",
    title: "Deep Learning Architectures for Signal Processing",
    date: "Oct 14, 2026",
    status: "Under Review"
  }
]
```

---

## Section 4: AI Agent Assertion Checklist & Exit Criteria

An autonomous AI testing agent can mark the system as **100% TEST PASSED** when:
- [x] All 63 web routes load with HTTP 200 and zero unhandled React runtime errors in console.
- [x] All 5 demo login credentials successfully authenticate and redirect to their designated role dashboard.
- [x] Role-based protected routes reject unauthorized access (e.g. Scholar cannot access `/admin/*` or `/hod/*`).
- [x] Coursework mark entry dynamically calculates `PASS` ($\ge 50$) and `FAIL` ($< 50$) and accepts row-level E-script file uploads.
- [x] DC Meeting scheduling page displays `"Minutes Upload"` card and attaches documents.
- [x] Supervisor can directly upload a thesis via `"＋ Upload Thesis"` and status persists in `localStorage`.
- [x] Viva Voce scheduling captures candidate, date/time/venue, and all 4 examiner fields (Name, Dept, Address, School Studied).
- [x] DRC View Scholars highlights $\ge 2024$ candidates with `"✨ RECENTLY JOINED"` badge.
- [x] DRC Meetings displays exactly the 4 requested columns (`Candidate Name`, `Meeting Date/Time/Venue`, `Regards Title`, `Status`).
- [x] DRC Meeting Minutes modal is fully scrollable and free of viewport clipping on small screen heights.
