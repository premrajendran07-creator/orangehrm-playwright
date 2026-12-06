# OrangeHRM QA Test Plan - Self-Service and Quality

## Application Overview

Cross-functional OrangeHRM automation plan. P0/P1/P2/P3 priority reflects business impact. Tests use fresh contexts, unique data, and cleanup. Public demo data is shared.

## Test Scenarios

### 1. My Info and Employee Self-Service

**Seed:** `tests/seed.spec.ts`

#### 1.1. [P0] Employee profile access

**File:** `tests/my-info/profile.spec.ts`

**Steps:**
  1. Open My Info and inspect every available section.
    - expect: Authenticated employee profile is displayed.
    - expect: Role-restricted fields and sections are not exposed.
  2. Reload a profile section.
    - expect: Session remains and data belongs to the authenticated employee.

#### 1.2. [P1] Update allowed profile fields

**File:** `tests/my-info/profile-edit.spec.ts`

**Steps:**
  1. Update allowed fields and add valid attachments.
    - expect: Valid values save and survive reload.
    - expect: Success feedback appears.
  2. Enter invalid dates, email, phone, or overlength text.
    - expect: Field validation prevents save.
    - expect: Existing values remain unchanged.

#### 1.3. [P1] Change password

**File:** `tests/my-info/change-password.spec.ts`

**Steps:**
  1. Submit mismatched passwords and/or wrong current password.
    - expect: Change is denied and old password remains valid.
  2. Set a strong test password, logout, login with new password, then restore demo password.
    - expect: New password authenticates.
    - expect: Old password fails.
    - expect: Shared demo credentials are restored.

#### 1.4. [P1] Attachments

**File:** `tests/my-info/attachments.spec.ts`

**Steps:**
  1. Upload supported file and comment.
    - expect: Attachment appears and downloads correctly.
  2. Delete or replace attachment and upload invalid file.
    - expect: Confirmed delete removes stale file.
    - expect: Invalid file is rejected.

### 2. Directory, Buzz, Claims, Maintenance

**Seed:** `tests/seed.spec.ts`

#### 2.1. [P1] Employee directory

**File:** `tests/directory/directory.spec.ts`

**Steps:**
  1. Search known/unknown names and filter by job/title/location.
    - expect: Only matching employee records appear.
    - expect: No-result and reset states are clear.

#### 2.2. [P1] Buzz post lifecycle

**File:** `tests/buzz/buzz.spec.ts`

**Steps:**
  1. Create text post, like/comment, and delete owned content.
    - expect: Post/count/comment updates exactly once.
    - expect: Only owned content is deletable.
  2. Submit blank or unsupported content.
    - expect: Validation prevents blank or unsafe submission.

#### 2.3. [P2] Claim workflow

**File:** `tests/claim/claim.spec.ts`

**Steps:**
  1. Create a claim with event, currency, amount, and attachment.
    - expect: Claim appears in submitter status and totals.
    - expect: Invalid or negative amount is rejected.
  2. Approve/reject as eligible approver.
    - expect: Status/history remain consistent.
    - expect: Test claim and attachment are cleaned up.

#### 2.4. [P2] Maintenance guarded access

**File:** `tests/maintenance/maintenance.spec.ts`

**Steps:**
  1. Open Maintenance and attempt invalid verification.
    - expect: Purge cannot start.
    - expect: Explicit denial or verification prompt appears.
  2. Verify destructive actions require confirmation.
    - expect: No shared demo data can be purged accidentally.

#### 2.5. [P2] Optional module availability

**File:** `tests/optional/modules.spec.ts`

**Steps:**
  1. Open every module exposed to the demo role.
    - expect: Available modules load without 404/server error.
    - expect: Unavailable modules are hidden or clearly denied.
  2. Repeat at narrow and wide viewports.
    - expect: Navigation and controls remain usable.

### 3. Cross-Functional Quality

**Seed:** `tests/seed.spec.ts`

#### 3.1. [P0] Role authorization matrix

**File:** `tests/security/authorization.spec.ts`

**Steps:**
  1. Use available role variants to open modules and mutate records.
    - expect: Each role may only view and act within its grants.
    - expect: Direct URLs enforce the same authorization.
  2. Refresh and use browser history after role/logout change.
    - expect: Stale privileged actions are hidden or denied.

#### 3.2. [P0] Unsafe input smoke

**File:** `tests/security/input-safety.spec.ts`

**Steps:**
  1. Enter HTML/script-like, SQL-looking, quotes, slashes, Unicode, emoji, and right-to-left text.
    - expect: Scripts do not execute.
    - expect: Input is escaped or validated.
    - expect: No database/server errors or encoding corruption occurs.

#### 3.3. [P1] Network and console resilience

**File:** `tests/resilience/network.spec.ts`

**Steps:**
  1. Throttle network and fail one optional request during login or CRUD.
    - expect: Core UI remains stable.
    - expect: Failure has understandable feedback.
    - expect: No endless spinner or uncaught exception remains.

#### 3.4. [P1] Responsive desktop/mobile behavior

**File:** `tests/resilience/responsive.spec.ts`

**Steps:**
  1. Run login, PIM search, leave apply, and timesheet at desktop/tablet/mobile widths.
    - expect: Tables/dialogs reflow.
    - expect: No page overflow, overlap, or clipped primary action occurs.
  2. Rotate/resize with a dialog open.
    - expect: Dialog and focus remain usable.

#### 3.5. [P1] Export and download

**File:** `tests/resilience/downloads.spec.ts`

**Steps:**
  1. Download available report or attachment.
    - expect: File starts and is nonempty with the advertised format.
    - expect: No error page appears.
  2. Cancel or simulate download failure.
    - expect: UI remains usable and reports the failure clearly.

#### 3.6. [P2] Keyboard and accessibility smoke

**File:** `tests/accessibility/accessibility.spec.ts`

**Steps:**
  1. Tab through login, list, apply form, and dialog.
    - expect: Logical focus order and visible focus exist.
    - expect: Controls expose names/labels.
    - expect: Dialog traps and releases focus correctly.
  2. Complete submit/cancel actions using keyboard only.
    - expect: Actions work and validation/success is visibly or accessibly announced.

#### 3.7. [P2] Cross-browser smoke

**File:** `tests/resilience/browser-compat.spec.ts`

**Steps:**
  1. Run login, PIM search, Leave Apply, and Timesheet in Chromium, Firefox, and WebKit.
    - expect: Core functionality is equivalent.
    - expect: No browser-specific layout or console error appears.

#### 3.8. [P3] Reusable data lifecycle helpers

**File:** `tests/support/data-lifecycle.spec.ts`

**Steps:**
  1. Generate unique employee, user, leave, vacancy, candidate, project, and claim names.
    - expect: Names are collision-resistant and test records remain identifiable.
  2. Run cleanup and verify dependent records/attachments.
    - expect: Shared demo state is restored.
    - expect: No helper deletes unrelated records.
