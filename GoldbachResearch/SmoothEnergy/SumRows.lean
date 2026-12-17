module

public import GoldbachResearch.SmoothEnergy.Primitive
public import Mathlib.NumberTheory.Divisors

@[expose] public section

namespace GoldbachResearch.SmoothEnergy

open Finset

/-- Coprime sum pairs with symmetric width and comparability bounds. -/
noncomputable def nearPairs (X W k : ℕ) : Finset (ℕ × ℕ) :=
  ((stock X).product (stock X)).filter (fun ab =>
    ab.1 + ab.2 = k ∧ Nat.Coprime ab.1 ab.2 ∧ ab.1 < ab.2 + W ∧
      ab.2 < ab.1 + W ∧ ab.1 < 2 * ab.2 ∧ ab.2 < 2 * ab.1 ∧
      X * ab.1 < X * ab.2 + W * k ∧ X * ab.2 < X * ab.1 + W * k)

private def sumRow (A : Finset ℕ) (k : ℕ) : Finset (ℕ × ℕ) :=
  (A.product A).filter (fun ab => ab.1 + ab.2 = k)

private def pairGcd (ab : ℕ × ℕ) := Nat.gcd ab.1 ab.2

private lemma sumRow_data {A : Finset ℕ} {k : ℕ} {ab : ℕ × ℕ}
    (hab : ab ∈ sumRow A k) : ab.1 ∈ A ∧ ab.2 ∈ A ∧ ab.1 + ab.2 = k := by
  obtain ⟨hp, he⟩ := mem_filter.mp hab
  exact ⟨(mem_product.mp hp).1, (mem_product.mp hp).2, he⟩

private lemma sumRow_gcd_dvd {A : Finset ℕ} {k : ℕ} {ab : ℕ × ℕ}
    (hab : ab ∈ sumRow A k) : pairGcd ab ∣ k :=
  (sumRow_data hab).2.2 ▸ Nat.dvd_add
    (Nat.gcd_dvd_left ab.1 ab.2) (Nat.gcd_dvd_right ab.1 ab.2)

private lemma sumRow_sum_gt {X k : ℕ} {A : Finset ℕ} (hA : A ⊆ dyadic X)
    {ab : ℕ × ℕ} (hab : ab ∈ sumRow A k) : X < k := by
  obtain ⟨ha, hb, he⟩ := sumRow_data hab
  have hd₁ := hA ha
  have hd₂ := hA hb
  simp only [dyadic, mem_filter, mem_Ioc] at hd₁ hd₂
  omega

private lemma near_fiber_card_le {X W k g : ℕ} {A : Finset ℕ}
    (hA : A ⊆ dyadic X) (hclose : ∀ a ∈ A, ∀ b ∈ A, a < b + W)
    (hg0 : 0 < g) (hgk : g ∣ k) :
    ((sumRow A k).filter (fun ab => pairGcd ab = g)).card ≤
      (nearPairs X W (k / g)).card := by
  have hs : A ⊆ stock X := hA.trans (dyadic_subset_stock X)
  let Q (ab : ℕ × ℕ) := (ab.1 / g, ab.2 / g)
  have hwidth {a b : ℕ} (ha : g ∣ a) (hb : g ∣ b) (h : a < b + W) :
      a / g < b / g + W := by
    apply Nat.lt_of_mul_lt_mul_left
    rw [Nat.mul_add, Nat.mul_div_cancel' ha, Nat.mul_div_cancel' hb]
    have hW : W ≤ g * W := by
      simpa only [Nat.one_mul] using
        (Nat.mul_le_mul_right W (show 1 ≤ g from hg0))
    exact h.trans_le (Nat.add_le_add_left hW b)
  have hcomp {a b : ℕ} (ha : g ∣ a) (hb : g ∣ b) (h : a < 2 * b) :
      a / g < 2 * (b / g) := by
    apply Nat.lt_of_mul_lt_mul_left
    rw [Nat.mul_div_cancel' ha, mul_left_comm g 2, Nat.mul_div_cancel' hb]
    exact h
  have hrel {a b : ℕ} (ha : g ∣ a) (hb : g ∣ b) (hX : 0 < X) (hXk : X ≤ k)
      (h : a < b + W) :
      X * (a / g) < X * (b / g) + W * (k / g) := by
    apply Nat.lt_of_mul_lt_mul_left
    rw [Nat.mul_add, mul_left_comm g X, Nat.mul_div_cancel' ha,
      mul_left_comm g X, Nat.mul_div_cancel' hb,
      mul_left_comm g W, Nat.mul_div_cancel' hgk]
    calc
      X * a < X * (b + W) := Nat.mul_lt_mul_of_pos_left h hX
      _ = X * b + X * W := Nat.mul_add _ _ _
      _ ≤ X * b + W * k := Nat.add_le_add_left (by
        simpa only [Nat.mul_comm X W] using Nat.mul_le_mul_left W hXk) _
  have hmap : Set.MapsTo Q (↑((sumRow A k).filter (fun ab => pairGcd ab = g)) : Set (ℕ × ℕ))
      (↑(nearPairs X W (k / g)) : Set (ℕ × ℕ)) := by
    intro ab hab
    obtain ⟨habS, heq⟩ := mem_filter.mp hab
    obtain ⟨ha, hb, he⟩ := sumRow_data habS
    have hd₁ := hA ha
    have hd₂ := hA hb
    simp only [dyadic, mem_filter, mem_Ioc] at hd₁ hd₂
    have hcompar₁ : ab.1 < 2 * ab.2 := by omega
    have hcompar₂ : ab.2 < 2 * ab.1 := by omega
    have hX : 0 < X := by omega
    have hXk : X ≤ k := by omega
    have hga : g ∣ ab.1 := heq ▸ Nat.gcd_dvd_left ab.1 ab.2
    have hgb : g ∣ ab.2 := heq ▸ Nat.gcd_dvd_right ab.1 ab.2
    have he' : ab.1 / g + ab.2 / g = k / g := by
      apply Nat.eq_of_mul_eq_mul_left hg0
      rw [Nat.mul_add, Nat.mul_div_cancel' hga, Nat.mul_div_cancel' hgb,
        Nat.mul_div_cancel' hgk, he]
    have hcop : Nat.Coprime (ab.1 / g) (ab.2 / g) := by
      change Nat.gcd ab.1 ab.2 = g at heq
      rw [← heq]
      exact Nat.coprime_div_gcd_div_gcd (heq.symm ▸ hg0)
    exact mem_filter.mpr ⟨mem_product.mpr
      ⟨stock_of_dvd (hs ha) (Nat.div_dvd_of_dvd hga),
        stock_of_dvd (hs hb) (Nat.div_dvd_of_dvd hgb)⟩,
      he', hcop, hwidth hga hgb (hclose _ ha _ hb),
      hwidth hgb hga (hclose _ hb _ ha), hcomp hga hgb hcompar₁,
      hcomp hgb hga hcompar₂, hrel hga hgb hX hXk (hclose _ ha _ hb),
      hrel hgb hga hX hXk (hclose _ hb _ ha)⟩
  have hinj : Set.InjOn Q (↑((sumRow A k).filter (fun ab => pairGcd ab = g)) : Set (ℕ × ℕ)) := by
    intro ab hab cd hcd heq
    have e₁ := (mem_filter.mp hab).2
    have e₂ := (mem_filter.mp hcd).2
    have hga : g ∣ ab.1 := e₁ ▸ Nat.gcd_dvd_left ab.1 ab.2
    have hgb : g ∣ ab.2 := e₁ ▸ Nat.gcd_dvd_right ab.1 ab.2
    have hgc : g ∣ cd.1 := e₂ ▸ Nat.gcd_dvd_left cd.1 cd.2
    have hgd : g ∣ cd.2 := e₂ ▸ Nat.gcd_dvd_right cd.1 cd.2
    apply Prod.ext
    · simpa only [Q, Nat.mul_div_cancel' hga, Nat.mul_div_cancel' hgc] using
        congrArg (fun p : ℕ × ℕ => g * p.1) heq
    · simpa only [Q, Nat.mul_div_cancel' hgb, Nat.mul_div_cancel' hgd] using
        congrArg (fun p : ℕ × ℕ => g * p.2) heq
  exact card_le_card_of_injOn Q hmap hinj

/-- Each gcd fiber injects into one coprime sum row with the original width bound. -/
theorem addRep_le_near {X W k : ℕ} {A : Finset ℕ} {M : ℝ}
    (hA : A ⊆ dyadic X) (hclose : ∀ a ∈ A, ∀ b ∈ A, a < b + W)
    (hM : 0 ≤ M)
    (hb : ∀ r ∈ Ioc 0 (2 * X), ((nearPairs X W r).card : ℝ) ≤ M)
    (hk : k ≤ 2 * X) :
    (addRep A k : ℝ) ≤ (k.divisors.card : ℝ) * M := by
  change ((sumRow A k).card : ℝ) ≤ _
  by_cases hzero : k = 0
  · have he : sumRow A k = ∅ := eq_empty_iff_forall_notMem.mpr fun _ hab =>
      (Nat.ne_of_gt ((Nat.zero_le X).trans_lt (sumRow_sum_gt hA hab))) hzero
    rw [he]
    simpa using mul_nonneg (show (0 : ℝ) ≤ (k.divisors.card : ℝ) by positivity) hM
  have hm : Set.MapsTo pairGcd (↑(sumRow A k) : Set (ℕ × ℕ)) (↑k.divisors : Set ℕ) :=
    fun _ hab => Nat.mem_divisors.mpr ⟨sumRow_gcd_dvd hab, hzero⟩
  have hsum : (∑ _g ∈ k.divisors, M) = (k.divisors.card : ℝ) * M := by
    simp [nsmul_eq_mul]
  rw [card_eq_sum_card_fiberwise hm, Nat.cast_sum, ← hsum]
  refine sum_le_sum fun g hg => ?_
  have hgk := Nat.dvd_of_mem_divisors hg
  have hk0 := Nat.pos_of_ne_zero hzero
  have hg0 := Nat.pos_of_dvd_of_pos hgk hk0
  have hr : k / g ∈ Ioc 0 (2 * X) :=
    mem_Ioc.mpr ⟨Nat.div_pos (Nat.le_of_dvd hk0 hgk) hg0, (Nat.div_le_self _ _).trans hk⟩
  exact (Nat.cast_le.mpr (near_fiber_card_le hA hclose hg0 hgk)).trans (hb _ hr)

/-- Sum of the weights of the gcds of all ordered pairs in a stock. -/
noncomputable def gcdMass (A : Finset ℕ) (w : ℕ → ℝ) : ℝ :=
  ∑ ab ∈ A.product A, w (Nat.gcd ab.1 ab.2)

private lemma weighted_sumRow_bound {X W k : ℕ} {A : Finset ℕ} {M D : ℝ}
    {w : ℕ → ℝ}
    (hA : A ⊆ dyadic X) (hclose : ∀ a ∈ A, ∀ b ∈ A, a < b + W)
    (hM : 0 ≤ M)
    (hw : ∀ g ∈ stock X, 0 < w g)
    (hD : (k.divisors.card : ℝ) ≤ D)
    (hb : ∀ g ∈ stock X, ∀ r ∈ Ioc 0 (2 * X), X ≤ g * r →
      ((nearPairs X W r).card : ℝ) ≤ M * w g)
    (hk : k ≤ 2 * X) :
    (addRep A k : ℝ) ^ 2 ≤ D * M * ∑ ab ∈ sumRow A k, w (pairGcd ab) := by
  change ((sumRow A k).card : ℝ) ^ 2 ≤ _
  by_cases hzero : k = 0
  · have he : sumRow A k = ∅ := eq_empty_iff_forall_notMem.mpr fun _ hab =>
      (Nat.ne_of_gt ((Nat.zero_le X).trans_lt (sumRow_sum_gt hA hab))) hzero
    simp [he]
  have hm : Set.MapsTo pairGcd (↑(sumRow A k) : Set (ℕ × ℕ)) (↑k.divisors : Set ℕ) :=
    fun _ hab => Nat.mem_divisors.mpr ⟨sumRow_gcd_dvd hab, hzero⟩
  let C (g : ℕ) : ℝ := ((sumRow A k).filter (fun ab => pairGcd ab = g)).card
  have hC : ((sumRow A k).card : ℝ) = ∑ g ∈ k.divisors, C g := by
    rw [card_eq_sum_card_fiberwise hm, Nat.cast_sum]
  have hweighted : (∑ g ∈ k.divisors, C g * w g) =
      ∑ ab ∈ sumRow A k, w (pairGcd ab) := by
    calc
      _ = ∑ g ∈ k.divisors, ∑ ab ∈ (sumRow A k).filter (fun ab => pairGcd ab = g), w g := by
        apply sum_congr rfl
        intro g _
        simp [C, nsmul_eq_mul]
      _ = _ := sum_fiberwise_of_maps_to' hm w
  have hD0 : 0 ≤ D := (Nat.cast_nonneg _).trans hD
  have hsq : ∀ g ∈ k.divisors, (C g)^2 ≤ M * (C g * w g) := by
    intro g hg
    by_cases he : ((sumRow A k).filter (fun ab => pairGcd ab = g)).Nonempty
    · obtain ⟨ab, hab⟩ := he
      obtain ⟨habS, hgab⟩ := mem_filter.mp hab
      have hgk := Nat.dvd_of_mem_divisors hg
      have hk0 := Nat.pos_of_ne_zero hzero
      have hg0 := Nat.pos_of_dvd_of_pos hgk hk0
      have hr : k / g ∈ Ioc 0 (2 * X) :=
        mem_Ioc.mpr ⟨Nat.div_pos (Nat.le_of_dvd hk0 hgk) hg0, (Nat.div_le_self _ _).trans hk⟩
      have hgS : g ∈ stock X := by
        rw [← hgab]
        exact stock_of_dvd ((dyadic_subset_stock X) (hA (sumRow_data habS).1))
          (Nat.gcd_dvd_left _ _)
      have hXr : X ≤ g * (k / g) := by
        rw [Nat.mul_div_cancel' hgk]
        exact (sumRow_sum_gt hA habS).le
      have hcap : C g ≤ M * w g :=
        (Nat.cast_le.mpr (near_fiber_card_le hA hclose hg0 hgk)).trans (hb g hgS _ hr hXr)
      rw [pow_two]
      exact (mul_le_mul hcap le_rfl (Nat.cast_nonneg _)
        (mul_nonneg hM (hw g hgS).le)).trans_eq (by ring)
    · simp [C, not_nonempty_iff_eq_empty.mp he]
  calc
    _ = (∑ g ∈ k.divisors, C g) ^ 2 := by rw [hC]
    _ ≤ (k.divisors.card : ℝ) * ∑ g ∈ k.divisors, (C g) ^ 2 := by
      simpa using (sum_mul_sq_le_sq_mul_sq k.divisors (fun _ => (1 : ℝ)) C)
    _ ≤ D * ∑ g ∈ k.divisors, (C g) ^ 2 :=
      mul_le_mul_of_nonneg_right hD (sum_nonneg fun _ _ => sq_nonneg _)
    _ ≤ D * ∑ g ∈ k.divisors, M * (C g * w g) :=
      mul_le_mul_of_nonneg_left (sum_le_sum hsq) hD0
    _ = _ := by rw [← mul_sum, hweighted, mul_assoc]

/-- Weighted primitive near-row bounds control the energy of a dyadic clump. -/
theorem energy_le_near_weighted {X W : ℕ} {A : Finset ℕ} {M D : ℝ}
    {w : ℕ → ℝ} (hA : A ⊆ dyadic X) (hclose : ∀ a ∈ A, ∀ b ∈ A, a < b + W)
    (hM : 0 ≤ M) (hw : ∀ g ∈ stock X, 0 < w g)
    (hD : ∀ k : ℕ, k ≤ 2 * X → (k.divisors.card : ℝ) ≤ D)
    (hb : ∀ g ∈ stock X, ∀ r ∈ Ioc 0 (2 * X), X ≤ g * r →
      ((nearPairs X W r).card : ℝ) ≤ M * w g) :
    (energy X A : ℝ) ≤ D * M * gcdMass A w := by
  have ht : Set.MapsTo (fun ab : ℕ × ℕ => ab.1 + ab.2)
      (↑(A.product A) : Set (ℕ × ℕ)) (↑(range (2 * X + 1)) : Set ℕ) := by
    intro ab hab
    obtain ⟨ha, hb'⟩ := mem_product.mp hab
    have haX := (mem_stock.mp (dyadic_subset_stock X (hA ha))).1.2
    have hbX := (mem_stock.mp (dyadic_subset_stock X (hA hb'))).1.2
    change ab.1 + ab.2 ∈ range (2 * X + 1)
    exact mem_range.mpr (by omega)
  have hfib : (∑ k ∈ range (2 * X + 1), ∑ ab ∈ sumRow A k, w (pairGcd ab)) =
      gcdMass A w := sum_fiberwise_of_maps_to ht _
  rw [energy, Nat.cast_sum]
  simp only [Nat.cast_pow]
  calc
    _ ≤ ∑ k ∈ range (2 * X + 1), D * M * ∑ ab ∈ sumRow A k, w (pairGcd ab) := by
      refine sum_le_sum fun k hk => ?_
      have hk' : k ≤ 2 * X := by
        have := mem_range.mp hk
        omega
      exact weighted_sumRow_bound hA hclose hM hw (hD _ hk') hb hk'
    _ = _ := by rw [← mul_sum, hfib]

end GoldbachResearch.SmoothEnergy
