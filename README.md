# Eazyy Customer Website

A modern, responsive customer website built with React, TypeScript, and TailwindCSS. This repository contains the complete customer-facing web application for Eazyy's laundry and dry cleaning services.

## 🚀 Features

- **Modern React 18** with TypeScript
- **Responsive Design** - Mobile-first approach
- **TailwindCSS 3** for styling
- **React Router 6** for SPA navigation
- **Radix UI** components for accessibility
- **Express Server** integration
- **Supabase** backend integration
- **Service Worker** for offline support

## 📱 Pages & Routes

### Main Pages
- **Home** (`/`) - Landing page with services overview
- **Services** (`/services`) - Available service offerings
- **About** (`/about`) - Company information
- **Contact** (`/contact`) - Contact form and information
- **Help** (`/help`) - FAQ and support
- **Privacy** (`/privacy`) - Privacy policy

### Order Flow
- **Order Start** (`/order/start`) - Begin new order
- **Service Selection** (`/order/services`) - Choose services
- **Item Selection** (`/order/items/:category`) - Select specific items
- **Scheduling** (`/order/scheduling`) - Pickup/delivery times
- **Address** (`/order/address`) - Location details
- **Payment** (`/order/payment`) - Payment processing
- **Confirmation** (`/order/confirmation`) - Order confirmation

### User Account
- **Login** (`/login`) - User authentication
- **Cart** (`/cart`) - Shopping cart
- **Order History** (`/orders`) - Past orders
- **Notifications** (`/notifications`) - User notifications
- **Messages** (`/messages`) - Communication center

### Quotes & Management
- **Custom Quote** (`/order/custom-quote`) - Request custom pricing
- **Quote Confirmation** (`/quote/confirmation`) - Quote details
- **Quote Approval** (`/quote-approval/:id`) - Approve quotes
- **Discrepancy Management** (`/discrepancy/:id`) - Handle issues

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS 3 + Radix UI
- **Routing**: React Router 6
- **Backend**: Express.js + Supabase
- **Build Tool**: Vite
- **Testing**: Vitest
- **Linting**: ESLint + Prettier

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd desgin_customer_website_copy

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development server
npm run dev
```

### Environment Variables
Create a `.env.local` file with:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_DB_URL=your_supabase_db_url
```

## 📁 Project Structure

```
├── client/                 # React frontend
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # Radix UI components
│   │   ├── SiteHeader.tsx
│   │   ├── SiteFooter.tsx
│   │   └── MobileTabBar.tsx
│   ├── pages/            # Route components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   └── global.css        # Global styles
├── server/                # Express backend
├── shared/                # Shared types
├── public/                # Static assets
├── screenshots_customer_website/          # Mobile screenshots
├── screenshots_customer_website_desktop/  # Desktop screenshots
└── package.json
```

## 🧪 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run test         # Run tests
npm run typecheck    # TypeScript validation
npm run format.fix   # Format code with Prettier
```

## 📸 Screenshots

The repository includes full-page screenshots of all routes:
- **Mobile**: `screenshots_customer_website/` (iPhone 14 Pro viewport)
- **Desktop**: `screenshots_customer_website_desktop/` (1920x1080 viewport)

## 🌐 Deployment

### Netlify
The project includes `netlify.toml` for easy deployment on Netlify.

### Vercel
Can be deployed on Vercel with minimal configuration.

### Manual Deployment
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary software owned by Eazyy.

## 🆘 Support

For support, please contact the development team or create an issue in the repository.

---

Built with ❤️ by the Eazyy development team
