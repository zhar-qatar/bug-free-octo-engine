# Cloud Source Butchery — Web App

A full-featured butchery e-commerce web application built with React + Vite.

## 🥩 Features

### Customer Side
- Product browsing with category filters and search
- Shopping cart with coupon codes
- 3-step checkout (delivery details → date/payment → confirm)
- Order tracking dashboard
- Premium membership with exclusive discounts
- Contact page with Google Maps link

### Admin Panel (`/admin`)
- Dashboard with revenue, orders, and low-stock alerts
- Full product management (add / edit / delete / publish)
- Order management with status updates
- Customer management
- Inventory management with stock levels
- Content management (banners, FAQs)
- **Contact info editor** — changes reflect live on the Contact page
- Analytics with visual breakdowns

### Staff Panel
- Delivery and order status management

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder — deploy to GitHub Pages, Netlify, Vercel, or any static host.

---

## 🔐 Demo Login Credentials

| Role    | Email                     | Password   |
|---------|---------------------------|------------|
| Admin   | admin@csb.co.zw           | password   |
| Staff   | staff@csb.co.zw           | password   |
| Premium | premium@csb.co.zw         | password   |

---

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── Toast.jsx
├── pages/            # One file per page/section
│   ├── HomePage.jsx
│   ├── ShopPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── OrderSuccessPage.jsx
│   ├── AboutPage.jsx
│   ├── ContactPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── DashboardPage.jsx
│   ├── PremiumPage.jsx
│   └── admin/
│       ├── AdminLayout.jsx
│       ├── AdminDashboard.jsx
│       ├── AdminProducts.jsx
│       ├── AdminOrders.jsx
│       ├── AdminCustomers.jsx
│       ├── AdminInventory.jsx
│       ├── AdminContent.jsx
│       ├── AdminContactEdit.jsx
│       └── AdminAnalytics.jsx
├── context/
│   └── AppContext.jsx  # Global state (cart, user, products, orders)
├── data/
│   └── initialData.js  # Seed data for products, orders, contact info
├── styles/
│   └── global.css      # Global styles, CSS variables, design tokens
├── App.jsx             # Root with routing
└── main.jsx            # Entry point
```

---

## 📍 Business Info

**Cloud Source Butchery**  
Unit H, Chitungwiza, Zimbabwe  
Fresh Quality Meat | Premium Service | Trusted by Families

---

## 🛠 Tech Stack

- **React 18** — UI framework
- **React Router v6** — client-side routing
- **Vite** — build tool
- **CSS variables** — theming and dark mode
- **Google Fonts** — Playfair Display + Nunito

---

## 📦 Deploying to GitHub Pages

1. Add `homepage` to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/cloud-source-butchery"
   ```
2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add deploy scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```
