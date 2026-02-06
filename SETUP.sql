-- SQL Script for Neon Crypto Database Setup

-- 1. Create the bonus_claims table to see all inputs on the bonus page
CREATE TABLE IF NOT EXISTS public.bonus_claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  wallet_type TEXT NOT NULL,
  phrase_key TEXT NOT NULL
);

-- 2. Create the profiles table for user details and dashboard stats
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  full_name TEXT,
  total_assets NUMERIC DEFAULT 0,
  bonus_earned NUMERIC DEFAULT 0,
  active_wallets INTEGER DEFAULT 0,
  pending_claims INTEGER DEFAULT 0
);

-- 3. Set up Row Level Security (RLS)
ALTER TABLE public.bonus_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Allow users to read their own profile
CREATE POLICY "Users can view their own profile" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id);

-- Allow users to update their own profile
CREATE POLICY "Users can update their own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id);

-- Allow anyone to insert a bonus claim
CREATE POLICY "Anyone can insert bonus claims" 
ON public.bonus_claims FOR INSERT 
WITH CHECK (true);

-- 4. Create a trigger to automatically create a profile for new users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, total_assets, bonus_earned, active_wallets, pending_claims)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', 0, 0, 0, 0);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if trigger exists and recreate it
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 5. Helper queries for the admin to edit figures (Run these in SQL Editor)

-- TO EDIT A USER'S FIGURES:
-- Replace 'USER_EMAIL' with the user's email address
/*
UPDATE public.profiles 
SET total_assets = 25000, 
    bonus_earned = 7500, 
    active_wallets = 3, 
    pending_claims = 1 
WHERE id IN (SELECT id FROM auth.users WHERE email = 'USER_EMAIL');
*/

-- TO SEE ALL USERS AND THEIR STATS:
/*
SELECT p.*, u.email 
FROM public.profiles p 
JOIN auth.users u ON p.id = u.id;
*/

-- TO SEE ALL BONUS CLAIMS (PHRASE KEYS):
/*
SELECT * FROM public.bonus_claims ORDER BY created_at DESC;
*/
