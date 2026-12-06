# OrangeHRM QA Test Plan - Operations

## Application Overview

OrangeHRM Admin, Leave, Time, and Recruitment coverage. P0/P1/P2/P3 reflects business impact. Use shared-demo-safe unique records and cleanup.

## Test Scenarios

### 1. Admin User and Organization

**Seed:** `tests/seed.spec.ts`

#### 1.1. [P0] Create, search, and delete system user

**File:** `tests/admin/system-users.spec.ts`

**Steps:**
  1. Add a user with unique username, employee, role, password, and status.
    - expect: User is created and success confirmation appears.
  2. Search by username, role, employee, and status.
    - expect: Matching and nonmatching criteria behave correctly.
  3. Delete the test user.
    - expect: Confirmation is required.
    - expect: Deleted user cannot authenticate and no stale row remains.

#### 1.2. [P0] System-user validation

**File:** `tests/admin/system-user-validation.spec.ts`

**Steps:**
  1. Submit empty fields or unassigned employee.
    - expect: Required/autocomplete errors prevent save.
  2. Reuse username and submit mismatched or weak password.
    - expect: Duplicate, mismatch, and policy errors appear.
    - expect: No partial user is created.

#### 1.3. [P1] Disable and re-enable user

**File:** `tests/admin/user-status.spec.ts`

**Steps:**
  1. Disable test user and attempt login.
    - expect: Login is blocked.
    - expect: Admin list shows Disabled.
  2. Re-enable and retry login.
    - expect: Login is restored according to role.
    - expect: Test user is cleaned up.

#### 1.4. [P1] Job configuration lifecycle

**File:** `tests/admin/job-config.spec.ts`

**Steps:**
  1. Create, edit, search, and delete job titles/categories.
    - expect: Valid records save; duplicate/empty values are rejected.
    - expect: List reflects lifecycle.
  2. Create pay grades and employment statuses.
    - expect: Valid records save once and can be assigned in PIM.

#### 1.5. [P1] Organization structure and locations

**File:** `tests/admin/organization.spec.ts`

**Steps:**
  1. Edit general information and inspect structure.
    - expect: Valid values save and hierarchy renders correctly.
  2. Add, edit, and delete units and locations.
    - expect: Mutation is confirmed.
    - expect: Invalid hierarchy or duplicate names are rejected.
    - expect: Lists survive reload.

#### 1.6. [P1] Qualifications and nationalities

**File:** `tests/admin/qualifications.spec.ts`

**Steps:**
  1. Create, edit, search, and delete qualifications and nationalities.
    - expect: Valid records appear in PIM assignment lists.
    - expect: Duplicates/empty values are rejected.
    - expect: Referenced deletes are protected or confirmed.

### 2. Leave Management

**Seed:** `tests/seed.spec.ts`

#### 2.1. [P0] Apply and cancel leave

**File:** `tests/leave/apply.spec.ts`

**Steps:**
  1. Apply valid future leave with type and comment.
    - expect: Request is Pending and confirmation appears.
    - expect: Balance is consistent.
  2. Cancel the test request.
    - expect: Status becomes Canceled.
    - expect: Balance reconciles.

#### 2.2. [P0] Leave validation

**File:** `tests/leave/leave-validation.spec.ts`

**Steps:**
  1. Submit empty fields, end-before-start, overlap, past dates, and excessive duration.
    - expect: Applicable policy or field validation prevents invalid request.
    - expect: No balance or duplicate row is created.

#### 2.3. [P1] Assign leave

**File:** `tests/leave/assign.spec.ts`

**Steps:**
  1. Assign valid leave to a test employee.
    - expect: Employee/balance autocomplete works.
    - expect: Request appears under employee.
  2. Use unknown employee or invalid dates.
    - expect: Validation prevents assignment.
    - expect: No unintended employee mutation occurs.

#### 2.4. [P1] Approve and reject leave

**File:** `tests/leave/workflow.spec.ts`

**Steps:**
  1. Approve and reject pending test requests.
    - expect: Statuses, comments, employee view, and balances update consistently.
  2. Attempt invalid transition or action outside eligibility.
    - expect: Action is disabled or denied.
    - expect: Balance remains correct.

#### 2.5. [P1] Leave lists, calendar, and reports

**File:** `tests/leave/list-report.spec.ts`

**Steps:**
  1. Filter by employee, date, status, and leave type.
    - expect: Filters and combined criteria are consistent.
  2. Open calendar and reports.
    - expect: Dates and totals reconcile.
    - expect: Export works when supported.

#### 2.6. [P1] Entitlements and holidays

**File:** `tests/leave/entitlements.spec.ts`

**Steps:**
  1. Add, edit, and delete an entitlement.
    - expect: Confirmation protects mutation.
    - expect: Balance recalculates correctly.
  2. Create, view, edit, and remove a test holiday.
    - expect: Calendar reflects holiday and test data is removed.

### 3. Time and Timesheets

**Seed:** `tests/seed.spec.ts`

#### 3.1. [P0] Punch in and out

**File:** `tests/time/punch.spec.ts`

**Steps:**
  1. Punch in with valid note.
    - expect: Timestamp and employee context save.
    - expect: Duplicate open punch is prevented or clearly handled.
  2. Punch out.
    - expect: A single matching interval is created.
    - expect: Attendance/timesheet views show it.
  3. Clean up open punch.
    - expect: No stale test interval remains.

#### 3.2. [P1] Timesheet submit and approval

**File:** `tests/time/timesheet.spec.ts`

**Steps:**
  1. Add valid project/activity entries.
    - expect: Rows and hour totals save correctly.
  2. Submit, then approve/reject as eligible approver.
    - expect: Status and comments persist.
    - expect: Requester sees the final status.

#### 3.3. [P1] Timesheet validation

**File:** `tests/time/timesheet-validation.spec.ts`

**Steps:**
  1. Enter empty, negative, zero, or over-24-hour values.
    - expect: Validation prevents save.
    - expect: No partial row is created.
  2. Enter duplicate/overlapping entries and cancel edits.
    - expect: Policy feedback is clear.
    - expect: Saved rows remain unchanged.

#### 3.4. [P1] Attendance and reports

**File:** `tests/time/attendance.spec.ts`

**Steps:**
  1. Filter attendance and run reports.
    - expect: Records and totals reconcile.
    - expect: Export is readable when supported.
  2. Add/edit an allowed attendance record.
    - expect: Timestamps/duration validate.
    - expect: Success/audit indication appears.

#### 3.5. [P1] Customers, projects, and activities

**File:** `tests/time/projects.spec.ts`

**Steps:**
  1. Create unique customer, project, and activities.
    - expect: Records save and appear in timesheet selectors.
  2. Submit duplicates/empty fields or delete referenced data.
    - expect: Validation prevents invalid records.
    - expect: Referenced data is protected or confirmed.

### 4. Recruitment

**Seed:** `tests/seed.spec.ts`

#### 4.1. [P0] Vacancy lifecycle

**File:** `tests/recruitment/vacancy.spec.ts`

**Steps:**
  1. Create unique active vacancy.
    - expect: Vacancy saves and appears in search.
  2. Edit and disable/delete test vacancy.
    - expect: Status/details persist and cleanup succeeds.

#### 4.2. [P1] Vacancy validation

**File:** `tests/recruitment/vacancy-validation.spec.ts`

**Steps:**
  1. Submit empty fields, invalid manager, duplicate name, or negative positions.
    - expect: Validation prevents save.
    - expect: No invalid vacancy is created.

#### 4.3. [P1] Candidate add and search

**File:** `tests/recruitment/candidate.spec.ts`

**Steps:**
  1. Add unique candidate with vacancy and resume.
    - expect: Candidate and supported attachment save and display.
  2. Search by name, vacancy, status, date, and method.
    - expect: Filters return only matching candidates.
    - expect: Reset restores list.
  3. Clean up test candidate.
    - expect: Removal is confirmed and stale resume/search data is removed.

#### 4.4. [P0] Candidate hiring workflow

**File:** `tests/recruitment/workflow.spec.ts`

**Steps:**
  1. Move candidate through allowed statuses and rejection.
    - expect: Only allowed transitions work.
    - expect: History/comments/reasons persist.
  2. Complete hire if supported.
    - expect: PIM handoff is correct and no duplicate employee is created accidentally.

#### 4.5. [P1] Candidate resume and input edge

**File:** `tests/recruitment/candidate-edge.spec.ts`

**Steps:**
  1. Upload valid, wrong-type, corrupt, and oversized resumes.
    - expect: Supported files upload; invalid files are rejected.
    - expect: Existing candidate remains intact.
  2. Enter malformed email and unsafe or overlength text.
    - expect: Validation or safe escaping prevents corruption.
