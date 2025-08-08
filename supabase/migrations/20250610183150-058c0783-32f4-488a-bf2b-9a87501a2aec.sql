
-- Add missing columns to the dresses table
ALTER TABLE public.dresses 
ADD COLUMN name TEXT NOT NULL DEFAULT '',
ADD COLUMN description TEXT,
ADD COLUMN owner_name TEXT NOT NULL DEFAULT '',
ADD COLUMN price NUMERIC NOT NULL DEFAULT 0,
ADD COLUMN size TEXT,
ADD COLUMN availability_status BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN available_for_rent BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN available_for_sale BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN available_for_try_on BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN is_sold BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN sold_date DATE,
ADD COLUMN created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now();

-- Add trigger for updated_at timestamp
CREATE TRIGGER update_dresses_updated_at
  BEFORE UPDATE ON public.dresses
  FOR EACH ROW
  EXECUTE FUNCTION trigger_set_timestamp();
