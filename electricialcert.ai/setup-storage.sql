-- Setup storage buckets for ElectricalCertAI

-- Create observations bucket for storing observation photos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'observations',
  'observations',
  false,
  10485760, -- 10MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
) ON CONFLICT (id) DO NOTHING;

-- Create circuit-boards bucket for storing circuit board photos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'circuit-boards',
  'circuit-boards',
  false,
  10485760, -- 10MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
) ON CONFLICT (id) DO NOTHING;

-- Create RLS policies for observations bucket
CREATE POLICY "Users can upload their own observation photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'observations' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own observation photos"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'observations' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own observation photos"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'observations' AND auth.uid()::text = (storage.foldername(name))[1])
WITH CHECK (bucket_id = 'observations' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own observation photos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'observations' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create RLS policies for circuit-boards bucket
CREATE POLICY "Users can upload their own circuit board photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'circuit-boards' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own circuit board photos"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'circuit-boards' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own circuit board photos"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'circuit-boards' AND auth.uid()::text = (storage.foldername(name))[1])
WITH CHECK (bucket_id = 'circuit-boards' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own circuit board photos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'circuit-boards' AND auth.uid()::text = (storage.foldername(name))[1]);