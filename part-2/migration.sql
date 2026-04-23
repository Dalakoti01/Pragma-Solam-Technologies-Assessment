-- TRANSACTIONS TABLE

CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    company_id UUID NOT NULL,

    amount NUMERIC(12,2) NOT NULL
      CHECK (amount >= 0),

    description TEXT,

    created_at TIMESTAMPTZ
      DEFAULT NOW()
);


-- =========================================
-- ENABLE ROW LEVEL SECURITY
-- =========================================

ALTER TABLE transactions
ENABLE ROW LEVEL SECURITY;


-- =========================================
-- SELECT POLICY
-- Users can read only rows belonging
-- to their own company
-- =========================================

CREATE POLICY company_read_access
ON transactions
FOR SELECT
USING (
 company_id = (
   SELECT company_id
   FROM user_profiles
   WHERE user_id = auth.uid()
 )
);


-- =========================================
-- INSERT POLICY
-- Users can insert rows only for
-- their own company
-- =========================================

CREATE POLICY company_insert_access
ON transactions
FOR INSERT
WITH CHECK (
 company_id = (
   SELECT company_id
   FROM user_profiles
   WHERE user_id = auth.uid()
 )
);


-- =========================================
-- UPDATE POLICY
-- Users can update only rows
-- belonging to their own company
-- =========================================

CREATE POLICY company_update_access
ON transactions
FOR UPDATE
USING (
 company_id = (
   SELECT company_id
   FROM user_profiles
   WHERE user_id = auth.uid()
 )
)
WITH CHECK (
 company_id = (
   SELECT company_id
   FROM user_profiles
   WHERE user_id = auth.uid()
 )
);


-- =========================================
-- OPTIONAL BONUS:
-- DELETE POLICY
-- =========================================

CREATE POLICY company_delete_access
ON transactions
FOR DELETE
USING (
 company_id = (
   SELECT company_id
   FROM user_profiles
   WHERE user_id = auth.uid()
 )
);