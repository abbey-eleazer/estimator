# User Flow Walkthrough

Imagine you are Kofi, a painter using the web app for the first time. Go through each step and note anything that feels slow, confusing or missing.

## Overview

```mermaid
flowchart TD
    A[Open website] --> B{Have an account?}
    B -- No --> C[Sign up] --> D[Company details and logo]
    B -- Yes --> E[Unlock or sign in]
    D --> F[Home]
    E --> F
    F --> G[New estimate]
    G --> H[Share on WhatsApp]
    H --> I{Client accepts?}
    I -- No --> J[Mark Rejected or revise]
    I -- Yes --> K[Turn into site and record deposit]
    K --> L[Mark attendance]
    L --> M[Pay wages]
    M --> N[Mark site Completed]
```

## 1. Sign up (internet needed)

1. Open the website in your browser.
2. Enter your phone number, then the one-time code.
3. Create a password and a 6-digit PIN.

_If the code does not arrive:_ resend after 60 seconds.

## 2. Set up your company

1. Enter your name or company name and phone number (required).
2. Add WhatsApp number, location, MoMo details and terms if you wish.
3. Upload a logo, crop it and save. You can skip this.
4. You arrive at Home: **New Estimate, Mark Attendance, Pay Wages, Sites, Team**.

## 3. Make an estimate (works offline)

1. Tap **New Estimate**.
2. Enter client name, client phone, job location and job description. Check the date and valid-until date.
3. Add materials inside the estimate: pick a saved one or type a new one with its unit and price, then enter the quantity. New materials are saved for next time.
4. Enter workmanship and transportation.
5. Optionally add other charges, markup or a discount.
6. Check the total and preview the PDF.
7. Save. It appears under **Not sent**.

## 4. Send it to the client

1. Open the estimate and tap **Share**.
2. Choose WhatsApp and the client's chat.
3. Return to the app and confirm that you sent it.

_On a computer that cannot share files:_ download the PDF, open the WhatsApp chat and attach it.

## 5. Client replies

- **Wants changes:** edit the estimate. A new version is saved and the old one is kept.
- **Says no:** mark it **Rejected**.
- **Says yes:** mark it **Accepted**, then create a site from it. If the client pays a deposit, open the site, tap **Record client payment**, and enter the amount, date and method. The site shows what has been paid and the balance. Record later payments the same way.

## 6. Add workers and mark attendance

1. Open **Team** and add each worker with a name and daily rate. Skip this if you work alone.
2. Tap **Mark Attendance**, then choose the site and date.
3. Mark each worker **Full day**, **Half day** or **Absent**. It saves immediately.
4. Next day, use **Copy from last recorded day** and change what differs.

## 7. Pay wages

1. Tap **Pay Wages** and choose a worker.
2. Choose the date to pay up to and check the days and amount.
3. Pay the worker, then record the date and method (cash, MoMo or other).
4. Share the payment summary if needed.
5. Open **Team** to see who is **Not paid**, how much is owed, and what each worker has been paid before.

_Made a mistake?_ Cancel the payment with a reason, correct the attendance and record it again.

## 8. Finish the job

Open the site, check days worked and total wages, and mark it **Completed**.

## 9. Coming back later

- Unlock with your PIN or password.
- On a new device, sign in with phone number and password.
- Connect to the internet often and check that everything shows **Synced**.

## Questions to answer as you go

1. Do you ever pay a worker only part of what is owed?
2. Should a painter working alone see the attendance and wages buttons at all?
