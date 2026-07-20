# 🎬 BookMyTicket - Premium Movie Ticket Booking Platform

A full-featured, dark-luxury themed movie ticket booking web application built with React, featuring a complete booking flow from movie selection to ticket confirmation.

## ✨ Features

### 🎨 Design & UI
- **Dark Luxury Cinema Theme** - IMAX-inspired aesthetic with glassmorphism effects
- **Responsive Design** - Mobile-first approach, works perfectly on all devices
- **Smooth Animations** - Page transitions, hover effects, and loading states
- **Custom Design System** - CSS variables for consistent theming

### 🎥 Movie Browsing
- **Hero Section** - Featured movie with full-bleed backdrop and trailer modal
- **Now Showing** - Grid of currently playing movies
- **Coming Soon** - Upcoming releases with countdown timers
- **Genre Filtering** - Filter movies by Action, Drama, Comedy, Horror, Sci-Fi, Animation
- **Search Functionality** - Live search for movies, actors, and directors
- **Movie Details** - Comprehensive information including cast, crew, synopsis, ratings

### 🎟️ Booking Flow
1. **Movie Selection** - Browse and select from available movies
2. **Showtime Selection** - Choose date, theater, screen type (IMAX/4DX/Dolby/Standard), and showtime
3. **Seat Selection** - Interactive seat map with categories (Recliner/Premium/Standard)
4. **Checkout** - Add food & beverages, enter contact info, apply promo codes, select payment method
5. **Confirmation** - E-ticket with QR code, downloadable as image

### 💺 Seat Selection
- **Interactive Seat Map** - 14 rows × 16 seats with real-time selection
- **Seat Categories** - Recliner, Premium, Standard with different pricing
- **Visual Indicators** - Available, selected, booked states with color coding
- **Max 10 Seats** - Limit per booking
- **Live Price Calculation** - Real-time total updates

### 💳 Payment & Checkout
- **Multiple Payment Methods** - Card, UPI, Net Banking, Wallets
- **Food & Beverages** - Add popcorn, drinks, snacks to your order
- **Promo Codes** - Apply discount codes (FIRST50, SAVE25, FLAT10)
- **Session Timer** - 10-minute countdown for checkout
- **Form Validation** - Email, phone, card number validation

### 🎫 Booking Confirmation
- **E-Ticket** - Cinema-style ticket with all booking details
- **QR Code** - Scannable code for theater entry
- **Download Ticket** - Save as image using html2canvas
- **Share Booking** - Share via native share or clipboard
- **Booking ID** - Unique identifier for each booking

## 🛠️ Tech Stack

- **React** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **React Hot Toast** - Toast notifications
- **React Icons** - Icon library (Feather Icons)
- **QRCode.react** - QR code generation
- **html2canvas** - Ticket download functionality
- **Framer Motion** - Animation library (ready to use)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Navigate to project directory:
```bash
cd bookmyticket
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 🎨 Design System

### Color Palette
```css
--bg-primary: #0a0a0f      /* Main background */
--bg-card: #12121a         /* Card background */
--bg-elevated: #1c1c28     /* Elevated elements */
--accent-gold: #f5c518     /* Primary accent (gold) */
--accent-red: #e63946      /* Error/warning */
--text-primary: #f0f0f0    /* Primary text */
--text-muted: #888899      /* Muted text */
```

### Typography
- **Headings**: Playfair Display (Google Fonts)
- **Body/UI**: DM Sans (Google Fonts)

## 🎯 Promo Codes
- `FIRST50` - 50% discount
- `SAVE25` - 25% discount
- `FLAT10` - 10% discount

## 📱 Available Cities
Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad

## 🎬 Enjoy Your Movie! 🍿

Built with ❤️ using React + Vite
