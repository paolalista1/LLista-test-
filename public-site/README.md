
# Dress Collection - Public Site

A beautiful, responsive website for customers to browse your dress inventory.

## Features

- **Browse Dresses**: Clean grid layout with dress cards showing key information
- **Advanced Filtering**: Filter by availability type, status, owner, and price range
- **Search**: Search across dress names, descriptions, and owners
- **Real-time Data**: Connected to your existing Supabase database
- **Mobile Responsive**: Optimized for all device sizes
- **Customer-Focused**: Clean design without business management clutter

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Customization

- Update brand colors in `tailwind.config.js`
- Modify company information in `src/components/Header.tsx` and `src/components/Footer.tsx`
- Customize the contact/request flow in `src/components/DressCard.tsx`

## Deployment

This site can be deployed to any static hosting service like Vercel, Netlify, or GitHub Pages.

The site automatically syncs with your existing dress inventory through the shared Supabase database.
