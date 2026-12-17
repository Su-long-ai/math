module

public import GoldbachResearch.SmoothEnergy.Definitions
public import Mathlib.NumberTheory.ArithmeticFunction.Misc
public import Mathlib.Algebra.Order.Field.GeomSum
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity

public section

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

private lemma succ_le_two_pow (a : ℕ) : (a : ℝ) + 1 ≤ 2 ^ a := by
  induction a with
  | zero => norm_num
  | succ a ih =>
    rw [Nat.cast_succ, pow_succ]
    linarith

private lemma divisor_local_small (s : ℝ) (hs : 0 < s) (p a : ℕ) (hp : 2 ≤ p) :
    (a : ℝ) + 1 ≤ (1 - (2 : ℝ) ^ (-s))⁻¹ * ((p : ℝ) ^ s) ^ a := by
  let t : ℝ := (p : ℝ) ^ (-s)
  have hp0 : 0 < (p : ℝ) := by exact_mod_cast (show 0 < p by omega)
  have ht0 : 0 < t := Real.rpow_pos_of_pos hp0 _
  have ht : t < 1 := Real.rpow_lt_one_of_one_lt_of_neg
    (by exact_mod_cast (show 1 < p by omega)) (neg_neg_of_pos hs)
  have ht2 : t ≤ (2 : ℝ) ^ (-s) :=
    Real.rpow_le_rpow_of_nonpos (by norm_num) (by exact_mod_cast hp) (neg_nonpos.mpr hs.le)
  have h2lt : (2 : ℝ) ^ (-s) < 1 :=
    Real.rpow_lt_one_of_one_lt_of_neg (by norm_num) (neg_neg_of_pos hs)
  have hsum : ((a : ℝ) + 1) * t ^ a ≤ (1 - (2 : ℝ) ^ (-s))⁻¹ := calc
    _ = ∑ _j ∈ range (a+1), t ^ a := by simp [add_mul]
    _ ≤ ∑ j ∈ range (a+1), t ^ j := by
      apply sum_le_sum
      intro j hj
      exact pow_le_pow_of_le_one ht0.le ht.le (by simpa using Nat.le_of_lt_succ (mem_range.mp hj))
    _ ≤ (1 - t)⁻¹ := by
      simpa [Nat.Ico_zero_eq_range, one_div] using
        (geom_sum_Ico_le_of_lt_one (m := 0) (n := a + 1) ht0.le ht)
    _ ≤ _ := (inv_le_inv₀ (sub_pos.mpr ht) (sub_pos.mpr h2lt)).mpr (by linarith)
  have hcancel : t ^ a * ((p : ℝ) ^ s) ^ a = 1 := by
    rw [← mul_pow, ← Real.rpow_add hp0, neg_add_cancel, Real.rpow_zero, one_pow]
  calc
    _ = (((a : ℝ) + 1) * t ^ a) * ((p : ℝ) ^ s) ^ a := by rw [mul_assoc, hcancel, mul_one]
    _ ≤ _ := mul_le_mul_of_nonneg_right hsum (by positivity)

private lemma one_le_divisor_constant (s : ℝ) (hs : 0 < s) :
    1 ≤ (1 - (2 : ℝ) ^ (-s))⁻¹ := by
  have hp : 0 < (2 : ℝ) ^ (-s) := by positivity
  have ht : (2 : ℝ) ^ (-s) < 1 :=
    Real.rpow_lt_one_of_one_lt_of_neg (by norm_num) (neg_neg_of_pos hs)
  simpa using (inv_le_inv₀ (show (0 : ℝ) < 1 by norm_num) (sub_pos.mpr ht)).mpr
    (show 1 - (2 : ℝ) ^ (-s) ≤ 1 by linarith)

private lemma prod_cast_rpow (S : Finset ℕ) (f : ℕ → ℕ) (s : ℝ) :
    (∏ p ∈ S, (f p : ℝ) ^ s) = ((∏ p ∈ S, f p : ℕ) : ℝ) ^ s := by
  classical
  induction S using Finset.induction_on with
  | empty => simp
  | insert a S ha ih =>
    rw [prod_insert ha, prod_insert ha, Nat.cast_mul,
      Real.mul_rpow (Nat.cast_nonneg _) (Nat.cast_nonneg _), ih]

/-- The divisor count is uniformly subpower for all integers up to twice the height. -/
theorem card_divisors_subpower (ε : ℝ) (hε : 0 < ε) :
    ∃ X₀ : ℕ, ∀ X : ℕ, X₀ ≤ X → ∀ k : ℕ, k ≤ 2 * X →
      (k.divisors.card : ℝ) ≤ (X : ℝ) ^ ε := by
  classical
  let s : ℝ := ε / 2
  have hs : 0 < s := by dsimp [s]; positivity
  obtain ⟨Y, hY⟩ := exists_nat_ge ((2 : ℝ) ^ s⁻¹)
  have hYpow : (2 : ℝ) ≤ (Y : ℝ) ^ s := by
    calc
      _ = ((2 : ℝ) ^ s⁻¹) ^ s := by rw [← Real.rpow_mul (by norm_num), inv_mul_cancel₀ hs.ne', Real.rpow_one]
      _ ≤ _ := Real.rpow_le_rpow (by positivity) hY hs.le
  let C : ℝ := (1 - (2 : ℝ) ^ (-s))⁻¹
  have hC : 1 ≤ C := one_le_divisor_constant s hs
  obtain ⟨X₀, hX₀⟩ := exists_nat_ge ((C ^ (Y+1) * (2 : ℝ) ^ s) ^ s⁻¹)
  refine ⟨max 1 X₀, ?_⟩
  intro X hX k hk
  have hX1 : 1 ≤ X := (le_max_left ..).trans hX
  have hXpos : (0 : ℝ) < X := by exact_mod_cast (show 0 < X by omega)
  have hCpos : 0 < C := by linarith
  have hAbsorb : C ^ (Y+1) * (2 : ℝ) ^ s ≤ (X : ℝ) ^ s := by
    have hBase : 0 < C ^ (Y+1) * (2 : ℝ) ^ s := by positivity
    calc
      _ = ((C ^ (Y+1) * (2 : ℝ) ^ s) ^ s⁻¹) ^ s := by
        rw [← Real.rpow_mul hBase.le, inv_mul_cancel₀ hs.ne', Real.rpow_one]
      _ ≤ _ := Real.rpow_le_rpow (by positivity) (hX₀.trans (by
        exact_mod_cast ((le_max_right 1 X₀).trans hX))) hs.le
  by_cases hk0 : k = 0
  · simp [hk0]; positivity
  let B : ℕ → ℝ := fun p => if p ≤ Y then C else 1
  have hlocal (p : ℕ) (hp : p ∈ k.primeFactors) :
      (k.factorization p : ℝ) + 1 ≤ B p * ((p : ℝ) ^ s) ^ k.factorization p := by
    have hp2 := (Nat.prime_of_mem_primeFactors hp).two_le
    by_cases hpy : p ≤ Y
    · simp only [B, ite_eq_left hpy]
      exact divisor_local_small s hs p (k.factorization p) hp2
    · simp only [B, ite_eq_right hpy, one_mul]
      refine (succ_le_two_pow _).trans (pow_le_pow_left₀ (by norm_num) ?_ _)
      exact hYpow.trans (Real.rpow_le_rpow (Nat.cast_nonneg _) (by
        exact_mod_cast (Nat.le_of_lt (Nat.lt_of_not_ge hpy))) hs.le)
  have hBprod : (∏ p ∈ k.primeFactors, B p) ≤ C ^ (Y+1) := by
    rw [show (∏ p ∈ k.primeFactors, B p) = ∏ p ∈ k.primeFactors.filter (· ≤ Y), C by
      unfold B
      rw [Finset.prod_filter]]
    simp only [Finset.prod_const]
    apply pow_le_pow_right₀ hC
    rw [← card_range (Y + 1)]
    exact card_le_card (fun p hp => mem_range.mpr (Nat.lt_succ_of_le (mem_filter.mp hp).2))
  have hP : (∏ p ∈ k.primeFactors, ((p : ℝ) ^ s) ^ k.factorization p) = (k : ℝ) ^ s := by
    calc
      _ = ∏ p ∈ k.primeFactors, ((p ^ k.factorization p : ℕ) : ℝ) ^ s := by
        apply prod_congr rfl
        intro p _
        rw [Nat.cast_pow, ← Real.rpow_mul_natCast (Nat.cast_nonneg p),
          ← Real.rpow_natCast_mul (Nat.cast_nonneg p), mul_comm]
      _ = _ := by
        rw [prod_cast_rpow, ← Nat.prod_primeFactors_pow_factorization hk0]
  calc
    (k.divisors.card : ℝ) = ∏ p ∈ k.primeFactors, ((k.factorization p : ℝ) + 1) := by
      rw [Nat.card_divisors hk0, Nat.cast_prod]
      simp only [Nat.cast_add, Nat.cast_one]
    _ ≤ ∏ p ∈ k.primeFactors, B p * ((p : ℝ) ^ s) ^ k.factorization p :=
      prod_le_prod₀ (fun _ _ => by positivity) hlocal
    _ ≤ C ^ (Y+1) * (k : ℝ) ^ s := by
      rw [prod_mul_distrib, hP]
      exact mul_le_mul_of_nonneg_right hBprod (by positivity)
    _ ≤ C ^ (Y+1) * (((2 : ℕ) * X : ℕ) : ℝ) ^ s :=
      mul_le_mul_of_nonneg_left
        (Real.rpow_le_rpow (Nat.cast_nonneg _) (by exact_mod_cast hk) hs.le) (by positivity)
    _ = (C ^ (Y+1) * (2 : ℝ) ^ s) * (X : ℝ) ^ s := by
      rw [Nat.cast_mul, Real.mul_rpow (by positivity) (Nat.cast_nonneg _), Nat.cast_ofNat, mul_assoc]
    _ ≤ (X : ℝ) ^ ε := by
      rw [show ε = s + s by dsimp [s]; ring, Real.rpow_add hXpos]
      exact mul_le_mul_of_nonneg_right hAbsorb (by positivity)

end GoldbachResearch.SmoothEnergy
