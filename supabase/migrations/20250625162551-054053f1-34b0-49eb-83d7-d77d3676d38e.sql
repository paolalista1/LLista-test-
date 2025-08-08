
-- Create dress_requests table for managing rental requests from the public site
CREATE TABLE public.dress_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name TEXT NOT NULL,
  contact_info TEXT NOT NULL,
  dress_id UUID NOT NULL REFERENCES public.dresses(id),
  preferred_rental_date DATE NOT NULL,
  backup_rental_date DATE,
  availability_preference TEXT,
  questions_concerns TEXT,
  acknowledgment_confirmed BOOLEAN NOT NULL DEFAULT false,
  request_status TEXT NOT NULL DEFAULT 'pending' CHECK (request_status IN ('pending', 'approved', 'converted_to_rental', 'rejected')),
  admin_notes TEXT,
  priority_level TEXT NOT NULL DEFAULT 'normal' CHECK (priority_level IN ('normal', 'high', 'urgent')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create optional customer_uploads table for photos
CREATE TABLE public.customer_uploads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  request_id UUID NOT NULL REFERENCES public.dress_requests(id) ON DELETE CASCADE,
  upload_url TEXT NOT NULL,
  upload_type TEXT NOT NULL CHECK (upload_type IN ('reference_photo', 'measurement_photo')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security (RLS) for both tables
ALTER TABLE public.dress_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_uploads ENABLE ROW LEVEL SECURITY;

-- Create RLS policies to allow all operations (since this is an internal management system)
CREATE POLICY "Allow all operations on dress_requests" ON public.dress_requests FOR ALL USING (true);
CREATE POLICY "Allow all operations on customer_uploads" ON public.customer_uploads FOR ALL USING (true);

-- Create updated_at trigger for dress_requests
CREATE TRIGGER set_timestamp_dress_requests
  BEFORE UPDATE ON public.dress_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_set_timestamp();

-- Create index for better query performance
CREATE INDEX idx_dress_requests_status ON public.dress_requests(request_status);
CREATE INDEX idx_dress_requests_dress_id ON public.dress_requests(dress_id);
CREATE INDEX idx_dress_requests_created_at ON public.dress_requests(created_at DESC);
