
-- First, let's add all the new columns you need
ALTER TABLE public.dresses 
ADD COLUMN dress_number TEXT,
ADD COLUMN color TEXT,
ADD COLUMN color_2_optional TEXT,
ADD COLUMN length TEXT,
ADD COLUMN type TEXT,
ADD COLUMN dress_brand TEXT,
ADD COLUMN dress_notes TEXT,
ADD COLUMN second_size_optional TEXT,
ADD COLUMN dress_owner TEXT,
ADD COLUMN rent_price NUMERIC,
ADD COLUMN rent_or_sale TEXT,
ADD COLUMN try_on_availability BOOLEAN DEFAULT false,
ADD COLUMN rental_availability BOOLEAN DEFAULT true,
ADD COLUMN dress_image_url TEXT;

-- Copy data from existing columns to new ones
UPDATE public.dresses SET dress_owner = owner_name WHERE owner_name IS NOT NULL;
UPDATE public.dresses SET rent_price = price WHERE price IS NOT NULL;

-- Drop columns we no longer need based on your new schema
ALTER TABLE public.dresses 
DROP COLUMN IF EXISTS name,
DROP COLUMN IF EXISTS description,
DROP COLUMN IF EXISTS owner_name,
DROP COLUMN IF EXISTS price,
DROP COLUMN IF EXISTS size,
DROP COLUMN IF EXISTS availability_status,
DROP COLUMN IF EXISTS available_for_rent,
DROP COLUMN IF EXISTS available_for_sale,
DROP COLUMN IF EXISTS available_for_try_on,
DROP COLUMN IF EXISTS is_sold,
DROP COLUMN IF EXISTS sold_date;

-- Use a simpler approach to set dress_number for existing records
DO $$
DECLARE
    dress_record RECORD;
    counter INTEGER := 1;
BEGIN
    FOR dress_record IN 
        SELECT id FROM public.dresses ORDER BY created_at
    LOOP
        UPDATE public.dresses 
        SET dress_number = counter::text 
        WHERE id = dress_record.id;
        counter := counter + 1;
    END LOOP;
END $$;

-- Make dress_number NOT NULL after populating it
ALTER TABLE public.dresses 
ALTER COLUMN dress_number SET NOT NULL;

-- Set default values for rent_or_sale
UPDATE public.dresses 
SET rent_or_sale = 'rent' 
WHERE rent_or_sale IS NULL;

ALTER TABLE public.dresses 
ALTER COLUMN rent_or_sale SET DEFAULT 'rent';
