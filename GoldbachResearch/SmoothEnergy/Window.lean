module

public import GoldbachResearch.SmoothEnergy.Reduction

@[expose] public section

/-!
Scale choices for the near-midpoint reduction. Rounding both side lengths
up by a strict floor-successor makes the covering work at perfect powers too.
-/

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset Filter

def window (X : ℕ) (t : ℝ) : ℕ := ⌊(X : ℝ) ^ t⌋₊ + 1

theorem window_pos (X : ℕ) (t : ℝ) : 0 < window X t :=
  Nat.succ_pos _

theorem window_le {X : ℕ} (hX : 1 ≤ X) {t : ℝ} (ht : 0 ≤ t) :
    (window X t : ℝ) ≤ 2 * (X : ℝ) ^ t := by
  have hx : (1 : ℝ) ≤ X := by exact_mod_cast hX
  have h := Nat.floor_le (Real.rpow_nonneg (Nat.cast_nonneg X) t)
  unfold window
  push_cast
  linarith [Real.one_le_rpow hx ht]

theorem window_cover {X : ℕ} (hX : 0 < X) (σ : ℝ) :
    X < window X σ * window X (1 - σ) := by
  have hx : (0 : ℝ) < X := by exact_mod_cast hX
  have strict (t : ℝ) : (X : ℝ) ^ t < (window X t : ℝ) := by
    simpa only [window, Nat.cast_add, Nat.cast_one] using Nat.lt_floor_add_one ((X : ℝ) ^ t)
  have hmul := mul_lt_mul_of_pos_of_nonneg' (strict σ) (strict (1-σ)).le
    (Real.rpow_pos_of_pos hx _) (Nat.cast_nonneg _)
  rw [← Real.rpow_add hx, show σ + (1-σ) = 1 by ring, Real.rpow_one] at hmul
  exact_mod_cast hmul

/-- Every prime allowed by the frozen cutoff is eventually below X^ε. -/
theorem stock_prime_subpower (ε : ℝ) (hε : 0 < ε) :
    ∃ X₀ : ℕ, ∀ X : ℕ, X₀ ≤ X →
      ∀ n ∈ stock X, ∀ p ∈ n.primeFactors, (p : ℝ) ≤ (X : ℝ) ^ ε := by
  have hlim := isLittleO_log_rpow_rpow_atTop (3 : ℝ) (show 0 < ε * 2 by positivity)
  have he := (tendsto_natCast_atTop_atTop (R := ℝ)).eventually (hlim.bound (by norm_num : (0 : ℝ) < 1))
  obtain ⟨X₀,h₀⟩ := eventually_atTop.mp he
  refine ⟨X₀, ?_⟩
  intro X hX n hn p hp
  have hh := h₀ X hX
  have hsq := (mem_stock.mp hn).2 p hp
  have hx := Nat.cast_nonneg (α := ℝ) X
  simp only [Real.norm_eq_abs, one_mul, abs_of_nonneg (Real.rpow_nonneg hx (ε * 2))] at hh
  rw [show (3 : ℝ) = ((3 : ℕ) : ℝ) by norm_num, Real.rpow_natCast,
      show ε * 2 = ε * ((2 : ℕ) : ℝ) by norm_num, Real.rpow_mul_natCast hx] at hh
  have hb := hsq.trans ((le_abs_self _).trans hh)
  by_contra! hbad
  exact not_lt_of_ge hb (pow_lt_pow_left₀ hbad (Real.rpow_nonneg hx ε) (by decide : (2 : ℕ) ≠ 0))

theorem card_le_real_scale {X : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X)
    {s T : ℝ} (hs : 0 ≤ s) (hT : 0 < T) (hb : ∀ n ∈ A, (n : ℝ) ≤ T) :
    (A.card : ℝ) ≤ T ^ s * mass X s := by
  have hwt : (A.card : ℝ) * T ^ (-s) ≤ mass X s := by
    calc
      _ = ∑ _ ∈ A, T ^ (-s) := by simp
      _ ≤ ∑ n ∈ A, (n : ℝ) ^ (-s) := by
        apply sum_le_sum
        intro n hn
        have hn0 : (0 : ℝ) < n := by exact_mod_cast (mem_stock.mp (hA hn)).1.1
        exact Real.rpow_le_rpow_of_nonpos hn0 (hb n hn) (neg_nonpos.mpr hs)
      _ ≤ mass X s := sum_le_sum_of_subset_of_nonneg hA (by intros; positivity)
  rw [Real.rpow_neg hT.le, ← div_eq_mul_inv, div_le_iff₀ (Real.rpow_pos_of_pos hT s),
      mul_comm] at hwt
  exact hwt

/-- A fixed strict energy exponent, with the literal dyadic stock, is enough. -/
theorem of_dyadic_bound (B C : ℝ) (hB : B < 3/4) (hC : 0 < C)
    (hb : ∃ X₁ : ℕ, ∀ X : ℕ, X₁ ≤ X →
      (energy X (dyadic X) : ℝ) ≤ C * (X : ℝ) ^ B) : FrozenGoal := by
  classical
  obtain ⟨X₁, h₁⟩ := hb
  let δ : ℝ := min ((3/4-B)/2) (1/24)
  have hδ : 0 < δ := lt_min (by linarith) (by norm_num)
  have hδ' : δ < 1/12 := lt_of_le_of_lt (min_le_right ..) (by norm_num)
  have hmargin : B ≤ 3/4-δ := by
    have hs : δ ≤ (3/4-B)/2 := min_le_left ..
    linarith
  have hdy (X : ℕ) :
      (Ioc (X / 2) X).filter (fun n : ℕ => Even n ∧ ∀ q ∈ n.primeFactors,
        (q : ℝ) ^ (2 : ℕ) ≤ (Real.log (X : ℝ)) ^ (3 : ℕ)) = dyadic X := by
    ext n
    simp [dyadic, Smooth]
  unfold FrozenGoal
  dsimp only
  simp_rw [hdy]
  refine ⟨C, δ, hC, hδ, hδ', max 4 X₁, le_max_left .., ?_⟩
  intro X hX
  have hx : (1 : ℝ) ≤ X := by exact_mod_cast (show 1 ≤ X by omega)
  exact (h₁ X (by omega)).trans (mul_le_mul_of_nonneg_left
    (Real.rpow_le_rpow_of_exponent_le hx hmargin) hC.le)

end GoldbachResearch.SmoothEnergy
