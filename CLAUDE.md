# SI-LATAR Nuxt Conversion

Konversi SI-LATAR dari Laravel ke Nuxt 3.

## Tech Stack
- **Framework**: Nuxt 3
- **Styling**: Tailwind CSS
- **State Management**: Pinia
- **PWA**: vite-pwa/nuxt
- **Mobile**: Capacitor
- **Icons**: @iconify/vue (heroicons, ph)
- **Forms**: @headlessui/vue, zod
- **Charts**: chart.js, vue-chartjs

## API Backend
- Base URL: `https://ptsp.kemenagtanahdatar.cloud/api/v1`
- Auth endpoint: `/login`, `/cekAuth`
- Prefix deployment: `/v2`

## Roadmap Konversi

### ✅ Fase 1: Setup & Core (SELESAI)
- [x] Inisialisasi project Nuxt 3
- [x] Setup Tailwind CSS
- [x] Setup Pinia stores
- [x] Setup composables (useApi, useAuth, useToast)
- [x] Setup middleware (auth, admin, guest)
- [x] Setup layouts (default, auth, user, admin)
- [x] Setup UI components (Button, Input, Select, Modal, Card)
- [x] Setup layout components (SiteHeader, SiteFooter, MobileNav, AdminSidebar)
- [x] Setup error page
- [x] Setup PWA configuration

### ✅ Fase 2: Public Pages (SELESAI)
- [x] `/` - Landing page (index.vue)
- [x] `/login` - Login page
- [x] `/register` - Registration page
- [x] `/forgot-password` - Password reset request
- [x] `/about` - About page
- [x] `/layanan` - Services page
- [x] `/gallery` - Gallery page
- [x] `/contact` - Contact page

### ✅ Fase 3: User Pages (SELESAI)
- [x] `/dashboard` - User dashboard
- [x] `/profile` - User profile (tabs: profil, password, notifikasi)
- [x] `/kinerja-harian` - Daily performance form
- [x] `/cuti` - Leave request
- [x] `/slip-gaji` - Payslip
- [x] `/konsultasi` - Consultation
- [x] `/unit-kerja` - Work unit info
- [x] `/persuratan` - Correspondence
- [x] `/keuangan` - Finance (reimbursemen, slip gaji, pencairan)
- [x] `/pengaduan` - Complaint (public form + FAQ)

### ✅ Fase 4: Admin Pages (SELESAI)
- [x] `/admin` - Admin dashboard (stats, charts, quick actions)
- [x] `/admin/users` - User management (CRUD, filter, pagination)
- [x] `/admin/presensi` - Attendance report
- [x] `/admin/madrasah` - Madrasah management

### 🔄 Fase 5: Assets & Deployment (DALAM PROGRESS)
- [ ] PWA icons (72, 96, 128, 144, 152, 192, 384, 512)
- [ ] Favicon
- [ ] Test build production
- [ ] Deploy configuration

## Progress: ~90%

## Project Structure
```
src/
├── app.vue              # Root app
├── error.vue           # Error page
├── assets/css/         # Styles
├── components/
│   ├── layout/         # Header, Footer, Sidebar, MobileNav
│   ├── ui/             # Button, Input, Select, Modal, Card
│   └── ToastContainer.vue, PwaInstallPrompt.vue
├── composables/        # useApi, useAuth, useToast
├── layouts/            # default, auth, user, admin
├── middleware/         # auth, admin, guest
├── pages/              # All routes
│   ├── index.vue       # Landing page
│   ├── login.vue       # Login
│   ├── register.vue    # Registration
│   ├── forgot-password.vue
│   ├── about.vue       # About page
│   ├── layanan.vue     # Services
│   ├── gallery.vue     # Gallery
│   ├── contact.vue     # Contact
│   ├── profile.vue     # User profile
│   ├── kinerja-harian.vue
│   ├── cuti.vue
│   ├── slip-gaji.vue
│   ├── konsultasi.vue
│   ├── unit-kerja.vue
│   ├── persuratan.vue
│   ├── keuangan.vue
│   ├── pengaduan.vue
│   └── admin/
│       ├── index.vue   # Admin dashboard
│       ├── users.vue   # User management
│       ├── presensi.vue
│       └── madrasah.vue
├── stores/             # auth, app (Pinia)
├── types/              # TypeScript interfaces
└── utils/              # Utilities
```

## Pages & Routes
| Route | Layout | Middleware | Status |
|-------|--------|------------|--------|
| `/` | default | - | ✅ |
| `/login` | auth | guest | ✅ |
| `/register` | auth | guest | ✅ |
| `/forgot-password` | auth | guest | ✅ |
| `/about` | default | - | ✅ |
| `/layanan` | default | - | ✅ |
| `/gallery` | default | - | ✅ |
| `/contact` | default | - | ✅ |
| `/dashboard` | admin | auth | ✅ |
| `/profile` | admin | auth | ✅ |
| `/kinerja-harian` | admin | auth | ✅ |
| `/cuti` | admin | auth | ✅ |
| `/slip-gaji` | admin | auth | ✅ |
| `/konsultasi` | admin | auth | ✅ |
| `/unit-kerja` | default | - | ✅ |
| `/persuratan` | default | - | ✅ |
| `/keuangan` | default | - | ✅ |
| `/pengaduan` | default | - | ✅ |
| `/admin` | admin | admin | ✅ |
| `/admin/users` | admin | admin | ✅ |
| `/admin/presensi` | admin | admin | ✅ |
| `/admin/madrasah` | admin | admin | ✅ |

## API Endpoints (from Laravel)
```
POST   /api/v1/login          - Login
POST   /api/v1/cekAuth        - Verify token
POST   /api/v1/logout         - Logout
GET    /api/v1/user           - Get user profile
PUT    /api/v1/user           - Update profile
GET    /api/v1/dashboard      - Dashboard data
GET    /api/v1/kinerja        - Performance records
POST   /api/v1/kinerja        - Submit performance
GET    /api/v1/cuti           - Leave requests
POST   /api/v1/cuti           - Submit leave request
GET    /api/v1/madrasah       - Madrasah list
GET    /api/v1/users           - Admin: user list
POST   /api/v1/users           - Admin: create user
PUT    /api/v1/users/:id      - Admin: update user
DELETE /api/v1/users/:id      - Admin: delete user
GET    /api/v1/presensi       - Admin: attendance data
```

## Auth Flow
1. User login via `/login` with email/password
2. Backend returns user data + token
3. Token stored in localStorage
4. Middleware checks token on protected routes
5. `useAuth()` composable provides auth state globally

## Remaining Tasks
- Buat PWA icons (SVG → PNG berbagai ukuran)
- Buat favicon
- Test build production
- Setup deploy configuration

## Catatan
- Image assets menggunakan URL eksternal: `https://kemenagtanahdatar.cloud/v2/assets/img/`
- Deploy base URL: `/v2`
- SSR enabled untuk public pages, disabled untuk admin pages
