# Required Supabase Row Level Security (RLS) Policies

These policies **must be applied in the Supabase Dashboard** (SQL Editor).
The application code cannot verify or enforce them from outside.

## Tables

### `messages`

| Operation | Who | Policy intent |
|-----------|-----|---------------|
| INSERT | `anon`, `authenticated` | Public forms can submit |
| SELECT | `authenticated` only | Only logged-in admins read |
| UPDATE | `authenticated` only | Mark as read |
| DELETE | `authenticated` only (optional) | Admin cleanup |

```sql
-- Enable RLS
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Public can insert (contact + consultation forms)
CREATE POLICY "messages_insert_public"
  ON messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users can read
CREATE POLICY "messages_select_auth"
  ON messages FOR SELECT
  TO authenticated
  USING (true);

-- Only authenticated users can update (e.g. status)
CREATE POLICY "messages_update_auth"
  ON messages FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Optional: only authenticated can delete
CREATE POLICY "messages_delete_auth"
  ON messages FOR DELETE
  TO authenticated
  USING (true);
```

### `posts`

| Operation | Who | Policy intent |
|-----------|-----|---------------|
| SELECT | `anon`, `authenticated` | Public may read **published** only |
| INSERT / UPDATE / DELETE | `authenticated` only | Admin CRUD |

```sql
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Public + auth can read published posts
CREATE POLICY "posts_select_published"
  ON posts FOR SELECT
  TO anon, authenticated
  USING (published = true);

-- Authenticated can read all (including drafts) for admin panel
CREATE POLICY "posts_select_auth_all"
  ON posts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "posts_insert_auth"
  ON posts FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "posts_update_auth"
  ON posts FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "posts_delete_auth"
  ON posts FOR DELETE
  TO authenticated
  USING (true);
```

## Notes

1. If you need a stricter admin model (multiple users, only some are admins),
   add an `profiles` or `admin_users` table and gate policies with
   `auth.uid() IN (SELECT id FROM admin_users)`.

2. Never put the **service role** key in `NEXT_PUBLIC_*` variables.

3. After applying policies, test:
   - Anonymous insert into `messages` succeeds
   - Anonymous select on `messages` fails
   - Anonymous select on `posts` returns only `published = true`
   - Authenticated user can list/update messages and manage posts
