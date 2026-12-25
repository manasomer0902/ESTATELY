# ESTATELY — Premium Luxury Real Estate

A premium real estate website built to showcase luxury residential properties across Delhi NCR. ESTATELY combines an elegant browsing experience with property management, enquiry handling, and a secure admin dashboard.

**Live Website:** https://estately-drab.vercel.app

## Overview

ESTATELY is a full-stack real estate web application designed around a refined dark visual identity, responsive layouts, and a database-driven property inventory.

Visitors can explore property listings, search and filter properties, view detailed property information, and submit enquiries. Administrators can manage listings and moderate customer feedback through a protected dashboard.

## Features

### Public Website

- Premium luxury-inspired interface.
- Responsive desktop, tablet and mobile layouts.
- Homepage with featured property collection.
- Dynamic property listing and detail pages.
- Property search by location and keywords.
- Filters for region, property type and budget.
- Sorting by newest and price.
- Property image galleries.
- Amenities and neighbourhood information.
- Enquiry forms and WhatsApp integration.
- Customer feedback and testimonials.

### Admin Dashboard

- Secure admin authentication.
- Protected admin routes.
- Property creation, editing and deletion.
- Property publishing and unpublishing.
- Property image uploads and gallery management.
- Enquiry management.
- Feedback moderation.
- Dashboard statistics and recent activity.
- Realtime updates for property, enquiry and feedback data.

### Backend and Notifications

- Supabase database integration.
- Supabase authentication.
- Row Level Security (RLS).
- Supabase Storage for property images.
- Supabase Realtime subscriptions.
- Supabase Edge Function for email notifications.
- Resend email integration.

## Technology Stack

| Technology    | Purpose                                        |
| ------------- | ---------------------------------------------- |
| React         | Frontend                                       |
| Vite          | Development and build tooling                  |
| React Router  | Client-side routing                            |
| Framer Motion | Animations and transitions                     |
| Lucide React  | Icons                                          |
| Supabase      | Database, authentication, storage and realtime |
| Resend        | Email notifications                            |
| Vercel        | Deployment                                     |

## Project Structure

```text
ESTATELY/
├── public/
├── src/
│   ├── admin/
│   ├── components/
│   │   ├── home/
│   │   └── property/
│   ├── context/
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

## Getting Started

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

Use your own Supabase project credentials. Never commit private API keys or service-role keys.

### 4. Start the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

### 6. Run lint checks

```bash
npm run lint
```

## Backend Configuration

ESTATELY uses Supabase for its backend infrastructure.

The project requires the appropriate database tables, authentication configuration, Row Level Security policies, and the `property-images` storage bucket.

Email notifications are handled by a Supabase Edge Function integrated with Resend. The Resend API key must remain in Supabase Edge Function secrets, never in frontend environment variables.

## Deployment

The production website is deployed on Vercel:

https://estately-drab.vercel.app

## Security

- Admin pages are protected by authentication.
- Database access is controlled through Row Level Security.
- Public property access is restricted to published listings.
- Private API keys are kept outside the frontend.
- Email notifications are processed server-side.

## Project Status

ESTATELY has completed its core website development, property management, backend integration, responsive optimization, SEO and deployment phases.

The project includes a live property inventory, enquiry handling, feedback moderation, email notifications and realtime data synchronization.

## Author

**Manas Omer**

GitHub: https://github.com/manasomer0902

LinkedIn: https://www.linkedin.com/in/manas-omer-6066b5287/
