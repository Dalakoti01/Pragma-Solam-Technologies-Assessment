# Supabase Row Level Security Assessment

## Overview

This migration implements secure multi-tenant data isolation for a SaaS application using Supabase Row Level Security (RLS).

The `transactions` table stores company-specific transaction data, and access is restricted so authenticated users can only read and write rows belonging to their own company.

---

## Included

- Transactions table migration
- Row Level Security enabled
- Policies for:
  - SELECT
  - INSERT
  - UPDATE
  - DELETE (bonus)

---

## Security Approach

Each authenticated user is mapped to a company through the `user_profiles` table:

auth.uid() -> user_profiles.company_id

RLS policies enforce that users can only access rows where:

transactions.company_id = user's company_id

---

## Why This Is Secure

Data isolation is enforced at the database layer rather than relying only on application logic.

Even if application code contains authorization bugs, Row Level Security prevents users from accessing or modifying another tenant’s data.