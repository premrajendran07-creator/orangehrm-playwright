# GitHub CI, Email, and SharePoint Setup

## 1. Initialize and push the repository

Run in PowerShell:

```powershell
cd C:\PlayWright
git init -b main
git add .
git status
git commit -m "Add Playwright OrangeHRM automation"
```

Create an empty repository on GitHub. Do not initialize it with README, `.gitignore`, or a license if you want the local first push to remain linear.

```powershell
git remote add origin https://github.com/YOUR_ORG/YOUR_REPO.git
git push -u origin main
```

Before committing, verify that `.env` is absent from `git status`. The `.gitignore` excludes `.env` and `.env.*` while retaining `.env.example`.

## 2. Add repository secrets

In GitHub: **Settings > Secrets and variables > Actions > New repository secret**.

Required test secret:

| Secret | Value |
|---|---|
| `ORANGEHRM_BASE_URL` | `https://opensource-demo.orangehrmlive.com` |
| `ORANGEHRM_USERNAME` | Public demo username |
| `ORANGEHRM_PASSWORD` | Public demo password |

Email secrets:

| Secret | Example |
|---|---|
| `SMTP_SERVER` | `smtp.gmail.com` or Microsoft 365 SMTP host |
| `SMTP_PORT` | `465` |
| `SMTP_USERNAME` | SMTP account username |
| `SMTP_PASSWORD` | SMTP app password or secret |
| `MAIL_FROM` | Sender email address |
| `MAIL_TO` | Comma-separated recipient addresses |

Gmail:

1. Enable 2-step verification.
2. Create an App Password.
3. Use that app password as `SMTP_PASSWORD`.
4. Set `SMTP_PORT=465` and `SMTP_SERVER=smtp.gmail.com`.

Microsoft 365:

1. Enable SMTP AUTH for the sender account only if organization policy permits it.
2. Use the tenant-approved SMTP endpoint, username, and password/app credential.

## 3. Configure Microsoft Graph and SharePoint

Use a Microsoft Entra app registration:

1. Open **Microsoft Entra admin center > App registrations**.
2. Create a new registration.
3. Open **Certificates & secrets** and create a client secret.
4. Open **API permissions > Add permission > Microsoft Graph > Application permissions**.
5. Add `Sites.Selected`.
6. Grant tenant administrator consent.

Get the SharePoint drive ID using Microsoft Graph or Graph Explorer:

```text
GET https://graph.microsoft.com/v1.0/sites/YOUR_TENANT.sharepoint.com:/sites/YOUR_SITE:/?$select=id,webUrl
```

Copy the returned site `id`, then get the document library drive:

```text
GET https://graph.microsoft.com/v1.0/sites/SITE_ID/drives
```

Choose the Documents drive and copy its `id`.

Grant the app access to that specific SharePoint site. The recommended method is Microsoft Graph `Sites.Selected`; the app registration must be granted permission to the site by an administrator.

Add these GitHub secrets:

| Secret | Value |
|---|---|
| `AZURE_TENANT_ID` | Entra tenant directory ID |
| `AZURE_CLIENT_ID` | App registration application ID |
| `AZURE_CLIENT_SECRET` | App registration client secret |
| `SHAREPOINT_DRIVE_ID` | SharePoint Documents drive ID |
| `SHAREPOINT_FOLDER` | `PlaywrightReports` or another document-library folder |

The workflow keeps exactly one rolling SharePoint copy:

- `playwright-report-latest.zip`

GitHub Actions separately retains artifacts for run history.

The HTML report remains available in both GitHub Actions artifacts and SharePoint.

## 4. Run workflows

The workflow runs automatically on:

- Push to `main` or `master`
- Pull request to `main` or `master`
- Manual `workflow_dispatch`

For manual execution:

1. Open GitHub repository.
2. Open **Actions**.
3. Select **OrangeHRM Playwright Tests**.
4. Select **Run workflow**.

## 5. Download the latest report

From GitHub:

1. Open the workflow run.
2. Open **Artifacts**.
3. Download `playwright-report-run-RUN_NUMBER`.

The zip attachment in email is the Playwright HTML report package.

From SharePoint:

1. Open the configured Documents library.
2. Open `PlaywrightReports`.
3. Download `playwright-report-latest.zip`.

## 6. Rotate secrets

Immediately rotate SMTP and Azure client secrets on a regular schedule. Never commit `.env`, SMTP passwords, or Azure client secrets.

## 7. Recommended branch protection

In GitHub repository settings:

1. Open **Branches**.
2. Add a rule for `main`.
3. Enable **Require status checks to pass**.
4. Select **OrangeHRM Playwright Tests**.
