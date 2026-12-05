# Klaviyo Reference

A local, demo-only ecommerce marketing automation reference built with Next.js, TypeScript, Tailwind CSS, Mongoose, and Zod. The interface borrows familiar marketing-console patterns while using original styling and fictional commerce data.

## Run locally

Requirements: Node.js 22+ and a local MongoDB server. The default database is klaviyo_ref.

    npm install
    cp .env.example .env.local
    npm run seed
    npm run dev

Open http://127.0.0.1:4037. The seed command is idempotent and inserts only missing records; it never clears a database. MONGODB_URI defaults to mongodb://127.0.0.1:27017/klaviyo_ref.

## What is included

- Campaign creation, editing, search/status filters, draft/scheduled states, audience selection, scheduling, text-only email/SMS previews, and optional A/B variants.
- Seeded audience segments with filter conditions, synthetic profiles, reusable templates, and CRUD APIs.
- A visual flow canvas with trigger, delay, email, and SMS steps; flow steps are inspectable and editable but do not execute.
- A simulated send action that persists campaign results and run history. Engagement metrics are deterministic per campaign key and use only synthetic segment counts.
- Overview and analytics views with revenue attribution charts, channel summaries, and recent simulation activity.
- Input validation with Zod, a cached Mongoose connection, isolated models, thin route handlers, and service helpers.

## Safety and scope

This project never sends email or SMS, calls carriers, connects to a marketing provider, ingests real customers, or requires marketing credentials. Message bodies are plain text and are not rendered as HTML. All profile names, addresses, segment counts, and outcomes are fictional. Keep the server bound to loopback unless you add authentication and review the data model for your deployment.

## Checks

    npm run lint
    npm run typecheck
    npm test
    npm run test:smoke # while the production server is running
    npm run build
    npm run seed # safe to run repeatedly
