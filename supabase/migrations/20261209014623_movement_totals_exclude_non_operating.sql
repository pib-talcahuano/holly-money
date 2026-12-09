-- Los totales de la página Movimientos (ingresos, egresos, neto) no cuentan las categorías no
-- operacionales (p. ej. «Saldo inicial (traspaso de tesorería)»): mueven el saldo, pero no son
-- ingreso ni egreso del período, igual que en get_dashboard_summary. El movimiento sigue
-- apareciendo en la lista; solo queda fuera de la suma y del conteo.
CREATE OR REPLACE FUNCTION get_movement_totals(
  p_term TEXT DEFAULT NULL,
  p_category_ids UUID[] DEFAULT NULL,
  p_subcategory_ids UUID[] DEFAULT NULL,
  p_amount NUMERIC DEFAULT NULL,
  p_movement_type TEXT DEFAULT NULL
)
RETURNS TABLE (movement_type TEXT, total NUMERIC, record_count BIGINT)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT
    m.movement_type::TEXT,
    SUM(m.amount)::NUMERIC,
    COUNT(*)::BIGINT
  FROM movements m
  LEFT JOIN movement_categories mc ON mc.id = m.category_id
  WHERE m.status = 'ACTIVE'
    AND NOT COALESCE(mc.is_non_operating, false)
    AND (p_movement_type IS NULL OR m.movement_type::TEXT = p_movement_type)
    AND (
      p_term IS NULL
      OR m.delivered_by ILIKE '%' || p_term || '%'
      OR m.notes ILIKE '%' || p_term || '%'
      OR m.category_id = ANY(COALESCE(p_category_ids, '{}'))
      OR m.subcategory_id = ANY(COALESCE(p_subcategory_ids, '{}'))
      OR (p_amount IS NOT NULL AND m.amount = p_amount)
    )
  GROUP BY m.movement_type
$$;

REVOKE EXECUTE ON FUNCTION get_movement_totals(TEXT, UUID[], UUID[], NUMERIC, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION get_movement_totals(TEXT, UUID[], UUID[], NUMERIC, TEXT) TO authenticated;
