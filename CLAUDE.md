# SI-LATAR Nuxt Conversion

Konversi SI-LATAR dari Laravel ke Nuxt 3.

> **Last Updated**: 2024-06-02
> **Status**: ~75% Complete

## Tech Stack
- **Framework**: Nuxt 3.21
- **Styling**: Tailwind CSS + Custom Theme CSS
- **State Management**: Pinia
- **Icons**: @iconify/vue (heroicons)
- **Forms**: Custom components with validation
- **Fonts**: Manrope, Space Grotesk (Google Fonts)

## API Backend
- Base URL: `https://ptsp.kemenagtanahdatar.cloud/api/v1`
- Auth endpoint: `/login`, `/cekAuth`
- Prefix deployment: `/v2`

## Quick Start

```bash
# Clone repository
git clone https://github.com/inggit2186/nuxtSILATAR.git
cd nuxtSILATAR

# Install dependencies
npm install

# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure
```
src/
├── app.vue              # Root app
├── error.vue           # Error page
├── assets/css/main.css  # Theme styling
├── components/
│   ├── SiteHeader.vue     # Public header
│   ├── SiteFooter.vue     # Footer
│   ├── MobileNav.vue      # Mobile bottom nav
│   ├── ToastContainer.vue  # Toast notifications
│   ├── AdminSidebar.vue   # Admin sidebar
│   ├── Button.vue
│   ├── Input.vue
│   ├── Select.vue
│   ├── Modal.vue
│   ├── Card.vue
│   └── PwaInstallPrompt.vue
├── composables/
│   ├── useApi.ts       # API client
│   ├── useAuth.ts      # Auth helpers
│   └── useToast.ts     # Toast helpers
├── layouts/
│   ├── default.vue     # Public pages
│   ├── auth.vue        # Login/Register
│   ├── user.vue        # User dashboard
│   └── admin.vue       # Admin panel
├── middleware/
│   ├── auth.ts         # Auth guard
│   ├── admin.ts        # Admin guard
│   └── guest.ts        # Guest guard
├── pages/
│   ├── index.vue           # Landing page
│   ├── login.vue           # Login
│   ├── register.vue        # Registration
│   ├── forgot-password.vue # Password reset
│   ├── about.vue           # About page
│   ├── layanan.vue         # Services
│   ├── gallery.vue         # Gallery
│   ├── contact.vue         # Contact
│   ├── profile.vue         # User profile
│   ├── kinerja-harian.vue  # Daily performance
│   ├── cuti.vue            # Leave request
│   ├── slip-gaji.vue       # Payslip
│   ├── konsultasi.vue       # Consultation
│   ├── unit-kerja.vue      # Work units
│   ├── persuratan.vue      # Correspondence
│   ├── keuangan.vue        # Finance
│   ├── pengaduan.vue       # Complaint
│   └── admin/
│       ├── index.vue       # Admin dashboard
│       ├── users.vue       # User management
│       ├── presensi.vue    # Attendance
│       └── madrasah.vue    # Madrasah management
├── stores/
│   ├── auth.ts          # Auth store
│   └── app.ts           # App store
└── types/index.ts       # TypeScript types
```

## Roadmap Konversi

### ✅ Fase 1: Setup & Core (COMPLETE)
- [x] Inisialisasi project Nuxt 3
- [x] Setup Tailwind CSS + custom theme
- [x] Setup Pinia stores
- [x] Setup composables (useApi, useAuth, useToast)
- [x] Setup middleware (auth, admin, guest)
- [x] Setup layouts (default, auth, user, admin)
- [x] Setup UI components (Button, Input, Select, Modal, Card)
- [x] Setup layout components (Header, Footer, MobileNav, AdminSidebar)
- [x] Setup error page

### ✅ Fase 2: Public Pages (COMPLETE)
- [x] `/` - Landing page (index.vue)
- [x] `/login` - Login page
- [x] `/register` - Registration page
- [x] `/forgot-password` - Password reset request
- [x] `/about` - About page
- [x] `/layanan` - Services page
- [x] `/gallery` - Gallery page
- [x] `/contact` - Contact page

### ✅ Fase 3: User Pages (COMPLETE)
- [x] `/profile` - User profile (tabs: profil, password, notifikasi)
- [x] `/kinerja-harian` - Daily performance form
- [x] `/cuti` - Leave request
- [x] `/slip-gaji` - Payslip
- [x] `/konsultasi` - Consultation
- [x] `/unit-kerja` - Work unit info
- [x] `/persuratan` - Correspondence
- [x] `/keuangan` - Finance (reimbursemen, slip gaji, pencairan)
- [x] `/pengaduan` - Complaint (public form + FAQ)

### ✅ Fase 4: Admin Pages (COMPLETE)
- [x] `/admin` - Admin dashboard (stats, charts, quick actions)
- [x] `/admin/users` - User management (CRUD, filter, pagination)
- [x] `/admin/presensi` - Attendance report
- [x] `/admin/madrasah` - Madrasah management

### 🔄 Fase 5: Integration & Testing (IN PROGRESS)
- [ ] Connect all pages to real API endpoints
- [ ] Test authentication flow (login, logout, token refresh)
- [ ] Test all CRUD operations
- [ ] Fix any integration issues

### ⏳ Fase 6: Deployment (PENDING)
- [ ] Add PWA icons (generate from SVG)
- [ ] Add favicon
- [ ] Test production build
- [ ] Setup deploy configuration
- [ ] Deploy to server

## Progress: ~75%

## Remaining Tasks

### High Priority
1. **API Integration** - Connect pages to real backend
   - Login/Register flow
   - User profile updates
   - Kinerja submission
   - Cuti submission
   - All admin CRUD operations

2. **Dashboard** - Complete user dashboard
   - Show user stats
   - Recent activities
   - Quick actions

### Medium Priority
3. **PWA Setup**
   - Generate app icons (sizes: 72, 96, 128, 144, 152, 192, 384, 512)
   - Add favicon
   - Test offline functionality

4. **Admin Features**
   - Presensi approval workflow
   - User role management
   - Madrasah detail pages

### Low Priority
5. **UI/UX Polish**
   - Loading states
   - Error handling pages
   - Empty states
   - Animations

## API Endpoints (from Laravel)
```
POST   /api/v1/login              - Login
POST   /api/v1/cekAuth            - Verify token
POST   /api/v1/logout             - Logout
GET    /api/v1/user               - Get user profile
PUT    /api/v1/user               - Update profile
GET    /api/v1/dashboard          - Dashboard data
GET    /api/v1/kinerja            - Performance records
POST   /api/v1/kinerja            - Submit performance
GET    /api/v1/cuti               - Leave requests
POST   /api/v1/cuti               - Submit leave request
GET    /api/v1/madrasah           - Madrasah list
GET    /api/v1/users               - Admin: user list
POST   /api/v1/users               - Admin: create user
PUT    /api/v1/users/:id          - Admin: update user
DELETE /api/v1/users/:id          - Admin: delete user
GET    /api/v1/presensi           - Admin: attendance data
```

## Auth Flow
1. User login via `/login` with email/password
2. Backend returns user data + token
3. Token stored in Pinia store + localStorage
4. Middleware checks token on protected routes
5. `useAuth()` composable provides auth state globally

## Design System

### Colors
| Name | Hex | Usage |
|------|-----|-------|
| Primary | `#2563eb` | Buttons, links |
| Primary Dark | `#1d4ed8` | Hover states |
| Accent Gold | `#c89b3c` | Gradients, accents |
| Accent Cyan | `#06b6d4` | Gradients |
| Success | `#16a34a` | Success states |
| Warning | `#f59e0b` | Warning states |
| Danger | `#ef4444` | Error states |
| Text | `#0f172a` | Headings |
| Text Soft | `#475569` | Body text |

### Typography
- **Body**: Manrope (Google Fonts)
- **Headings**: Space Grotesk (Google Fonts)

### Components
- `.btn` - Button base
- `.btn-primary` - Primary button (gradient)
- `.btn-outline` - Outline button
- `.btn-ghost` - Ghost button
- `.form-control` - Input field
- `.theme-surface` - Card with shadow
- `.theme-card` - Gradient card
- `.theme-table` - Styled table
- `.status-badge` - Status pill

## Notes
- Image assets: `https://kemenagtanahdatar.cloud/v2/assets/img/`
- Deploy base URL: `/v2`
- SSR enabled for public pages, disabled for admin pages
- Components auto-imported from `src/components/`
- Composables auto-imported from `src/composables/`
- Stores auto-imported from `src/stores/`

## Troubleshooting

### Dev server won't start
```bash
# Clear .nuxt cache
rm -rf .nuxt
npm run dev
```

### Port already in use
```bash
# Kill node processes
taskkill /f /im node.exe

# Or use different port
npm run dev -- --port 3001
```

### Icons not showing
Make sure @iconify/vue is installed:
```bash
npm install @iconify/vue
```
