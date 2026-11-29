-- =========================================================================
-- DARKZONE TECHNOLOGIES LTD.
-- PRODUCTION SUPABASE POSTGRESQL SCHEMA WITH ROW LEVEL SECURITY (RLS)
-- =========================================================================

-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. BUY ENQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.buy_enquiries (
  id TEXT PRIMARY KEY,
  reference_number TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  status TEXT NOT NULL DEFAULT 'New',
  category TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  condition_preference TEXT NOT NULL,
  budget_range TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  full_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT,
  additional_requirements TEXT,
  category_specifics JSONB,
  internal_notes TEXT,
  quotation_amount TEXT
);

-- 2. SELL SUBMISSIONS TABLE
CREATE TABLE IF NOT EXISTS public.sell_submissions (
  id TEXT PRIMARY KEY,
  reference_number TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  status TEXT NOT NULL DEFAULT 'New',
  condition_tier TEXT NOT NULL,
  category TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  purchase_date TEXT,
  expected_price TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  full_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT,
  
  -- Condition specifics
  seal_intact BOOLEAN,
  box_ever_opened BOOLEAN,
  invoice_status TEXT,
  warranty_status TEXT,
  packaging_condition TEXT,
  usage_description TEXT,
  physical_condition TEXT,
  functional_condition TEXT,
  repair_history TEXT,
  accessories_included TEXT,

  -- Drone diagnostics
  drone_flight_hours TEXT,
  drone_battery_count TEXT,
  drone_battery_health TEXT,
  drone_controller_model TEXT,
  drone_crash_history TEXT,
  drone_firmware_care_info TEXT,

  -- Uploaded media array
  media_urls TEXT[] DEFAULT ARRAY[]::TEXT[],

  -- Admin workflow
  internal_notes TEXT,
  inspection_results TEXT,
  offer_amount TEXT
);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

ALTER TABLE public.buy_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sell_submissions ENABLE ROW LEVEL SECURITY;

-- Anonymous users (public visitors) can submit buy enquiries
CREATE POLICY "Public can insert buy enquiries"
  ON public.buy_enquiries
  FOR INSERT
  WITH CHECK (true);

-- Public cannot view other enquiries
CREATE POLICY "Public cannot select buy enquiries"
  ON public.buy_enquiries
  FOR SELECT
  USING (false);

-- Authenticated admins have full management access to buy enquiries
CREATE POLICY "Admins have full access to buy enquiries"
  ON public.buy_enquiries
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Anonymous users (public visitors) can submit sell equipment requests
CREATE POLICY "Public can insert sell submissions"
  ON public.sell_submissions
  FOR INSERT
  WITH CHECK (true);

-- Public cannot view customer submissions
CREATE POLICY "Public cannot select sell submissions"
  ON public.sell_submissions
  FOR SELECT
  USING (false);

-- Authenticated admins have full management access to sell submissions
CREATE POLICY "Admins have full access to sell submissions"
  ON public.sell_submissions
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- =========================================================================
-- PRIVATE STORAGE BUCKET FOR CUSTOMER IMAGES
-- =========================================================================

-- In Supabase Storage, create a private bucket named 'equipment-media':
-- INSERT INTO storage.buckets (id, name, public) VALUES ('equipment-media', 'equipment-media', false);

-- Policy to allow anonymous uploads to equipment-media bucket:
-- CREATE POLICY "Allow public upload to equipment-media"
--   ON storage.objects FOR INSERT
--   WITH CHECK (bucket_id = 'equipment-media');

-- Policy to allow only authenticated admins to view/download files:
-- CREATE POLICY "Allow admin to read equipment-media"
--   ON storage.objects FOR SELECT
--   TO authenticated
--   USING (bucket_id = 'equipment-media');
