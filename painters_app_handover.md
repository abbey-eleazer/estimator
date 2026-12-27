# Handover: Painter Estimates and Daily Wages Web App

## 1. Rules for the building agent

1. **Do not assume.** If something is missing, unclear or contradictory, ask the owner before building it.
2. **One phase at a time.** Do not start, scaffold or add features for a later phase.
3. **Stop after each phase.** Show what was built, how it was tested and what is not done. Wait for approval.
4. **Ask only the questions needed for the current phase**, a few at a time.
5. Say plainly when something was not tested. Do not report work as done without checking it.
6. Do not add features, fields or screens that are not listed here without approval.

## 2. Files to be given with this document

| File                                | Use                                                              |
| ----------------------------------- | ---------------------------------------------------------------- |
| `painters_app_spec_v2.md`           | Detailed requirements and calculation rules                      |
| `painters_app_user_flow.md`         | How a painter moves through the app                              |
| `painters-prototype.html`           | Approved direction for look and flow. It is not production code. |
| Preview screenshot (owner attached in chat, 27 Dec 2026) | Target layout for the estimate preview        |

**Order of authority:** the owner's latest answer, then this document, then the screenshot and prototype (look and layout), then the spec and user flow. Where they disagree, ask. The spec and flow are older than parts of the prototype.

## 3. Decisions confirmed by the owner

- Users are painters in Ghana. Several sole painters or businesses use the same app, each with their own company details and logo.
- Web app used in the browser, **no install**. Works on a phone and a computer **at the same time**.
- Unlock with **either** a PIN or a password.
- Estimates can be made and saved **offline** and sent later.
- Estimates are **material based**, plus **workmanship** and **transportation**. **No taxes.**
- The main estimate page has **no materials list** and **no saved-material selector**.
- Materials are **edited on the preview page**.
- The preview follows the screenshot: client name, contact and site location; Item, Qty, Price, Amount; Sub-Total, Transportation, Workmanship, Grand Total.
- There is a **Save** button and a sharing button on the preview.
- Logo size can be controlled.
- **Daily wages** tallied from attendance. **No advances.**
- Workers sit under **Team**. Record what each worker has been paid and what is unpaid.
- Record **client deposits** against a job.
- Vibrant colours. English only, **no Twi labels**.

Answers given by the owner on 27 Dec 2026 (these settle Q2, Q3 and Q4):

- Materials are **typed fresh on each estimate**. Nothing is saved for reuse and there is no material picker.
- **Discount is dropped.** **Markup and other charges are dropped.** The estimate totals block is exactly Sub-Total, Transportation, Workmanship, Grand Total, as in the screenshot.
- **Job description is kept on the site form only** (Phase 5), not on the estimate.
- **Company details fields:** name, phone, address, contact, logo, logo size, and MoMo payment details (MoMo number and account name).
- **Preview follows the screenshot:** table amounts as whole numbers with thousands separators, totals with two decimals and no GH₵ symbol, Grand Total value in orange.
- **Stack approved:** React + TypeScript + Vite (installed), Tailwind CSS, shadcn/ui, IndexedDB for on-device data, with Supabase and offline sync at Phases 3–4. Phase 1 stores data in the browser only, in IndexedDB.

## 4. Open questions (not decided)

| #   | Question                                                                                                | Needed before   |
| --- | ------------------------------------------------------------------------------------------------------- | --------------- |
| Q1  | Share the estimate as an image, a PDF, or both? (Spec says PDF. Screenshot and prototype use an image.) | Phase 2         |
| Q2  | **Answered:** no saved materials. Each estimate is typed fresh.                                         | —               |
| Q3  | **Answered:** discount dropped; job description on the site form only.                                  | —               |
| Q4  | **Answered:** markup and other charges dropped.                                                         | —               |
| Q5  | How does a new user verify their phone number? Who pays for SMS codes?                                  | Phase 3         |
| Q6  | Can a worker be paid part of what is owed?                                                              | Phase 7         |
| Q7  | Should a shareable receipt be given for client deposits or worker payments?                             | Phase 5         |
| Q8  | Who hosts the app, and what is the monthly budget?                                                      | Phase 3         |
| Q9  | What does the company **contact** field hold (contact person, WhatsApp, second number), and should address and MoMo details print in the estimate header? | Phase 1B / 1C   |

## 5. Proposals that need approval

These were suggested during planning and never explicitly approved. Present each one at the phase where it applies.

- ~~React, TypeScript, IndexedDB and Supabase as the stack.~~ **Approved 27 Dec 2026** as React + TypeScript + Vite + Tailwind CSS + shadcn/ui + IndexedDB, with Supabase and offline sync at Phases 3–4.
- One-time code at sign-up, 8-character password, 6-digit PIN, password required after 5 wrong PINs.
- Full day, half day and absent marking, with no overtime.
- Estimate versions, statuses, 14-day validity and turning an accepted estimate into a site.
- Cancelling wage or client payments with a reason.
- The rules for sync conflicts and failures in the spec.

## 6. Phases

### Phase 0: Confirm and plan (no code)

- Read all files. List any contradictions.
- Ask Q1 to Q4. Propose the stack and wait for approval.
- **Done when:** the owner has approved the stack and a short plan for Phase 1.

### Phase 1A: App shell, routing and Home

- Tailwind CSS and shadcn/ui set up; Manrope font and the prototype's colour tokens.
- Routing: Home, Estimate, Sites, Team, Company details.
- Bottom tab bar in the thumb zone: Home, Estimate, Sites, Team. Estimate, Sites and Team open a "coming soon" page until their phases.
- Home page in the prototype's layout, showing only the actions that exist so far.
- **Done when:** the app runs with no console errors, Home renders at phone and desktop widths, and routes work.

### Phase 1B: Company details

- Fields: name, phone, address, contact, MoMo number, MoMo account name.
- Logo upload, replace, remove; logo size control.
- Stored on the device.
- **Done when:** details survive a page reload, and the logo size change is visible.

### Phase 1C: Estimate form and preview

- Estimate form: client name, client contact, site location, add materials (name, unit price, quantity), workmanship, transportation.
- Preview matching the screenshot, with editing of materials and charges on the preview page.
- Data is stored on the device only.
- **Done when:** totals are correct in automated tests (money held as whole pesewas), and the screen works at phone and desktop widths.

### Phase 2: Save and share

- Save button, saved estimates list, reopen and edit.
- Sharing in the format chosen in Q1, with a fallback when the browser cannot share.
- **Done when:** a saved estimate survives closing the browser, and sharing is tried on a real Android phone, an iPhone and a computer.

### Phase 3: Accounts and lock

- Sign-up, sign-in, PIN or password unlock.
- Each account sees only its own data, enforced on the server.
- Decide with the owner what happens to data created in Phases 1 and 2.
- **Done when:** a test shows one account cannot read or change another's data.

### Phase 4: Offline and two devices

- The app opens and estimates work with no internet after first sign-in.
- Sync between phone and computer, with visible status and conflict handling.
- Warn that browsers, especially Safari, may clear unsynced data.
- **Done when:** offline changes on two devices sync without silently losing anything.

### Phase 5: Sites and client payments

- Create a site, record deposits and later payments, show the balance.
- **Done when:** balances are correct, including offline entries.

### Phase 6: Team and attendance

- Add workers with daily rates, mark attendance by site and date.
- **Done when:** a worker cannot be recorded for more than one day on one date, across devices.

### Phase 7: Wages

- Amount owed, record payment, payment history, unpaid filter.
- **Done when:** the same day cannot be paid twice without being flagged.

### Phase 8: Pilot and release checks

- Test with three to five painters and report what they struggle with.
- Data export, account deletion, backups and security review.
- Owner confirms obligations under Ghana's Data Protection Act, 2012 (Act 843).
- **Done when:** the owner approves release.

## 7. Phase report format

At the end of each phase, give: what was built, how to try it, what was tested and on which devices, known problems, and the questions for the next phase.

## 8. Known limits of the prototype

Sample data, any PIN unlocks it, no real accounts or sync, no true offline loading, and parts of the spec are missing. Do not reuse it as the foundation without agreement. The PaintUp app was used as a visual reference only; do not copy its code.
