
-- Add index on dress_number for faster sorting and queries
CREATE INDEX IF NOT EXISTS idx_dresses_dress_number ON dresses(dress_number);

-- Add index on created_at for better time-based queries
CREATE INDEX IF NOT EXISTS idx_dresses_created_at ON dresses(created_at);

-- Add index on dress_owner for filtering
CREATE INDEX IF NOT EXISTS idx_dresses_owner ON dresses(dress_owner);

-- Add index on rental_availability for status filtering
CREATE INDEX IF NOT EXISTS idx_dresses_rental_availability ON dresses(rental_availability);

-- Add computed column for numeric sorting of dress numbers
ALTER TABLE dresses ADD COLUMN IF NOT EXISTS dress_number_numeric INTEGER GENERATED ALWAYS AS (
  CASE 
    WHEN dress_number ~ '^[0-9]+$' THEN dress_number::INTEGER
    ELSE COALESCE(NULLIF(regexp_replace(dress_number, '[^0-9]', '', 'g'), '')::INTEGER, 0)
  END
) STORED;

-- Add index on the computed numeric column for fast sorting
CREATE INDEX IF NOT EXISTS idx_dresses_number_numeric ON dresses(dress_number_numeric DESC);
