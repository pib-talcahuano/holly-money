-- Non-operating movement categories.
--
-- Some movements move the treasury's cash without being real income or expense — e.g. the
-- opening balance handed over when the board/treasury changes. They must count toward the
-- balance, but not toward income/expense totals, the monthly income-vs-expense series or the
-- category breakdown.
--
-- Keeps the expense-only category breakdown from 20261129185702 (categoryBreakdown counts only
-- EXPENSE movements).
--
-- Also fixes the dashboard's "Saldo actual" ("al cierre del período"): it used to be
-- income − expense *within* the filtered period, so filtering from a later month dropped every
-- earlier movement (including the opening balance). It is now the net of all active movements
-- up to the end of the period.

ALTER TABLE movement_categories
  ADD COLUMN is_non_operating BOOLEAN NOT NULL DEFAULT false;

COMMENT ON COLUMN movement_categories.is_non_operating IS
  'Counts toward the balance but not toward income/expense totals (e.g. opening balance on a treasury handover).';

INSERT INTO movement_categories (movement_type, name, description, is_system, is_non_operating)
SELECT
  'INCOME',
  'Saldo inicial (traspaso de tesorería)',
  'Saldo recibido al asumir la tesorería (cambio de directorio). Suma al saldo, pero no es un ingreso.',
  true,
  true
WHERE NOT EXISTS (
  SELECT 1 FROM movement_categories
  WHERE movement_type = 'INCOME'
    AND lower(name) = lower('Saldo inicial (traspaso de tesorería)')
    AND is_active
);

-- Return shape (additive; existing keys keep their meaning, now operating-only):
--   totalIncome / totalExpense  operating movements within the period
--   movementCount               all active movements within the period
--   openingBalance              net of all active movements before p_from (0 when p_from is NULL)
--   closingBalance              net of all active movements up to p_to
--   series[]                    { month, income, expense, adjustment } — adjustment is the net of
--                               non-operating movements that month
--   categoryBreakdown           operating EXPENSE categories only
CREATE OR REPLACE FUNCTION get_dashboard_summary(
  p_from DATE DEFAULT NULL,
  p_to   DATE DEFAULT NULL
)
RETURNS JSONB LANGUAGE plpgsql STABLE SECURITY DEFINER AS $$
DECLARE
  v_total_income    NUMERIC;
  v_total_expense   NUMERIC;
  v_count           BIGINT;
  v_opening_balance NUMERIC;
  v_closing_balance NUMERIC;
  v_series          JSONB;
  v_categories      JSONB;
BEGIN
  SELECT
    COALESCE(SUM(CASE WHEN m.movement_type = 'INCOME'  AND NOT mc.is_non_operating THEN m.amount ELSE 0 END), 0),
    COALESCE(SUM(CASE WHEN m.movement_type = 'EXPENSE' AND NOT mc.is_non_operating THEN m.amount ELSE 0 END), 0),
    COUNT(*)
  INTO v_total_income, v_total_expense, v_count
  FROM movements m
  JOIN movement_categories mc ON mc.id = m.category_id
  WHERE m.status = 'ACTIVE'
    AND (p_from IS NULL OR m.movement_date >= p_from)
    AND (p_to   IS NULL OR m.movement_date <= p_to);

  SELECT COALESCE(SUM(CASE WHEN movement_type = 'INCOME' THEN amount ELSE -amount END), 0)
  INTO v_opening_balance
  FROM movements
  WHERE status = 'ACTIVE'
    AND p_from IS NOT NULL
    AND movement_date < p_from;

  SELECT COALESCE(SUM(CASE WHEN movement_type = 'INCOME' THEN amount ELSE -amount END), 0)
  INTO v_closing_balance
  FROM movements
  WHERE status = 'ACTIVE'
    AND (p_to IS NULL OR movement_date <= p_to);

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'month', month_key,
        'income', income,
        'expense', expense,
        'adjustment', adjustment
      )
      ORDER BY month_trunc
    ),
    '[]'::jsonb
  )
  INTO v_series
  FROM (
    SELECT
      DATE_TRUNC('month', m.movement_date)                     AS month_trunc,
      to_char(DATE_TRUNC('month', m.movement_date), 'YYYY-MM') AS month_key,
      COALESCE(SUM(CASE WHEN m.movement_type = 'INCOME'  AND NOT mc.is_non_operating THEN m.amount ELSE 0 END), 0) AS income,
      COALESCE(SUM(CASE WHEN m.movement_type = 'EXPENSE' AND NOT mc.is_non_operating THEN m.amount ELSE 0 END), 0) AS expense,
      COALESCE(SUM(CASE
        WHEN mc.is_non_operating AND m.movement_type = 'INCOME'  THEN m.amount
        WHEN mc.is_non_operating AND m.movement_type = 'EXPENSE' THEN -m.amount
        ELSE 0 END), 0) AS adjustment
    FROM movements m
    JOIN movement_categories mc ON mc.id = m.category_id
    WHERE m.status = 'ACTIVE'
      AND (p_from IS NULL OR m.movement_date >= p_from)
      AND (p_to   IS NULL OR m.movement_date <= p_to)
    GROUP BY DATE_TRUNC('month', m.movement_date)
  ) AS monthly;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object('category', category, 'total', total)
      ORDER BY total DESC
    ),
    '[]'::jsonb
  )
  INTO v_categories
  FROM (
    SELECT mc.name AS category, SUM(m.amount) AS total
    FROM movements m
    JOIN movement_categories mc ON mc.id = m.category_id
    WHERE m.status = 'ACTIVE'
      AND m.movement_type = 'EXPENSE'
      AND NOT mc.is_non_operating
      AND (p_from IS NULL OR m.movement_date >= p_from)
      AND (p_to   IS NULL OR m.movement_date <= p_to)
    GROUP BY mc.name
    ORDER BY total DESC
    LIMIT 8
  ) AS cats;

  RETURN jsonb_build_object(
    'totalIncome',       v_total_income,
    'totalExpense',      v_total_expense,
    'movementCount',     v_count,
    'openingBalance',    v_opening_balance,
    'closingBalance',    v_closing_balance,
    'series',            v_series,
    'categoryBreakdown', v_categories
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION get_dashboard_summary(DATE, DATE) FROM PUBLIC, anon, authenticated;
GRANT  EXECUTE ON FUNCTION get_dashboard_summary(DATE, DATE) TO service_role;
