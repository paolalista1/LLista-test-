
-- Add owner_confirmed status and tracking fields to dress_requests table
ALTER TABLE public.dress_requests 
ADD COLUMN owner_contacted_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN owner_confirmed_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN owner_contact_notes TEXT;

-- Update the request_status enum to include owner_contacted
ALTER TABLE public.dress_requests 
DROP CONSTRAINT IF EXISTS dress_requests_request_status_check;

ALTER TABLE public.dress_requests 
ADD CONSTRAINT dress_requests_request_status_check 
CHECK (request_status IN ('pending', 'owner_contacted', 'approved', 'converted_to_rental', 'rejected'));

-- Create index for better performance on owner confirmation queries
CREATE INDEX idx_dress_requests_owner_contacted ON public.dress_requests(owner_contacted_at);
CREATE INDEX idx_dress_requests_owner_confirmed ON public.dress_requests(owner_confirmed_at);
