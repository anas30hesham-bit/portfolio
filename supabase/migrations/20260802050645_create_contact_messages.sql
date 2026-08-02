/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
- `id` (uuid, primary key)
- `name` (text, not null) — sender's full name
- `email` (text, not null) — sender's email address
- `phone` (text) — optional phone number
- `project_type` (text) — type of project inquiry (residential, commercial, interior, landscape, other)
- `message` (text, not null) — the inquiry body
- `read` (boolean, default false) — whether the architect has read the message
- `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- Allow anon + authenticated INSERT so visitors can submit the contact form without signing in.
- No SELECT/UPDATE/DELETE for anon — only the architect (via authenticated/dashboard) reads and manages messages. For now anon can only insert.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  project_type text,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_select_contact_messages" ON contact_messages;
CREATE POLICY "authenticated_select_contact_messages"
ON contact_messages FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "authenticated_update_contact_messages" ON contact_messages;
CREATE POLICY "authenticated_update_contact_messages"
ON contact_messages FOR UPDATE
TO authenticated
USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_delete_contact_messages" ON contact_messages;
CREATE POLICY "authenticated_delete_contact_messages"
ON contact_messages FOR DELETE
TO authenticated
USING (true);
