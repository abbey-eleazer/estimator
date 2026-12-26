# Painter Estimates & Daily Wages App: Build Specification

**Version:** 2.0 (MVP), replaces v1.0
**Market:** Painters in Ghana
**Platform:** Web app used in the browser only (no home-screen install), on phones and computers. Android Chrome is the main target; recent iPhone Safari is also supported.
**Currency:** GH₵, with pesewas

## 1. Purpose

A simple app that any sole painter or small painting business can sign up to and use to:

1. Set up company details and a logo.
2. Track work sites.
3. Mark attendance and tally daily wages.
4. Build material-based estimates.
5. Send estimates to clients as PDFs through WhatsApp.

## 2. Users and Accounts

- Many independent painters and businesses use the same app.
- Each account has one company profile and one user (the owner) in MVP.
- Each account sees only its own data. This must be enforced on the server, not only in the browser.
- A sole painter must be able to use estimates and sites without adding any workers.
- Workers (helpers or hired painters) are records only. They do not log in.

## 3. Scope

**In:** sign-up, company profile and logo, workers, sites, attendance, daily wages and payments, client deposits and payments, material price list, estimates, PDF sharing, offline use with sync.

**Out:** taxes of any kind (no VAT or levy fields), advances, room or area calculators, hourly, piece-rate or overtime pay, expense tracking, profit reports, site photos, templates, staff logins, mobile money payments, WhatsApp Business API, GPS tracking.

## 4. Functional Requirements

### 4.1 Sign-up and Company Profile

- FR-1.1 Sign up with a phone number verified by one-time code, then set both a password (at least 8 characters) and a PIN (6 digits).
- FR-1.1a Signing in on a new browser or device uses phone number and password, and needs internet.
- FR-1.1b On a browser already signed in, either the PIN or the password unlocks the app, including offline. After 5 wrong PIN attempts, require the password.
- FR-1.2 Company details: company or painter name (required), phone (required), WhatsApp number, email, location or address, short tagline, and payment details such as a MoMo number (all optional).
- FR-1.3 Upload a logo image file (on phones, the browser's file picker may also offer the camera), crop it, preview it, replace it, or remove it. Store it compressed (max 512 px).
- FR-1.4 Without a logo, the PDF shows the company name as its header.
- FR-1.5 Default terms text and estimate validity (default 14 days).
- FR-1.6 Changes to the profile apply to new estimates. Saved estimate versions keep the details they were created with.

### 4.2 Team (Workers)

- FR-2.1 Add or edit a worker: name, phone (optional), daily rate.
- FR-2.2 Deactivate instead of delete.
- FR-2.3 A new daily rate applies only to attendance first recorded from then on, including back-dated entries. Editing an existing mark keeps its original rate.
- FR-2.4 Deactivated workers with unpaid days can still be paid.

### 4.3 Sites

- FR-3.1 Site: name, client name, client phone, address, start date, agreed price (optional), status (Quoted, Active, Completed, Cancelled), notes.
- FR-3.2 Site screen shows days worked and total wages for that site.
- FR-3.3 A site with attendance cannot be deleted, only marked Cancelled or Completed.
- FR-3.4 **Client payments:** record a deposit or later payment from the client on a site: amount, date, method (cash, MoMo, other) and optional note. Show the agreed price, total received and balance. With no agreed price, show only the total received. A wrong entry can be cancelled with a reason and stays visible. Works offline.

### 4.4 Attendance

- FR-4.1 Choose a site and date, then mark each worker Full day, Half day, or Absent.
- FR-4.2 Attendance saves immediately. No draft or finalise step.
- FR-4.3 Across all sites, one worker's total for a date cannot exceed 1.0 day. Two half days at two sites are allowed. There is one entry per worker, site and date.
- FR-4.4 "Copy from last recorded day" fills in the previous marks for that site.
- FR-4.5 Unpaid entries can be edited. Paid entries are locked.

### 4.5 Daily Wages and Payments

- FR-5.1 Team shows each worker as **Not paid** (with unpaid days and amount owed), **Paid up**, or no attendance yet, with a filter for Not paid and the total owed across the team.
- FR-5.1a Each worker's record shows total paid, amount still owed, payment history (date, amount, method, days covered) and unpaid days. Cancelled payments stay visible, marked as cancelled.
- FR-5.2 To pay, choose a worker and an end date. The app includes all unpaid attendance up to that date.
- FR-5.3 Record payment date and method (cash, MoMo, other). The amount equals the total of the included entries. Partial payments are not supported in MVP.
- FR-5.4 Each attendance entry links to at most one payment, so no day can be paid twice.
- FR-5.5 A payment can be cancelled with a reason, which unlocks its entries. The cancelled payment keeps a record of the days and amounts it covered.
- FR-5.6 Share a payment summary as a PDF.

### 4.6 Materials (inside the Estimate)

- FR-6.1 There is no separate price list screen. While adding material lines, the user picks a saved material or types a new one: name, unit (bucket, gallon, litre, bag, piece, roll) and unit price. Saved materials can be edited or removed there.
- FR-6.2 The list starts empty or with item names only. Do not preload prices.
- FR-6.3 New materials are saved for reuse. Changing a saved price does not change existing estimates.

### 4.7 Estimates

- FR-7.1 Details: client name, client phone, job location, date, valid-until date, job description.
- FR-7.2 **Material lines:** pick from the price list or type a new item; enter quantity; edit unit price for this estimate if needed.
- FR-7.3 **Workmanship:** the painter's charge for the work, entered as one amount for the whole job. Shown as its own line.
- FR-7.4 **Transportation:** one amount for moving the painter, workers and materials, shown as its own line. **Other charges:** optional lines with description and amount.
- FR-7.5 **Markup:** optional percentage on materials, always included in the total. It is never shown separately to the client; material unit prices on the PDF include it.
- FR-7.6 **Discount:** optional fixed amount, no greater than the subtotal.
- FR-7.7 Statuses: Draft, Sent, Accepted, Rejected. Show "Expired" when the valid-until date has passed for a Draft or Sent estimate.
- FR-7.8 Editing a shared estimate creates a new version and keeps the old one.
- FR-7.9 An accepted estimate can be turned into a site, with the total as the agreed price.
- FR-7.10 An estimate cannot be shared without a client name and a total above zero. Quantities must be above zero; prices, charges, markup and discount cannot be negative.

- FR-7.11 **Offline estimates:** with no internet, the user can create, edit and save estimates, add materials, and preview the PDF. Saved estimates stay in the browser's storage after the page, browser or device is closed and reopened.
- FR-7.12 **Send later:** saved estimates appear in the Estimates list as Draft, with a "Not sent" filter. The user can open one at any later time and share it without re-entering anything. The app never sends automatically. Before sharing, warn if the valid-until date has passed and let the user update it.

### 4.8 PDF and WhatsApp

- FR-8.1 The PDF, generated in the browser, contains: logo, company details, estimate number and version, date, client details, material lines, materials subtotal, workmanship, transportation, other charges, discount, total, validity, terms, and payment details.
- FR-8.2 Share the PDF file with the Web Share API; on a phone the user picks WhatsApp and the chat. Where file sharing is unsupported (many desktop browsers), offer "Download PDF" and "Open WhatsApp chat" (a wa.me link with the message), and tell the user to attach the downloaded file. The link cannot attach the PDF itself.
- FR-8.3 Provide an editable message: "Hello [Client], here is your painting estimate. Total: GH₵ [amount]. Valid until [date]." Offer a copy button in case WhatsApp drops the text when a file is attached.
- FR-8.4 File size under 500 KB.
- FR-8.5 After sharing, ask the user to confirm it was sent before setting status to Sent.

## 5. Calculation Rules

Client balance = agreed_price − sum(recorded client payments). Payment amounts must be above zero; warn if a payment exceeds the balance.

Store money as integer pesewas. Round half up.

```
material_unit_price_shown = round(unit_price × (1 + markup_percent / 100))
material_line = round(quantity × material_unit_price_shown)
materials_subtotal = sum(material_lines)
subtotal = materials_subtotal + workmanship + transportation + sum(other_charges)
total = subtotal − discount

attendance_amount = round(day_value × daily_rate_snapshot)
    day_value: full = 1, half = 0.5, absent = 0
amount_owed = sum(attendance_amount for unpaid entries)
```

## 6. Data Model

Every record has a UUID, `account_id`, `created_at`, `updated_at`, and `deleted_at`.

- **Account:** phone
- **CompanyProfile:** name, phone, whatsapp, email, address, tagline, payment_details, logo, default_terms, validity_days
- **Worker:** name, phone, daily_rate, active
- **Site:** name, client_name, client_phone, address, start_date, agreed_price, status, notes, estimate_id
- **Attendance:** worker_id, site_id, work_date, mark, daily_rate_snapshot, payment_id (nullable)
- **ClientPayment:** site_id, amount, paid_on, method, note, status (recorded or cancelled), cancel_reason
- **WagePayment:** worker_id, up_to_date, amount, covered_days_snapshot, paid_on, method, status (recorded or cancelled), cancel_reason
- **Material:** name, unit, unit_price
- **Estimate:** number, client_name, client_phone, location, status, current_version
- **EstimateVersion:** estimate_id, version, date, valid_until, description, workmanship, transportation, markup_percent, discount, total, company_snapshot (including logo, terms and payment details), client_snapshot
- **EstimateLine:** version_id, type (material or other), description, unit, quantity, unit_price

## 7. Screens

1. Sign-up, sign-in and unlock (PIN or password)
2. Company setup (first launch, editable in Settings)
3. Home: New Estimate, Mark Attendance, Pay Wages, Sites, Team
4. Estimates list, estimate builder, PDF preview and share
5. Material picker (within the estimate builder)
6. Sites list and site detail
7. Attendance
8. Team: worker list with paid status, and worker detail
9. Wages owed, payment confirmation, payment history
10. Settings

Use large buttons (at least 48 × 48 CSS px), layouts that adapt from phone to desktop width, icons with text labels, and plain English.

## 8. Offline, Security and Performance

- After the first online visit and sign-in, all features except sync work offline. A service worker caches the app (including PDF fonts and code), and data is stored in IndexedDB.
- Do not offer or prompt installation. Request persistent storage. Browsers can clear local data (Safari may do so after about seven days of browser use without visiting the site), so show unsynced items clearly, warn the user to reconnect soon, and sync whenever the site is open and online.
- Sync queues changes and retries automatically. Show Synced, Pending, or Error.
- One account can be used on a phone and a computer at the same time. Changes sync between them.
- Multi-device rules:
  - Each browser gets its own estimate number prefix (e.g. A-0001, B-0001) so offline numbers never clash.
  - If two devices edit the same estimate, keep both as separate versions and ask the user which is current.
  - If synced attendance would exceed 1.0 day for a worker, or edits a paid day, keep the server record and ask the user to resolve it.
  - If two devices record payment for the same day, keep both records, flag a possible double payment, and let the user cancel one.
  - For other edits to the same field, the latest change wins.
- Enforce account isolation with server-side access rules.
- HTTPS only. Store the PIN and password only as salted hashes (Argon2 or bcrypt), and limit failed attempts. The lock screen does not by itself encrypt data stored in the browser.
- First load under 1 MB compressed where practical; usable on a 2 GB RAM phone over slow mobile data.
- Allow data export and account deletion.
- Confirm obligations under Ghana's Data Protection Act, 2012 (Act 843) before release.

## 9. Failure Handling and Fallbacks

| Situation                                                   | Required behaviour                                                                                                              |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| One-time code does not arrive                               | Allow resend after 60 seconds, with a daily limit. Offer a voice call if the provider supports it.                              |
| Phone number lost or changed                                | Allow an optional recovery email, verified in advance.                                                                          |
| PIN or password forgotten                                   | Unlock with the other one and reset it. If both are forgotten, re-verify by one-time code (needs internet). Keep unsynced data. |
| Sync fails                                                  | Keep data in the browser, retry with increasing delays, and offer "Retry now". Never silently discard a rejected change.        |
| Sync conflict between devices                               | Apply the multi-device rules in Section 8 and show what needs attention.                                                        |
| New app version released                                    | Update without losing local data, and never reload during entry.                                                                |
| Signing out with unsynced changes                           | Warn and require confirmation.                                                                                                  |
| Tab or browser closes, or page reloads, during entry        | Autosave the estimate draft and restore it.                                                                                     |
| Browser storage full or unavailable (e.g. private browsing) | Show a clear message and do not report the save as successful.                                                                  |
| Logo missing, invalid or too large                          | Compress or reject with a message. PDFs fall back to the company name.                                                          |
| PDF generation fails                                        | Keep the estimate and offer retry.                                                                                              |
| WhatsApp not available or sharing fails                     | Offer "Download PDF" and other apps. Status stays unchanged.                                                                    |
| Browser data cleared                                        | After sign-in, restore synced data first, then continue estimate numbering from the highest number.                             |

## 10. Suggested Stack

React with TypeScript and Vite, a service worker for offline loading (no install prompt or app manifest), IndexedDB through Dexie, Supabase (phone verification and password sign-in, Postgres with row-level security, logo storage), and PDF generation in the browser (pdf-lib or jsPDF). Phone one-time codes need an SMS provider that delivers reliably in Ghana, at a per-message cost.

## 11. Acceptance Criteria

1. Two accounts can each set up a company and logo, and neither can access the other's data.
2. A sole painter with no workers can create and share an estimate.
3. An estimate PDF shows the correct logo, company details, material lines, workmanship, transportation, and total, with no tax lines.
4. Attendance and estimates can be created in airplane mode and sync later.
5. A worker cannot be recorded for more than one day on the same date.
6. Paid days cannot be paid again.
7. Editing a shared estimate leaves the earlier version unchanged.
8. Calculation rules have unit tests, including half days, rounding, markup, discount, workmanship, and transportation.
9. Each fallback in Section 9 is tested, including failed sync and tab closure during an estimate.
10. In airplane mode, a user opens the web app (already loaded once), creates and saves an estimate, closes the browser, restarts the device, then opens it, previews the PDF, and shares it later once online.
11. The app works in the browser on Android Chrome and iPhone Safari without installation, and the download fallback works on a desktop browser.
12. Changes made offline on a phone and a computer sync without losing data, and conflicts are shown to the user.
