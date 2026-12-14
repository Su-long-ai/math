import Mathlib

/-! Count good lifts first by their source triple, then by their translate. -/

namespace GoldbachResearch.Lang

theorem lift_double_count {α β γ : Type} [DecidableEq α] [DecidableEq β]
    [DecidableEq γ] (X : Finset α) (U : Finset β) (V : Finset γ)
    (ok : α → β → Prop) [∀ x u, Decidable (ok x u)]
    (v : α × β → γ) (K : ℕ)
    (hx : ∀ x ∈ X, U.card ≤ 2 * (U.filter (ok x)).card)
    (hv : ∀ x ∈ X, ∀ u ∈ U, ok x u → v (x,u) ∈ V)
    (ht : ∀ c ∈ V, ((X ×ˢ U).filter (fun z => ok z.1 z.2 ∧ v z = c)).card ≤ K) :
    X.card * U.card ≤ 2 * K * V.card := by
  let W := (X ×ˢ U).filter (fun z : α × β => ok z.1 z.2)
  have hW (z : α × β) (hz : z ∈ W) : z.1 ∈ X ∧ z.2 ∈ U ∧ ok z.1 z.2 := by
    change z ∈ (X ×ˢ U).filter (fun t => ok t.1 t.2) at hz
    obtain ⟨hprod, hok⟩ := Finset.mem_filter.mp hz
    obtain ⟨hx', hu'⟩ := Finset.mem_product.mp hprod
    exact ⟨hx', hu', hok⟩
  have hrow (x : α) (hx' : x ∈ X) :
      (W.filter (fun z => z.1 = x)).card = (U.filter (ok x)).card := by
    have he : W.filter (fun z => z.1 = x) = ({x} : Finset α) ×ˢ U.filter (ok x) := by
      ext z
      rcases z with ⟨y,u⟩
      simp only [W, Finset.mem_filter, Finset.mem_product, Finset.mem_singleton]
      change (((y ∈ X ∧ u ∈ U) ∧ ok y u) ∧ y = x) ↔ y = x ∧ u ∈ U ∧ ok x u
      constructor
      · rintro ⟨⟨⟨_, hu⟩, hok⟩, hy⟩
        subst y
        exact ⟨rfl, hu, hok⟩
      · rintro ⟨hy, hu, hok⟩
        subst y
        exact ⟨⟨⟨hx', hu⟩, hok⟩, rfl⟩
    rw [he, Finset.card_product, Finset.card_singleton, one_mul]
  have hrows : W.card = ∑ x ∈ X, (U.filter (ok x)).card := by
    calc
      W.card = ∑ x ∈ X, (W.filter (fun z => z.1 = x)).card :=
        Finset.card_eq_sum_card_fiberwise (f := Prod.fst) (s := W) (t := X)
          (fun z hz => (hW z hz).1)
      _ = _ := Finset.sum_congr rfl (fun x hx' => hrow x hx')
  have hcols : W.card ≤ K * V.card := by
    refine Finset.card_le_mul_card_image_of_maps_to (f := v) (s := W) (t := V) ?_ K ?_
    · intro z hz
      obtain ⟨hx', hu', hok⟩ := hW z hz
      exact hv z.1 hx' z.2 hu' hok
    · intro c hc
      simpa only [W, Finset.filter_filter] using ht c hc
  calc
    X.card * U.card = ∑ _x ∈ X, U.card := (Finset.sum_const_nat (fun _ _ => rfl)).symm
    _ ≤ ∑ x ∈ X, 2 * (U.filter (ok x)).card := Finset.sum_le_sum hx
    _ = 2 * W.card := by rw [hrows, Finset.mul_sum]
    _ ≤ 2 * (K * V.card) := Nat.mul_le_mul_left _ hcols
    _ = 2 * K * V.card := (Nat.mul_assoc _ _ _).symm

theorem lift_double_count_bound (K Q d X : ℕ) (hd : 2 ≤ d) (hQ : 0 < Q)
    (h : X * Q ^ (3 * d - 2) ≤ 2 * K * (2 * K * Q ^ d + 1)^3) :
    X ≤ 2 * K * (2 * K + 1)^3 * Q^2 := by
  have hbase : 2 * K * Q ^ d + 1 ≤ (2 * K + 1) * Q ^ d := by
    rw [Nat.add_mul, Nat.one_mul]
    have hp : 0 < Q^d := by positivity
    omega
  have hexp : 3 * d - 2 + 2 = d * 3 := by omega
  have hfact : ((2 * K + 1) * Q ^ d)^3 = (2 * K + 1)^3 * (Q ^ (3 * d - 2) * Q^2) := by
    rw [mul_pow, ← Nat.pow_mul, ← Nat.pow_add, hexp]
  have hb : X * Q ^ (3 * d - 2) ≤
      (2 * K * (2 * K + 1)^3 * Q^2) * Q ^ (3 * d - 2) := by
    calc
      _ ≤ 2 * K * (2 * K * Q ^ d + 1)^3 := h
      _ ≤ 2 * K * (((2 * K + 1) * Q ^ d)^3) :=
        Nat.mul_le_mul_left _ (Nat.pow_le_pow_left hbase 3)
      _ = _ := by rw [hfact]; ac_rfl
  exact Nat.le_of_mul_le_mul_right hb (by positivity)

end GoldbachResearch.Lang
