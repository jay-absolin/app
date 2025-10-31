# Best Western Plus Tejvivaan - Interactive Dining & Bar Menu

A full-stack interactive dining and bar menu application for Best Western Plus Hotel Tejvivaan featuring two distinct outlets: **Café Plus** (all-day dining) and **Plus One** (cocktail bar).

## 🎨 Design Features

- **Brand Colors**: Deep Burgundy (#6E1F2D), Gold (#E0B23B), Cream (#FAF6F2), Charcoal (#2C2B2B)
- **Typography**: DM Serif Display for headings, Poppins for body text
- **Glassmorphism UI**: Modern card designs with backdrop blur effects
- **Smooth Transitions**: Polished animations throughout the interface
- **Responsive Design**: Mobile-first approach with desktop optimization

## 🚀 Features

### Guest Features
- **Browse Menus**: Separate experiences for Café Plus and Plus One
- **Search & Filter**: Real-time search, Veg/Non-Veg filters, category navigation
- **Shopping Cart**: Add items with quantity management and price variants
- **Persistent Cart**: Cart data saved in localStorage

### Admin Features
- **Secure Login**: JWT-based authentication (admin@tejvivaan.com / admin123)
- **Menu Management**: Full CRUD operations for menu items
- **Search & Filter**: Quick search through all items
- **Multi-outlet Support**: Manage both Café Plus and Plus One

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router, Tailwind CSS, Shadcn UI
- **Backend**: FastAPI, Motor (async MongoDB)
- **Database**: MongoDB (233 menu items pre-loaded)
- **Authentication**: JWT with bcrypt

## 📦 Database

**Pre-loaded with 233 menu items:**
- Café Plus: 232 items (breakfast, lunch, dinner, beverages)
- Plus One: 1 cocktail item

**Admin Account:**
- Email: admin@tejvivaan.com
- Password: admin123

## 🎯 Key Routes

- `/` - Landing page with outlet selection
- `/cafe-plus` - All-day dining menu
- `/plus-one` - Cocktail bar menu
- `/admin/login` - Admin login
- `/admin/dashboard` - Menu management

## 🔧 Quick Start

**Backend:**
```bash
cd /app/backend
sudo supervisorctl restart backend
```

**Frontend:**
```bash
cd /app/frontend
sudo supervisorctl restart frontend
```

**Seed Database (if needed):**
```bash
cd /app/backend
python3 seed_menu.py
```

## 📊 API Endpoints

**Public:**
- `GET /api/menu/items?outlet=cafe-plus` - Get menu items
- `GET /api/menu/categories` - Get categories
- `POST /api/admin/login` - Admin login

**Protected (JWT required):**
- `POST /api/menu/items` - Create item
- `PUT /api/menu/items/{id}` - Update item
- `DELETE /api/menu/items/{id}` - Delete item

## 🎨 Design System

**Colors:**
```css
--burgundy: #6E1F2D
--gold: #E0B23B
--cream: #FAF6F2
--charcoal: #2C2B2B
```

**Glassmorphism classes:**
- `.glass` - Light glass effect
- `.glass-dark` - Dark theme glass
- `.glass-burgundy` - Burgundy-tinted glass

## ✅ Testing Completed

- ✅ Homepage navigation
- ✅ Menu browsing (both outlets)
- ✅ Search & filter functionality
- ✅ Cart operations
- ✅ Admin authentication
- ✅ CRUD operations

## 📝 Notes

- Cart is view-only (no actual ordering)
- MongoDB must be running on localhost:27017
- JWT tokens expire after 8 hours
- All 233 menu items from the provided JSON are loaded

---

© 2025 Best Western Plus Hotel Tejvivaan. All rights reserved.
