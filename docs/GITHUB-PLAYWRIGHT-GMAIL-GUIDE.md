# OrangeHRM Playwright GitHub and Gmail Setup Guide

This guide covers the complete setup from creating the GitHub repository to receiving a Playwright HTML report by email every day.

## 1. Prepare the project

Open PowerShell and change to the project folder:

```powershell
cd C:\PlayWright
```

Confirm Git is available:

```powershell
git --version
```

Confirm Node and npm are available:

```powershell
node --version
npm --version
```

## 2. Create a GitHub repository

1. Open https://github.com.
2. Sign in.
3. Click the `+` button in the top-right.
4. Select **New repository**.
5. Enter `orangehrm-playwright` as the repository name.
6. Select **Private**.
7. Do not select **Add README**.
8. Do not select **Add .gitignore**.
9. Do not select a license.
10. Click **Create repository**.
11. Copy the HTTPS repository URL.

Example:

```text
https://github.com/YOUR_USERNAME/orangehrm-playwright.git
```

## 3. Initialize Git locally

Run:

```powershell
cd C:\PlayWright
git init -b main
git add .
git commit -m "Initial Playwright automation project"
```

Configure Git identity if prompted:

```powershell
git config --global user.name "Your Name"
git config --global user.email "jrpremkumar2k@gmail.com"
git add .
git commit -m "Initial Playwright automation project"
```

## 4. Connect to GitHub

Replace `YOUR_USERNAME` with the GitHub username:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/orangehrm-playwright.git
git branch -M main
git push -u origin main
```

Complete GitHub browser authentication if prompted.

## 5. Verify secrets are not committed

```powershell
git ls-files .env
git check-ignore -v .env
```

The first command must print nothing.

The second command must show `.env` is ignored.

Never commit `.env`, Gmail App Passwords, or OrangeHRM passwords.

## 6. Create a Gmail App Password

Use the Gmail account that will send and receive reports.

1. Open https://myaccount.google.com/security.
2. Enable **2-Step Verification** if it is disabled.
3. Open **App passwords**.
4. Select **Other (Custom name)**.
5. Enter `GitHub Playwright`.
6. Click **Create**.
7. Copy the 16-character password.

Do not use the normal Gmail password.

## 7. Add OrangeHRM secrets to GitHub

Open:

```text
Repository > Settings > Secrets and variables > Actions
```

Click **New repository secret** for each secret.

| Secret name | Value |
|---|---|
| `ORANGEHRM_BASE_URL` | `https://opensource-demo.orangehrmlive.com` |
| `ORANGEHRM_USERNAME` | OrangeHRM demo username |
| `ORANGEHRM_PASSWORD` | OrangeHRM demo password |

## 8. Add Gmail secrets to GitHub

Create these repository secrets:

| Secret name | Value |
|---|---|
| `SMTP_SERVER` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USERNAME` | `jrpremkumar2k@gmail.com` |
| `SMTP_PASSWORD` | Gmail App Password |
| `MAIL_FROM` | `jrpremkumar2k@gmail.com` |
| `MAIL_TO` | `jrpremkumar2k@gmail.com` |

Use `MAIL_TO` for the account that receives the report.

## 9. Understand the workflow

The workflow file is:

```text
.github/workflows/playwright.yml
```

It:

- Checks out the repository.
- Installs Node.js.
- Installs dependencies.
- Installs Chromium.
- Runs positive and negative Playwright tests serially.
- Creates `playwright-report.zip`.
- Uploads a GitHub artifact.
- Emails the report to `MAIL_TO`.
- Marks the workflow failed if Playwright tests fail.

## 10. Schedule a daily run

The workflow schedule is currently:

```yaml
schedule:
  - cron: '30 2 * * *'
```

GitHub cron schedules use UTC, not local time.

`30 2 * * *` means:

- Every day
- 02:30 UTC

India Standard Time is UTC+05:30.

To run at 08:00 IST:

- 08:00 IST minus 05:30 = 02:30 UTC
- Keep `30 2 * * *`

To run at 10:00 IST:

- 10:00 IST minus 05:30 = 04:30 UTC
- Use `30 4 * * *`

To run at midnight IST:

- Midnight minus 05:30 = 18:30 previous UTC day
- Use `30 18 * * *`

GitHub scheduled workflows can run with delay during heavy platform usage.

## 11. Push workflow changes

```powershell
cd C:\PlayWright
git add .github/workflows/playwright.yml
git commit -m "Configure daily Playwright report email"
git push
```

## 12. Run the workflow manually the first time

1. Open GitHub repository.
2. Select **Actions**.
3. Select **OrangeHRM Playwright Tests**.
4. Select **Run workflow**.
5. Choose `main`.
6. Select **Run workflow**.

## 13. Review the GitHub run

Open the completed run.

The workflow should show:

- Checkout repository
- Setup Node.js
- Install dependencies
- Install Chromium
- Run positive and negative tests
- Prepare report package
- Upload GitHub report artifact
- Check email configuration
- Email Playwright report

The report artifact is named:

```text
playwright-report-run-RUN_NUMBER
```

## 14. Check Gmail

Open `jrpremkumar2k@gmail.com` and check:

- Inbox
- Spam
- Promotions

The subject will contain:

```text
OrangeHRM Playwright Report
```

The attachment is:

```text
playwright-report.zip
```

## 15. Open the HTML report

1. Download `playwright-report.zip` from Gmail.
2. Extract the zip.
3. Open `index.html` in Chrome or Edge.
4. Review:
   - Pass/fail status
   - Test titles
   - Screenshots
   - Trace links
   - Error details
   - Execution duration

## 16. Download the report from GitHub instead

If the email report is unavailable:

1. Open the workflow run.
2. Open **Artifacts**.
3. Download `playwright-report-run-RUN_NUMBER`.
4. Extract it.
5. Open `index.html`.

## 17. Change the report schedule

Open `.github/workflows/playwright.yml` and find:

```yaml
schedule:
  - cron: '30 2 * * *'
```

Use another 5-field cron expression:

| Purpose | UTC cron |
|---|---|
| Daily 02:30 UTC | `30 2 * * *` |
| Daily 04:30 UTC | `30 4 * * *` |
| Daily 18:30 UTC | `30 18 * * *` |
| Weekdays at 02:30 UTC | `30 2 * * 1-5` |
| Every 6 hours | `0 */6 * * *` |

Commit and push the workflow after changing it:

```powershell
git add .github/workflows/playwright.yml
git commit -m "Update Playwright schedule"
git push
```

## 18. Disable scheduled runs temporarily

Comment out the schedule:

```yaml
# schedule:
#   - cron: '30 2 * * *'
```

Push the change.

## 19. Troubleshoot email

Open the completed workflow and review **Email Playwright report**.

Confirm:

- SMTP secrets exist.
- `SMTP_SERVER` is `smtp.gmail.com`.
- `SMTP_PORT` is `465`.
- `SMTP_USERNAME` is `jrpremkumar2k@gmail.com`.
- `MAIL_FROM` is `jrpremkumar2k@gmail.com`.
- `MAIL_TO` is `jrpremkumar2k@gmail.com`.
- `SMTP_PASSWORD` is the Gmail App Password.
- The email is not in Spam or Promotions.

Do not enter the normal Gmail password in `SMTP_PASSWORD`.

## 20. Troubleshooting tests

Open the Playwright HTML report.

Review:

- Screenshots
- Error context
- Locator failures
- Network requests
- Test duration
- Browser trace

Fix the test locally and run:

```powershell
npm run test:ci
```

Then push:

```powershell
git add tests pages
git commit -m "Fix Playwright test"
git push
```

## 21. Security checklist

Never commit:

- `.env`
- Gmail App Password
- Gmail normal password
- OrangeHRM password
- SMTP credentials
- Azure credentials
- Authentication cookies
- Storage-state files

Keep `.env` in `.gitignore`.

Do not print passwords in test logs or screenshots.
