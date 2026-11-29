/**
 * @jest-environment node
 *
 * Integration tests for the get_dashboard_summary RPC: non-operating categories (e.g. the
 * opening balance on a treasury handover) move the balance without counting as income/expense.
 * Require a running local Supabase instance.
 * Run with: pnpm supabase start && pnpm test services/__integration__/dashboard-summary.test.ts
 *
 * Skipped automatically when NEXT_PUBLIC_SUPABASE_URL is not set or not local.
 *
 * Fixture date allocation (see the registry in rls.test.ts): 2093 (2093-01) — movements only.
 */

import { createClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database.types"

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
const SECRET_KEY = process.env.SUPABASE_SECRET_KEY ?? ""

const isLocal =
  SUPABASE_URL.startsWith("http://127.0.0.1") || SUPABASE_URL.startsWith("http://localhost")

const describeIfLocal = isLocal && SUPABASE_URL && SECRET_KEY ? describe : describe.skip

// Matches supabase/seed.sql, local only.
const E2E_ADMIN_ID = "e2e00000-0000-0000-0000-000000000001"

type Summary = {
  totalIncome: number
  totalExpense: number
  movementCount: number
  openingBalance: number
  closingBalance: number
  series: Array<{ month: string; income: number; expense: number; adjustment: number }>
  categoryBreakdown: Array<{ category: string; total: number }>
}

describeIfLocal("RPC: get_dashboard_summary with non-operating categories", () => {
  const marker = `DASHSUM-${Date.now()}`
  const operatingName = `Dashboard operating ${marker}`
  const expenseName = `Dashboard expense ${marker}`
  const nonOperatingName = `Dashboard opening ${marker}`
  const categoryIds: string[] = []
  const movementIds: string[] = []
  const admin = () => createClient<Database>(SUPABASE_URL, SECRET_KEY)

  async function summary(from: string, to: string): Promise<Summary> {
    const { data, error } = await admin().rpc("get_dashboard_summary", { p_from: from, p_to: to })
    if (error) throw error
    return data as unknown as Summary
  }

  beforeAll(async () => {
    const db = admin()
    const { data: categories, error: categoryError } = await db
      .from("movement_categories")
      .insert([
        // Bulk inserts null out keys missing from a row, so every row sets the flag.
        { movement_type: "INCOME", name: operatingName, is_non_operating: false },
        { movement_type: "EXPENSE", name: expenseName, is_non_operating: false },
        { movement_type: "INCOME", name: nonOperatingName, is_non_operating: true }
      ])
      .select("id, name")
    if (categoryError) throw categoryError
    const idOf = (name: string) => categories.find((c) => c.name === name)!.id
    categoryIds.push(...categories.map((c) => c.id))

    const base = { created_by_id: E2E_ADMIN_ID, notes: marker, status: "ACTIVE" as const }
    const { data: movements, error } = await db
      .from("movements")
      .insert([
        {
          ...base,
          movement_type: "INCOME",
          category_id: idOf(nonOperatingName),
          amount: 5000,
          movement_date: "2093-01-01"
        },
        {
          ...base,
          movement_type: "INCOME",
          category_id: idOf(operatingName),
          amount: 1000,
          movement_date: "2093-01-10"
        },
        {
          ...base,
          movement_type: "EXPENSE",
          category_id: idOf(expenseName),
          amount: 300,
          movement_date: "2093-01-20"
        },
        {
          ...base,
          movement_type: "INCOME",
          category_id: idOf(operatingName),
          amount: 9999,
          movement_date: "2093-01-25",
          status: "CANCELLED",
          cancellation_reason: "fixture"
        }
      ])
      .select("id")
    if (error) throw error
    movementIds.push(...movements.map((m) => m.id))
  })

  afterAll(async () => {
    const db = admin()
    if (movementIds.length) await db.from("movements").delete().in("id", movementIds)
    if (categoryIds.length) await db.from("movement_categories").delete().in("id", categoryIds)
  })

  it("seeds the treasury-handover opening balance as a non-operating system category", async () => {
    const { data, error } = await admin()
      .from("movement_categories")
      .select("movement_type, is_system, is_non_operating")
      .eq("name", "Saldo inicial (traspaso de tesorería)")
      .eq("is_active", true)
      .single()
    if (error) throw error
    expect(data).toEqual({ movement_type: "INCOME", is_system: true, is_non_operating: true })
  })

  it("keeps non-operating movements out of income, expense and the category breakdown", async () => {
    const result = await summary("2093-01-01", "2093-01-31")

    expect(Number(result.totalIncome)).toBe(1000)
    expect(Number(result.totalExpense)).toBe(300)
    expect(Number(result.movementCount)).toBe(3)
    // The breakdown feeds «Egresos por categoría»: expense categories only, never non-operating.
    const categories = result.categoryBreakdown.map((c) => c.category)
    expect(categories).toContain(expenseName)
    expect(categories).not.toContain(operatingName)
    expect(categories).not.toContain(nonOperatingName)
  })

  it("reports non-operating movements as the month's adjustment", async () => {
    const result = await summary("2093-01-01", "2093-01-31")

    expect(result.series).toEqual([
      { month: "2093-01", income: 1000, expense: 300, adjustment: 5000 }
    ])
  })

  it("counts non-operating movements toward the balance", async () => {
    // Both balances come from the same RPC call (one snapshot), so their difference is exactly
    // the window's net even while other integration files insert movements in other years.
    const result = await summary("2093-01-01", "2093-01-31")

    expect(Number(result.closingBalance) - Number(result.openingBalance)).toBe(1000 - 300 + 5000)
  })

  it("keeps the balance of a later window with no movements instead of resetting it", async () => {
    // Before the fix the balance was the window's income − expense, so an empty window showed 0.
    const february = await summary("2093-02-01", "2093-02-28")

    expect(february.series).toEqual([])
    expect(Number(february.closingBalance)).toBe(Number(february.openingBalance))
  })
})
