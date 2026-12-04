# DOCFLOW

A mobile-first personal document and life-management app.

**Core loop:** STORE → UNDERSTAND → ACT.

## Current milestone: Authentication foundation

- Supabase email sign-up and sign-in
- Display name sent as auth user metadata
- Email-confirmation response handling
- Persistent mobile sessions using AsyncStorage
- Auth-aware routing and sign-out
- Existing database trigger creates the matching profile row

## Local setup

1. Install Node.js LTS.
2. Clone this repository.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Set the Supabase project URL and publishable key in `.env`.
6. Run `npx expo start`.

Example environment variable names:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
```

Never commit `.env`, real documents, passwords, or Supabase secret/service-role keys.

## Supabase configuration

In Supabase Authentication settings, configure the Email provider and choose whether email confirmation is required. If confirmation is enabled, users must verify their email before signing in.

The sign-up flow sends `display_name` as user metadata. The existing `handle_new_user` database trigger uses that metadata to create the profile row.

## Important status

This is an early implementation. The source files have been committed, but the app has not yet been installed, compiled, or tested on a device. Do not upload sensitive documents until private Storage access and row-level security have been verified.
