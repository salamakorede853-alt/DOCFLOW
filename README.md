# DOCFLOW

A mobile-first personal document and life-management app.

**Core loop:** STORE → UNDERSTAND → ACT.

## Product direction
- Private document vault
- Document search and organization
- OCR and structured document details
- AI-assisted document understanding
- Reminders for important dates
- Explicit, revocable sharing

## Technology
- Expo + React Native + TypeScript
- Supabase Auth, Postgres, and private Storage
- Environment-based configuration

## Getting started
1. Install Node.js (LTS) and the Expo Go app.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and add the Supabase project URL and publishable key.
4. Run `npx expo start`.

Do not commit real documents, credentials, or Supabase secret/service-role keys.

## Current milestone
Repository foundation. Authentication and document workflows will be integrated and tested in subsequent milestones.
