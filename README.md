# ESTATELY — Premium Luxury Real Estate

A premium full-stack real estate platform designed to showcase residential properties across Delhi NCR. Built with React and Supabase, ESTATELY combines an elegant property discovery experience with a database-driven property inventory and a protected administrator workspace.

**Live Website:** https://estately-drab.vercel.app  
**GitHub Repository:** https://github.com/manasomer0902/ESTATELY

---

## 📸 Screenshots

### Public Website

<table>
  <tr>
    <td width="50%">
      <img src="screenshots/01-homepage.png" alt="ESTATELY homepage" width="100%">
      <p align="center"><b>Homepage</b></p>
    </td>
    <td width="50%">
      <img src="screenshots/02-properties.png" alt="Property listings" width="100%">
      <p align="center"><b>Property Listings</b></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="screenshots/03-property-details.png" alt="Property details and gallery" width="100%">
      <p align="center"><b>Property Details</b></p>
    </td>
    <td width="50%">
      <img src="screenshots/04-about.png" alt="About ESTATELY" width="100%">
      <p align="center"><b>About Us</b></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="screenshots/05-services.png" alt="ESTATELY services" width="100%">
      <p align="center"><b>Our Services</b></p>
    </td>
    <td width="50%">
      <img src="screenshots/06-contact.png" alt="Contact ESTATELY" width="100%">
      <p align="center"><b>Contact</b></p>
    </td>
  </tr>
</table>

### Admin Workspace

<table>
  <tr>
    <td width="50%">
      <img src="screenshots/07-admin-dashboard.png" alt="Admin dashboard overview" width="100%">
      <p align="center"><b>Dashboard Overview</b></p>
    </td>
    <td width="50%">
      <img src="screenshots/08-admin-properties.png" alt="Admin property management" width="100%">
      <p align="center"><b>Property Management</b></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="screenshots/09-admin-enquiries.png" alt="Admin enquiry management" width="100%">
      <p align="center"><b>Enquiry Management</b></p>
    </td>
    <td width="50%">
      <img src="screenshots/10-admin-feedback.png" alt="Admin customer feedback moderation" width="100%">
      <p align="center"><b>Customer Feedback</b></p>
    </td>
  </tr>
  <tr>
    <td colspan="2">
      <img src="screenshots/11-admin-settings.png" alt="Admin settings and website control centre" width="100%">
      <p align="center"><b>Website Settings &amp; Control Centre</b></p>
    </td>
  </tr>
</table>

---

## ✨ Features

### Public Website
- Premium, dark luxury-inspired visual identity.
- Responsive desktop, tablet and mobile layouts.
- Homepage with featured properties.
- Dynamic property listing and detail pages.
- Property search by location and keywords.
- Filters for region, property type and budget.
- Sorting by newest and price.
- Property image galleries, amenities and neighbourhood information.
- Customer enquiry forms and WhatsApp integration.
- Customer feedback and testimonials.

### Admin Workspace
- Secure administrator authentication and protected routes.
- Property creation, editing, deletion and publishing controls.
- Property image uploads and gallery management.
- Customer enquiry management.
- Customer feedback moderation.
- Dashboard statistics and recent activity.
- Realtime updates for property, enquiry and feedback data.
- Website settings for general information, contact details, social links and SEO defaults.
- Administrator password management through Supabase Auth.

### Backend & Notifications
- Supabase database and PostgreSQL.
- Supabase Authentication.
- Row Level Security (RLS).
- Supabase Storage for property images.
- Supabase Realtime subscriptions.
- Supabase Edge Function for email notifications.
- Resend email integration.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend application |
| Vite | Development server and production build |
| JavaScript | Application logic |
| React Router | Client-side routing |
| Framer Motion | Animations and transitions |
| Lucide React | Interface icons |
| Supabase | Database, authentication, storage and realtime |
| PostgreSQL | Relational database |
| Resend | Email notifications |
| Vercel | Deployment and hosting |

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/manasomer0902/ESTATELY.git
cd ESTATELY
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Use your own Supabase project credentials. Never commit private API keys, service-role keys or Resend secrets.

### 4. Start the development server

```bash
npm run dev
```

### 5. Run lint checks and production build

```bash
npm run lint
npm run build
```

---

## 📁 Project Structure

```text
ESTATELY/
├── public/
├── screenshots/
│   ├── 01-homepage.png
│   ├── 02-properties.png
│   ├── 03-property-details.png
│   ├── 04-about.png
│   ├── 05-services.png
│   ├── 06-contact.png
│   ├── 07-admin-dashboard.png
│   ├── 08-admin-properties.png
│   ├── 09-admin-enquiries.png
│   ├── 10-admin-feedback.png
│   └── 11-admin-settings.png
├── src/
│   ├── admin/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

---

## 🔐 Security

- Administrator routes are protected through authentication.
- Database access is controlled through Row Level Security policies.
- Public property access is restricted to published listings.
- Frontend environment variables contain only the required Supabase URL and publishable key.
- Private service-role and email-provider secrets remain server-side.

---

## 🌐 Deployment

The production application is deployed on Vercel.

**Live Demo:** https://estately-drab.vercel.app

---

## 👨‍💻 Author

**Manas Omer**

- GitHub: https://github.com/manasomer0902
- LinkedIn: https://www.linkedin.com/in/manas-omer-6066b5287/

---

*Designed and developed with attention to detail.*
