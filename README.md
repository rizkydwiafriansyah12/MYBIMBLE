# Website Bimbingan Belajar (SOT-Driven)

## Overview

Dokumentasi Source of Truth (SOT) untuk pengembangan frontend website
bimbingan belajar persiapan PTN favorit dan kuliah luar negeri.

## Dokumen

- `PRD.md` - Product Requirement Document
- `UI-GUIDELINE.md` - Panduan desain dan branding
- `IMPLEMENTATION-PLAN.md` - Rencana implementasi bertahap
- `QA-REPORT.md` - Laporan QA frontend
- `AGENTS.md` - Aturan kerja AI Agent/Codex
- `README.md` - Panduan penggunaan

## Tech Stack (Target)

- HTML5
- Tailwind CSS Play CDN
- Native JavaScript (ES6)

## Workflow

1. Review PRD
2. Review UI Guideline
3. Review Implementation Plan
4. Approval setiap fase
5. Implementasi frontend
6. QA & Review

## Status

- Dokumentasi: reviewed
- Phase 1 Setup Project: approved and completed
- Phase 2 Landing Page: approved and completed
- Phase 3 CMS Dashboard: approved and completed
- Phase 4 Responsive: approved and completed
- Phase 5 Interaction: approved and completed
- Phase 6 Optimization: approved and completed
- Phase 7 Testing: approved and completed

## Catatan

Jangan menghasilkan kode sebelum dokumen disetujui. Seluruh implementasi
harus mengikuti Source of Truth.

## Admin Access (Demo)

Untuk kebutuhan demo dan verifikasi, terdapat portal admin frontend statis:

- Halaman login: `pages/dashboard/login.html`
- Halaman dashboard: `pages/dashboard/index.html`
- Halaman profil admin (placeholder): `pages/dashboard/profile.html`

Kredensial demo (frontend-only):

- Username: `admin`
- Password: `Admin2026`

Catatan keamanan: Ini hanya proteksi berbasis `localStorage` untuk demo. Untuk
produksi, integrasikan backend authentication dan HTTPS.
