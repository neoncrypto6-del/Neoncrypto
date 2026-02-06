# Neon Crypto

Neon Crypto is a high-tech cryptocurrency platform that offers a 30% bonus on assets in supported wallets. Built with Next.js 15, Tailwind CSS, and Framer Motion for a stunning neon/glassmorphism aesthetic.

## Features

- **Landing Page**: Real-time crypto market data and interactive wallet grid.
- **Bonus Claim**: Secure form to claim bonuses with wallet integration.
- **Dashboard**: User-specific assets, bonus tracking, and active wallet management.
- **Withdrawal**: Built-in withdrawal flow with network gas fee verification.
- **Real-time Notifications**: Simulated social proof of successful claims.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion
- **Database/Auth**: Supabase
- **Icons**: Lucide React

## Getting Started

### 1. Prerequisites

- Node.js 18+
- Supabase account

### 2. Environment Setup

Create a `.env.local` file in the root directory and add your Supabase credentials. Use `.env.example` as a template:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
DATABASE_URL=your_database_url
```

### 3. Database Setup

Run the SQL script provided in `SETUP.sql` in your Supabase SQL Editor to set up the necessary tables and triggers.

### 4. Installation

```bash
npm install
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

- `src/app`: Application routes and pages.
- `src/components`: Reusable UI components.
- `src/lib`: Utility functions and Supabase client.
- `public`: Static assets (logos, images).

## Educational Purpose

This project is created for educational purposes to demonstrate modern web design and integration with decentralized identity concepts.
# Neoncrypto
