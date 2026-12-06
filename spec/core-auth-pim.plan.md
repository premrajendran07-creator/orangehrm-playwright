# OrangeHRM QA Test Plan - Core and PIM

## Application Overview

OrangeHRM authentication, dashboard, and PIM coverage. P0/P1/P2/P3 reflects business impact. Use fresh contexts and unique cleanup-safe test data.

## Test Scenarios

### 1. Authentication and Session

**Seed:** `tests/seed.spec.ts`

#### 1.1. [P0] Valid login

**File:** `tests/auth/valid-login.spec.ts`

**Steps:**
  1. Open login in a fresh context.
    - expect: Login form and branding render.
    - expect: No authenticated content is shown.
  2. Enter known demo credentials and login.
    - expect: Dashboard loads.
    - expect: User menu and sidebar are available.
  3. Open a protected module and reload.
    - expect: The session remains authenticated.

#### 1.2. [P0] Invalid credentials and required fields

**File:** `tests/auth/invalid-login.spec.ts`

**Steps:**
  1. Submit with empty fields.
    - expect: Required validation appears.
    - expect: No dashboard navigation occurs.
  2. Test unknown username, wrong password, whitespace, and long input.
    - expect: Invalid or validation feedback appears.
    - expect: Password is masked.
    - expect: No protected content or server error appears.

#### 1.3. [P0] Logout and protected routes

**File:** `tests/auth/logout.spec.ts`

**Steps:**
  1. Login, open user menu, and logout.
    - expect: Login page appears.
    - expect: Session is invalidated.
  2. Use Back and open a protected URL.
    - expect: Protected content is not accessible.

#### 1.4. [P1] Forgot password

**File:** `tests/auth/forgot-password.spec.ts`

**Steps:**
  1. Open Forgot Password and submit empty, unknown, and known usernames.
    - expect: Empty input is rejected.
    - expect: Responses do not expose account existence.
    - expect: Login remains available.

#### 1.5. [P2] Login keyboard and responsive behavior

**File:** `tests/auth/login-responsive.spec.ts`

**Steps:**
  1. Use Tab, Shift+Tab, Enter and common viewport sizes.
    - expect: Logical focus and visible focus indicators exist.
    - expect: No clipping or overflow occurs.

#### 1.6. [P1] Reusable login setup

**File:** `tests/support/session.spec.ts`

**Steps:**
  1. Create a fresh context, login, and dispose/logout after test.
    - expect: Tests begin with known state.
    - expect: Session and credentials do not leak between tests.

### 2. Global Navigation and Dashboard

**Seed:** `tests/seed.spec.ts`

#### 2.1. [P0] Sidebar route coverage

**File:** `tests/dashboard/navigation.spec.ts`

**Steps:**
  1. Open every visible sidebar module.
    - expect: Each route loads without 404 or server error.
    - expect: Authorized content appears.
  2. Open protected URLs directly.
    - expect: Unauthorized routes use login or denied state consistently.

#### 2.2. [P1] Dashboard widgets

**File:** `tests/dashboard/widgets.spec.ts`

**Steps:**
  1. Inspect widgets, charts, quick launch, and employee distribution.
    - expect: Widgets render values or documented empty states.
    - expect: No console errors occur.
  2. Resize and reload.
    - expect: Widgets reflow without overlap.
    - expect: Data remains consistent.

#### 2.3. [P1] User menu

**File:** `tests/dashboard/user-menu.spec.ts`

**Steps:**
  1. Open account menu and available About, password, and support options.
    - expect: Available actions open the correct view.
    - expect: No broken link or endpoint appears.

#### 2.4. [P2] Search and resilience

**File:** `tests/dashboard/search-resilience.spec.ts`

**Steps:**
  1. Search known, unknown, partial, and special-character terms.
    - expect: Relevant matches or clear no-result feedback appear.
    - expect: Input is safely handled.
  2. Throttle network or block a widget request.
    - expect: Other dashboard features remain usable.
    - expect: No endless spinner or blank page remains.

### 3. PIM Employee Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. [P0] Add employee happy path

**File:** `tests/pim/add-employee.spec.ts`

**Steps:**
  1. Open PIM > Add Employee.
    - expect: Identity, employee id, photograph, and login controls are clear.
  2. Enter unique valid identity and optional login details.
    - expect: Employee is created and profile opens.
    - expect: Success confirmation appears.
  3. Search for the employee by name and id.
    - expect: Created employee is retrievable exactly once.

#### 3.2. [P0] Add employee validation

**File:** `tests/pim/add-employee-validation.spec.ts`

**Steps:**
  1. Submit missing required fields.
    - expect: Required validation appears.
    - expect: No record is created.
  2. Reuse an employee id and upload invalid/oversized files.
    - expect: Duplicate and file validation prevent save.
    - expect: Existing profile/photo remains unchanged.

#### 3.3. [P1] Employee search and pagination

**File:** `tests/pim/search.spec.ts`

**Steps:**
  1. Search with name, id, status, job title, and supervisor.
    - expect: Each filter and combined criteria return the correct intersection.
  2. Clear filters and paginate.
    - expect: Reset restores the list.
    - expect: No duplicate or missing rows occur.
  3. Search nonexistent and special-character values.
    - expect: Clear no-record state appears.
    - expect: No crash or unsafe interpretation occurs.

#### 3.4. [P1] Employee profile editing

**File:** `tests/pim/edit-profile.spec.ts`

**Steps:**
  1. Edit personal, contact, emergency, dependent, immigration, job, salary, reports, and qualifications.
    - expect: Valid data saves and survives reload.
    - expect: Invalid values receive clear validation.
  2. Cancel an unsaved edit.
    - expect: Unsaved changes do not persist unless discard behavior is clearly indicated.

#### 3.5. [P1] Termination and rehire

**File:** `tests/pim/termination.spec.ts`

**Steps:**
  1. Terminate a test employee with date and reason.
    - expect: Status becomes terminated and reason/date persist.
  2. Search terminated records and attempt normal updates.
    - expect: Filters work and inappropriate mutations are restricted.
  3. Rehire/reactivate and clean up.
    - expect: Status becomes active with consistent history.
    - expect: Test data is removed or restored.

#### 3.6. [P2] Photograph upload

**File:** `tests/pim/photo.spec.ts`

**Steps:**
  1. Upload valid image and reload.
    - expect: Photo renders and persists.
  2. Upload wrong-format, corrupted, or oversized file.
    - expect: Clear format/size error appears.
    - expect: Existing photo remains unchanged.

#### 3.7. [P1] Reusable employee lifecycle

**File:** `tests/pim/lifecycle.spec.ts`

**Steps:**
  1. Create unique employee with and without login, exercise profile, and delete when permitted.
    - expect: Record existence matches each lifecycle step.
    - expect: Cleanup leaves no stale profile or attachment.
