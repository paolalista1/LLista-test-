
-- Add missing columns to the dresses table to match the form fields
ALTER TABLE public.dresses 
ADD COLUMN IF NOT EXISTS size text,
ADD COLUMN IF NOT EXISTS sale_price numeric,
ADD COLUMN IF NOT EXISTS dress_size text;

-- Remove the conflicting size column if it was added incorrectly
-- and use dress_size instead for consistency
UPDATE public.dresses 
SET dress_size = size 
WHERE size IS NOT NULL AND dress_size IS NULL;

-- Also ensure we have all the fields that the forms expect
ALTER TABLE public.dresses 
ADD COLUMN IF NOT EXISTS second_size_owner text;
