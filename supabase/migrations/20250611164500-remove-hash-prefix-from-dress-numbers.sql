
-- Remove the # prefix from all dress numbers to make them consistent
UPDATE public.dresses 
SET dress_number = REPLACE(dress_number, '#', '')
WHERE dress_number LIKE '#%';
