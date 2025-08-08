
-- Update the dress_requests table to support 'purchase' as a request type
-- Add a check constraint to ensure only valid request types are allowed
ALTER TABLE dress_requests 
DROP CONSTRAINT IF EXISTS dress_requests_request_type_check;

ALTER TABLE dress_requests 
ADD CONSTRAINT dress_requests_request_type_check 
CHECK (request_type IN ('rental', 'try_on', 'purchase'));

-- Update any existing records that might have invalid request_type values (if any)
-- This is a safety measure in case there are any null or invalid values
UPDATE dress_requests 
SET request_type = 'rental' 
WHERE request_type IS NULL OR request_type NOT IN ('rental', 'try_on', 'purchase');
