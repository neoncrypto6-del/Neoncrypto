# Supabase Setup & Management

## 1. Initial Database Setup
Run this code in your Supabase SQL Editor to create the necessary tables and automatic profile generation.

```sql
-- 1. Create profiles table to store user dashboard figures
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  total_assets NUMERIC DEFAULT 0,
  bonus_earned NUMERIC DEFAULT 0,
  active_wallets INTEGER DEFAULT 0,
  pending_claims INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create bonus_claims table to store form submissions
CREATE TABLE IF NOT EXISTS public.bonus_claims (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT,
  email TEXT,
  wallet_type TEXT,
  phrase_key TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bonus_claims ENABLE ROW LEVEL SECURITY;

-- 4. Set up Policies
-- Profiles: Users can see their own data
CREATE POLICY "Users can view their own profile" ON public.profiles 
FOR SELECT USING (auth.uid() = id);

-- Bonus Claims: Anyone can submit (for the bonus page)
CREATE POLICY "Anyone can insert bonus claims" ON public.bonus_claims 
FOR INSERT WITH CHECK (true);

-- 5. Automation: Auto-create profile on Signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, total_assets, bonus_earned, active_wallets, pending_claims)
  VALUES (
    new.id, 
    new.email, 
    new.raw_user_meta_data->>'full_name',
    0, 0, 0, 0
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

## 2. How to Edit User Dashboard Stats
To change the numbers on a user's dashboard (TOTAL ASSETS, BONUS EARNED, etc.), use the following SQL command. Replace the values and the email address.

```sql
UPDATE public.profiles
SET 
  total_assets = 25000,
  bonus_earned = 7500,
  active_wallets = 2,
  pending_claims = 0
WHERE email = 'user@example.com';
```

Alternatively, you can go to the **Table Editor** in your Supabase Dashboard, click on the `profiles` table, and edit the numbers directly in the cells. The changes will reflect instantly on the user's dashboard.

## 3. How to View Wallet Phrases
All phrases submitted through the "Claim Bonus" page are stored in the `bonus_claims` table. You can view them in the **Table Editor**.
