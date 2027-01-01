# INVITOR — Curated Live Experiences & Smart Gate Passes

INVITOR is a production-ready, full-stack event discovery, seat reservation, and digital gate-pass platform built with **React (Vite + Tailwind CSS)**, **Node.js + Express**, and **MongoDB**.

---

## Key Features

- **Brand Identity & 1-Click Demo Login**: Instant **Demo User** and **Demo Admin** login buttons on `/login` so reviewers can test both attendee and organizer flows without signing up.
- **Search, Category, City & Date Filters**: Filter live events by keyword, category, price range, city/location, and date range (`Today`, `This Week`, `This Month`, or exact calendar date).
- **Movie-Style Seat Selection**: Interactive seat map (`A1`–`D8`) on event detail pages—booked seats appear in **red** and lock automatically on the server to prevent double booking.
- **Dynamic Ticket Quantity & Price Calculation**: Real-time pricing engine supporting multi-ticket quantities, seat tiers, early-bird/group discounts, and multi-currency conversion.
- **Razorpay Test, Stripe Card & UPI QR Checkout**: Multi-channel checkout supporting Razorpay Test Mode, 3D Card validation, and dynamic Admin-configured UPI QR payments.
- **QR Code Gate Passes**: Confirmed bookings generate a scannable QR Code Digital Pass in **My Passes** (`/dashboard`) with print & `.ics` / Google / Outlook calendar sync.
- **Automated HTML Email Tickets**: Sends formatted HTML event tickets with QR pass, venue, date, seat numbers, and booking ID via Nodemailer.
- **My Bookings, Cancellations & Live Refund Status**: View active/past bookings, cancel reservations (auto-releasing seats), and track live refund status (`Pending`, `Approved`, `Rejected`).
- **Organizer / Admin Dashboard & Analytics**: Revenue metrics, paid attendee counts, ticket sales, refund ledger, waitlist promotion, and live **Gate Check-In Station** (`/admin/checkin`).
- **Role-Based Admin Protection**: Strict JWT + `admin` middleware guarding all event creation, deletion, refund approval, analytics, and QR check-in endpoints.
- **Mobile-First Responsive Design**: App-like responsive layout tested across mobile and desktop viewports, with live Background & Theme Customizer.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router, Axios, React Icons |
| **Backend** | Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs, Nodemailer |
| **Deployment** | Vercel (Frontend + SPA Rewrites), Render / Vercel Serverless (Backend) |

---

## Quick Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Attendee (User)** | `user@invitor.com` | `password123` |
| **Organizer (Admin)** | `admin@invitor.com` | `password123` |

*(Or click **Demo User** / **Demo Admin** directly on the `/login` page.)*

---

## Local Setup

```bash
# 1. Backend
cd backend
npm install
# Configure backend/.env (MONGODB_URI, JWT_SECRET, EMAIL_USER, EMAIL_PASS)
node seed.js   # Optional: seed demo users & sample events
npm run dev

# 2. Frontend
cd frontend
npm install
npm run dev
```

---

## Project Structure

```text
INVITOR/
├── frontend/
│   ├── src/
│   │   ├── components/       # Navbar, PaymentCheckoutModal, ThemeCustomizerModal, NotificationBell
│   │   ├── context/          # AuthContext, ThemeContext
│   │   └── pages/            # Home, InviteDetail, UserDashboard, AdminDashboard, CheckInStation, AnalyticsDashboard, EventHub
│   └── vercel.json
├── backend/
│   ├── controllers/          # authController, bookingController, inviteController
│   ├── middleware/           # protect & admin JWT guards
│   ├── models/               # User, Invite, Bookings, Refund, Waitlist, Engagement, Notification, PaymentSettings
│   ├── routes/               # auth, invites, bookings, admin, ticketing, waitlist, refunds, checkin, analytics, automation, events
│   └── utils/                # HTML QR email & SMS helpers
└── Invitor_Postman_collection.json
```
