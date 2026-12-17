module

public import GoldbachResearch.SmoothEnergy.Count

public section

/-!
The short-interval estimate pays for small primitive heights. The cap
on the gcd weight is needed for diagonal pairs in a short interval.
-/

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

private theorem window_lower (X : ℕ) (t : ℝ) :
    (X : ℝ)^t ≤ (window X t : ℝ) := by
  simpa only [window, Nat.cast_add, Nat.cast_one] using
    (Nat.lt_floor_add_one ((X : ℝ)^t)).le

private theorem small_height {X r : ℕ} {σ μ s ε : ℝ}
    (hX : 1 ≤ X) (hσ : σ ≤ 1) (hμ : σ ≤ μ) (hr : (r : ℝ) ≤ (X : ℝ)^μ)
    (hs : 0 ≤ s) (hs' : s ≤ 1) (he : 0 ≤ ε) (hm : mass X s ≤ (X : ℝ)^ε)
    (hp : ∀ n ∈ stock X, ∀ p ∈ n.primeFactors, (p : ℝ) ≤ (X : ℝ)^ε) :
    ((nearPairs X (window X (1-σ)) r).card : ℝ) ≤
      4 * (X : ℝ)^((μ-σ+ε)*s+ε) := by
  let U := 2 * window X (μ-σ)
  have hU : 0 < U := Nat.mul_pos (by norm_num) (window_pos ..)
  have hx : (1 : ℝ) ≤ X := by exact_mod_cast hX
  have hxp : (0 : ℝ) < X := by linarith
  have hspan : (window X (1-σ) : ℝ) * r ≤ (X : ℝ) * U := by
    calc
      _ ≤ (2 * (X : ℝ)^(1-σ)) * (X : ℝ)^μ :=
        mul_le_mul (window_le hX (by linarith)) hr (by positivity) (by positivity)
      _ = (X : ℝ) * (2 * (X : ℝ)^(μ-σ)) := by
        rw [mul_assoc, ← Real.rpow_add hxp, show 1-σ+μ = 1+(μ-σ) by ring,
          Real.rpow_add hxp, Real.rpow_one]
        ring
      _ ≤ (X : ℝ) * U := by
        apply mul_le_mul_of_nonneg_left _ hxp.le
        simp only [U, Nat.cast_mul, Nat.cast_ofNat]
        exact mul_le_mul_of_nonneg_left (window_lower ..) (by norm_num)
  have hbase : (U : ℝ) * (X : ℝ)^ε ≤ 4 * (X : ℝ)^(μ-σ+ε) := by
    rw [Real.rpow_add hxp, ← mul_assoc]
    refine mul_le_mul_of_nonneg_right ?_ (by positivity)
    simp only [U, Nat.cast_mul, Nat.cast_ofNat]
    linarith [window_le hX (show 0 ≤ μ-σ by linarith)]
  have h4 : (4 : ℝ)^s ≤ 4 := by
    simpa only [Real.rpow_one] using
      Real.rpow_le_rpow_of_exponent_le (by norm_num : (1 : ℝ) ≤ 4) hs'
  calc
    _ ≤ ((U : ℝ) * (X : ℝ)^ε)^s * mass X s :=
      nearPairs_short_le hX hU hspan hs (Real.one_le_rpow hx he) hp
    _ ≤ (4 * (X : ℝ)^(μ-σ+ε))^s * (X : ℝ)^ε :=
      mul_le_mul (Real.rpow_le_rpow (by positivity) hbase hs) hm (mass_nonneg ..) (by positivity)
    _ ≤ 4 * (X : ℝ)^((μ-σ+ε)*s+ε) := by
      rw [Real.mul_rpow (by norm_num) (by positivity), ← Real.rpow_mul hxp.le,
          Real.rpow_add hxp, ← mul_assoc (4 : ℝ)]
      exact mul_le_mul_of_nonneg_right
        (mul_le_mul_of_nonneg_right h4 (by positivity)) (by positivity)

private theorem raise_power {X r : ℕ} {K s θ B : ℝ} (hX : 1 ≤ X)
    (hr : r ≤ 2*X) (hK : 0 < K) (hs : 1/3 ≤ s) (hs' : s ≤ 1)
    (hb : (r : ℝ)^(1/3 : ℝ) * B ≤ K * (X : ℝ)^(1/3+θ)) :
    (r : ℝ)^s * B ≤ 2*K * (X : ℝ)^(s+θ) := by
  have hx : (0 : ℝ) < X := by exact_mod_cast hX
  have hr' : (r : ℝ) ≤ 2 * (X : ℝ) := by exact_mod_cast hr
  have hq : (r : ℝ)^(s-1/3) ≤ 2 * (X : ℝ)^(s-1/3) := by
    apply (Real.rpow_le_rpow (by positivity) hr' (by linarith : 0 ≤ s-1/3)).trans
    rw [Real.mul_rpow (by norm_num) hx.le]
    apply mul_le_mul_of_nonneg_right _ (by positivity)
    simpa only [Real.rpow_one] using
      Real.rpow_le_rpow_of_exponent_le (by norm_num : (1 : ℝ) ≤ 2)
        (show s - 1/3 ≤ 1 by linarith)
  by_cases hz : r = 0
  · rw [hz, Nat.cast_zero, Real.zero_rpow (by linarith), zero_mul]
    positivity
  have hrp : (0 : ℝ) < r := by exact_mod_cast (Nat.pos_of_ne_zero hz)
  calc
    _ = (r : ℝ)^(s-1/3) * ((r : ℝ)^(1/3 : ℝ) * B) := by
      rw [← mul_assoc, ← Real.rpow_add hrp, sub_add_cancel]
    _ ≤ (r : ℝ)^(s-1/3) * (K * (X : ℝ)^(1/3+θ)) :=
      mul_le_mul_of_nonneg_left hb (by positivity)
    _ ≤ (2 * (X : ℝ)^(s-1/3)) * (K * (X : ℝ)^(1/3+θ)) :=
      mul_le_mul_of_nonneg_right hq (by positivity)
    _ = _ := by
      rw [show s + θ = (s-1/3) + (1/3+θ) by ring, Real.rpow_add hx (s-1/3) (1/3+θ)]
      ring

/-- Only large normalized sums need an analytic estimate. -/
theorem promote_near_bound {X : ℕ} {σ μ s ε K θ : ℝ}
    (hX : 1 ≤ X) (hσ : σ ≤ 1) (hμ : σ ≤ μ)
    (hs : 1/3 < s) (hs' : s ≤ 1) (he : 0 ≤ ε) (hK : 0 < K)
    (hmargin : (2*μ-1-σ+ε)*s + ε ≤ θ)
    (hm : mass X s ≤ (X : ℝ)^ε)
    (hp : ∀ n ∈ stock X, ∀ p ∈ n.primeFactors, (p : ℝ) ≤ (X : ℝ)^ε)
    (hb : ∀ r ∈ Ioc 0 (2*X), (X : ℝ)^μ ≤ (r : ℝ) →
      (r : ℝ)^(1/3 : ℝ) * ((nearPairs X (window X (1-σ)) r).card : ℝ) ≤
      K * (X : ℝ)^(1/3+θ)) :
    ∀ g ∈ stock X, ∀ r ∈ Ioc 0 (2*X), X ≤ g*r →
      ((nearPairs X (window X (1-σ)) r).card : ℝ) ≤
      ((4+2*K) * (X : ℝ)^θ) * ((min g (window X (1-σ)) : ℕ) : ℝ)^s := by
  intro g _hg r hr hgr
  let W := window X (1-σ)
  let V : ℝ := ((min g W : ℕ) : ℝ)
  let B : ℝ := ((nearPairs X W r).card : ℝ)
  have hs0 : 0 ≤ s := by linarith
  have hx : (1 : ℝ) ≤ X := by exact_mod_cast hX
  have hx0 : (0 : ℝ) < X := by linarith
  have hr0 : (0 : ℝ) < r := by exact_mod_cast (mem_Ioc.mp hr).1
  have hmul : (X : ℝ) ≤ (g : ℝ)*r := by exact_mod_cast hgr
  have hw : (X : ℝ)^(1-μ) ≤ (W : ℝ) :=
    (Real.rpow_le_rpow_of_exponent_le hx (by linarith : 1-μ ≤ 1-σ)).trans (window_lower ..)
  have heq : (X : ℝ)^(1-μ) * (X : ℝ)^μ = X := by
    rw [← Real.rpow_add hx0, sub_add_cancel, Real.rpow_one]
  change B ≤ ((4+2*K) * (X : ℝ)^θ) * V^s
  by_cases hh : (X : ℝ)^μ ≤ (r : ℝ)
  · have hvr : (X : ℝ) ≤ V * r := by
      unfold V
      rw [Nat.cast_min, min_mul_of_nonneg _ _ hr0.le]
      exact le_min hmul (heq ▸ mul_le_mul hw hh (by positivity) (by positivity))
    have hB := raise_power hX (mem_Ioc.mp hr).2 hK hs.le hs' (hb r hr hh)
    apply le_of_mul_le_mul_left _ (Real.rpow_pos_of_pos hr0 s)
    calc
      _ ≤ 2*K * (X : ℝ)^(s+θ) := hB
      _ = 2*K * (X : ℝ)^θ * (X : ℝ)^s := by rw [Real.rpow_add hx0]; ring
      _ ≤ (4+2*K) * (X : ℝ)^θ * (V*r)^s :=
        mul_le_mul (mul_le_mul_of_nonneg_right (by linarith) (by positivity))
          (Real.rpow_le_rpow hx0.le hvr hs0) (by positivity) (by positivity)
      _ = _ := by
        have hv : 0 ≤ V := by unfold V; positivity
        rw [Real.mul_rpow hv hr0.le]
        ring
  · have hgv : (X : ℝ)^(1-μ) ≤ (g : ℝ) := by
      apply le_of_mul_le_mul_right _ (Real.rpow_pos_of_pos hx0 μ)
      rw [heq]
      exact hmul.trans (mul_le_mul_of_nonneg_left (not_le.mp hh).le (by positivity))
    have hv : (X : ℝ)^(1-μ) ≤ V := by
      unfold V
      rw [Nat.cast_min]
      exact le_min hgv hw
    have hsmall := small_height hX hσ hμ (not_le.mp hh).le hs0 hs' he hm hp
    calc
      _ ≤ 4 * (X : ℝ)^((μ-σ+ε)*s+ε) := hsmall
      _ ≤ (4+2*K) * (X : ℝ)^(θ+(1-μ)*s) := by
        exact mul_le_mul (by linarith) (Real.rpow_le_rpow_of_exponent_le hx
          (by linarith)) (by positivity) (by positivity)
      _ = (4+2*K) * (X : ℝ)^θ * ((X : ℝ)^(1-μ))^s := by
        rw [Real.rpow_add hx0, Real.rpow_mul hx0.le (1-μ), mul_assoc]
      _ ≤ _ := mul_le_mul_of_nonneg_left (Real.rpow_le_rpow (by positivity) hv hs0)
        (by positivity)

end GoldbachResearch.SmoothEnergy
