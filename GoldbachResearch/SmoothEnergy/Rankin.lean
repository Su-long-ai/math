module

public import GoldbachResearch.SmoothEnergy.Definitions
public import Mathlib.Analysis.SpecialFunctions.Integrals.Basic
public import Mathlib.Analysis.SumIntegralComparisons
public import Mathlib.Algebra.Order.Field.GeomSum
public import Mathlib.Analysis.SpecialFunctions.Pow.Asymptotics
public import Mathlib.NumberTheory.ArithmeticFunction.Zeta
public import Mathlib.Data.Nat.Squarefree
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.NormNum
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Ring

public section

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset Filter MeasureTheory
open scoped Topology Interval

private def rankinPow (s : ℝ) (hs : 0 < s) : ArithmeticFunction ℝ :=
  ⟨fun n => (n : ℝ) ^ (-s), by simpa using (Real.zero_rpow (neg_ne_zero.mpr hs.ne'))⟩

private lemma rankinPow_mult (s : ℝ) (hs : 0 < s) : (rankinPow s hs).IsMultiplicative := by
  constructor
  · simp [rankinPow]
  · intro m n _
    change ((m * n : ℕ) : ℝ) ^ (-s) = (m : ℝ) ^ (-s) * (n : ℝ) ^ (-s)
    rw [Nat.cast_mul, Real.mul_rpow (Nat.cast_nonneg _) (Nat.cast_nonneg _)]

private lemma rankin_divisor_sum (n : ℕ) (hn : n ≠ 0) (s : ℝ) (hs : 0 < s) :
    (∑ d ∈ n.divisors, (d : ℝ) ^ (-s)) =
      ∏ p ∈ n.primeFactors, ∑ j ∈ range (n.factorization p + 1), ((p : ℝ) ^ (-s)) ^ j := by
  let f : ArithmeticFunction ℝ := (↑ArithmeticFunction.zeta : ArithmeticFunction ℝ) * rankinPow s hs
  have hf : f.IsMultiplicative :=
    ArithmeticFunction.isMultiplicative_zeta.natCast.mul (rankinPow_mult s hs)
  change (∑ d ∈ n.divisors, rankinPow s hs d) = _
  rw [← ArithmeticFunction.coe_zeta_mul_apply]
  change f n = _
  rw [ArithmeticFunction.IsMultiplicative.multiplicative_factorization f hf hn,
    Nat.prod_factorization_eq_prod_primeFactors]
  apply Finset.prod_congr rfl
  intro p hp
  have hprime : p.Prime := Nat.prime_of_mem_primeFactors hp
  dsimp only [f]
  rw [ArithmeticFunction.coe_zeta_mul_apply, Nat.sum_divisors_prime_pow hprime]
  apply Finset.sum_congr rfl
  intro j _
  change ((p ^ j : ℕ) : ℝ) ^ (-s) = ((p : ℝ) ^ (-s)) ^ j
  rw [Nat.cast_pow, ← Real.rpow_natCast_mul (Nat.cast_nonneg p),
    ← Real.rpow_mul_natCast (Nat.cast_nonneg p), mul_comm]

private lemma rankin_mass_le_euler (X Y : ℕ) (hX : 0 < X) (s : ℝ) (hs : 0 < s)
    (hcut : ∀ n ∈ stock X, ∀ p ∈ n.primeFactors, p ≤ Y) :
    mass X s ≤ ∏ p ∈ (Icc 1 Y).filter Nat.Prime, (1 - (p : ℝ) ^ (-s))⁻¹ := by
  classical
  let P : Finset ℕ := (Icc 1 Y).filter Nat.Prime
  let A : ℕ := ∏ p ∈ P, p
  have hpprime : ∀ p ∈ P, p.Prime := fun _ hp => (mem_filter.mp hp).2
  have hA : A ≠ 0 := Finset.prod_ne_zero_iff.mpr (fun p hp => (hpprime p hp).ne_zero)
  have hAP : A.primeFactors = P := Nat.primeFactors_prod hpprime
  have hAX : (A ^ X).primeFactors = P := by
    rw [Nat.primeFactors_pow _ hX.ne', hAP]
  have hsub : stock X ⊆ (A ^ X).divisors := by
    intro n hn
    have hn' : n ∈ Ioc 0 X := (mem_filter.mp hn).1
    have hnpos : 0 < n := (mem_Ioc.mp hn').1
    have hnle : n ≤ X := (mem_Ioc.mp hn').2
    have hh : n.primeFactors ⊆ A.primeFactors := by
      rw [hAP]
      intro p hp
      exact mem_filter.mpr ⟨mem_Icc.mpr ⟨(Nat.prime_of_mem_primeFactors hp).one_lt.le,
        hcut n hn p hp⟩, Nat.prime_of_mem_primeFactors hp⟩
    exact Nat.mem_divisors.mpr ⟨dvd_trans ((Nat.dvd_pow_self_iff hnpos.ne' hA).2 hh)
      (pow_dvd_pow A hnle), pow_ne_zero _ hA⟩
  calc
    mass X s ≤ ∑ d ∈ (A ^ X).divisors, (d : ℝ) ^ (-s) := by
      unfold mass
      exact Finset.sum_le_sum_of_subset_of_nonneg hsub
        (fun d _ _ => Real.rpow_nonneg (Nat.cast_nonneg d) _)
    _ = ∏ p ∈ P, ∑ j ∈ range ((A ^ X).factorization p + 1), ((p : ℝ) ^ (-s)) ^ j := by
      rw [rankin_divisor_sum _ (pow_ne_zero _ hA) s hs, hAX]
    _ ≤ ∏ p ∈ P, (1 - (p : ℝ) ^ (-s))⁻¹ := by
      apply Finset.prod_le_prod₀
      · intro p _
        exact Finset.sum_nonneg (fun j _ => pow_nonneg (Real.rpow_nonneg (Nat.cast_nonneg p) _) _)
      · intro p hp
        have hlt : (p : ℝ) ^ (-s) < 1 :=
          Real.rpow_lt_one_of_one_lt_of_neg (by exact_mod_cast (hpprime p hp).one_lt)
            (neg_neg_of_pos hs)
        have hn := geom_sum_Ico_le_of_lt_one
          (m := 0) (n := (A ^ X).factorization p + 1)
          (Real.rpow_nonneg (Nat.cast_nonneg p) (-s)) hlt
        simpa [Nat.Ico_zero_eq_range, one_div] using hn

private lemma rankin_integer_sum (Y : ℕ) (s : ℝ) (hs : 0 < s) (hs' : s < 1) :
    ∑ n ∈ Icc 1 Y, (n : ℝ) ^ (-s) ≤ (Y : ℝ) ^ (1 - s) / (1 - s) := by
  have hanti : AntitoneOn (fun x : ℝ => x ^ (-s)) (Set.Ioc 0 (0 + (Y : ℝ))) := by
    intro a ha b _ hab
    exact Real.rpow_le_rpow_of_nonpos ha.1 hab (neg_nonpos.mpr hs.le)
  have hint : IntegrableOn (fun x : ℝ => x ^ (-s)) (Set.Icc 0 (0 + (Y : ℝ))) := by
    have hi := intervalIntegral.intervalIntegrable_rpow'
      (a := (0 : ℝ)) (b := 0 + (Y : ℝ)) (r := -s) (by linarith)
    exact (intervalIntegrable_iff_integrableOn_Icc_of_le (by positivity : (0 : ℝ) ≤ 0 + (Y : ℝ))).mp hi
  have h := hanti.sum_le_integral_of_integrableOn hint
  simp only [zero_add] at h
  rw [integral_rpow (Or.inl (by linarith : -1 < -s)),
    show -s + 1 = 1 - s by ring, Real.zero_rpow (by linarith : 1 - s ≠ 0), sub_zero] at h
  rw [← Nat.Ico_zero_eq_range] at h
  have hshift : Icc 1 Y = Ico (0 + 1) (Y + 1) := by
    ext n
    simp only [mem_Icc, mem_Ico, zero_add, Nat.lt_succ_iff]
  rw [hshift, ← Finset.sum_Ico_add' (fun i : ℕ => (i : ℝ) ^ (-s)) 0 Y (c := 1)]
  exact h

private lemma rankin_euler_le_exp (Y : ℕ) (s : ℝ) (hs : 0 < s) (hs' : s < 1) :
    (∏ p ∈ (Icc 1 Y).filter Nat.Prime, (1 - (p : ℝ) ^ (-s))⁻¹) ≤
      Real.exp (((1 - (2 : ℝ) ^ (-s))⁻¹ / (1 - s)) * (Y : ℝ) ^ (1 - s)) := by
  classical
  let P : Finset ℕ := (Icc 1 Y).filter Nat.Prime
  let C : ℝ := (1 - (2 : ℝ) ^ (-s))⁻¹
  have h2lt : (2 : ℝ) ^ (-s) < 1 := Real.rpow_lt_one_of_one_lt_of_neg (by norm_num) (by linarith)
  have hC : 0 ≤ C := inv_nonneg.mpr (sub_nonneg.mpr h2lt.le)
  have hp2 : ∀ p ∈ P, (p : ℝ) ^ (-s) ≤ (2 : ℝ) ^ (-s) := by
    intro p hp
    exact Real.rpow_le_rpow_of_nonpos (by norm_num)
      (by exact_mod_cast (mem_filter.mp hp).2.two_le) (by linarith)
  have hpos : ∀ p ∈ P, 0 < (1 - (p : ℝ) ^ (-s))⁻¹ :=
    fun p hp => inv_pos.mpr (sub_pos.mpr ((hp2 p hp).trans_lt h2lt))
  change (∏ p ∈ P, (1 - (p : ℝ) ^ (-s))⁻¹) ≤
    Real.exp ((C / (1 - s)) * (Y : ℝ) ^ (1 - s))
  rw [← Real.log_le_iff_le_exp (Finset.prod_pos hpos), Real.log_prod (fun p hp => (hpos p hp).ne')]
  calc
    (∑ p ∈ P, Real.log ((1 - (p : ℝ) ^ (-s))⁻¹))
        ≤ ∑ p ∈ P, C * (p : ℝ) ^ (-s) := by
          apply Finset.sum_le_sum
          intro p hp
          let t : ℝ := (p : ℝ) ^ (-s)
          have ht : 0 ≤ t := Real.rpow_nonneg (Nat.cast_nonneg p) _
          have ht1 : 0 < 1 - t := sub_pos.mpr ((hp2 p hp).trans_lt h2lt)
          calc
            Real.log ((1 - t)⁻¹) ≤ (1 - t)⁻¹ - 1 := Real.log_le_sub_one_of_pos (hpos p hp)
            _ = t * (1 - t)⁻¹ := by field_simp; ring
            _ ≤ C * t := by
              rw [mul_comm C]
              exact mul_le_mul_of_nonneg_left ((inv_le_inv₀ ht1 (sub_pos.mpr h2lt)).mpr
                (by dsimp [t]; linarith [hp2 p hp])) ht
    _ ≤ ∑ p ∈ Icc 1 Y, C * (p : ℝ) ^ (-s) :=
      Finset.sum_le_sum_of_subset_of_nonneg (filter_subset _ _)
        (fun p _ _ => mul_nonneg hC (Real.rpow_nonneg (Nat.cast_nonneg p) _))
    _ ≤ (C / (1 - s)) * (Y : ℝ) ^ (1 - s) := by
      rw [← Finset.mul_sum, div_mul_eq_mul_div, mul_div_assoc]
      exact mul_le_mul_of_nonneg_left (rankin_integer_sum Y s hs hs') hC

/-- The frozen smooth stock has subpower weighted mass for every fixed (s>1/3). -/
theorem mass_subpower (s : ℝ) (hs : 1 / 3 < s) (hs' : s < 1)
    (ε : ℝ) (hε : 0 < ε) :
    ∃ X₀ : ℕ, ∀ X : ℕ, X₀ ≤ X → mass X s ≤ (X : ℝ) ^ ε := by
  classical
  let C : ℝ := (1 - (2 : ℝ) ^ (-s))⁻¹ / (1 - s)
  let a : ℝ := (3 / 2 : ℝ) * (1 - s)
  have hs0 : 0 < s := by linarith
  have ha : a < 1 := by dsimp [a]; linarith
  have hlim : Tendsto (fun x : ℝ => C * x ^ (a - 1)) atTop (𝓝 0) := by
    have h := (tendsto_rpow_neg_atTop (y := 1 - a) (by linarith)).const_mul C
    simpa only [neg_sub, mul_zero] using h
  have hnat : Tendsto (fun X : ℕ => Real.log (X : ℝ)) atTop atTop :=
    Real.tendsto_log_atTop.comp tendsto_natCast_atTop_atTop
  have hevent : ∀ᶠ X : ℕ in atTop, C * (Real.log (X : ℝ)) ^ (a - 1) < ε :=
    hnat.eventually (hlim.eventually (eventually_lt_nhds hε))
  obtain ⟨X₀, hX₀⟩ := eventually_atTop.mp hevent
  refine ⟨max 2 X₀, ?_⟩
  intro X hX
  have hX2 : 2 ≤ X := (le_max_left ..).trans hX
  have hXp : (0 : ℝ) < X := by exact_mod_cast (show 0 < X by omega)
  let L : ℝ := Real.log (X : ℝ)
  have hLp : 0 < L := Real.log_pos (by exact_mod_cast (show 1 < X by omega))
  let Y : ℕ := ⌊L ^ (3 / 2 : ℝ)⌋₊
  have hY : (Y : ℝ) ≤ L ^ (3 / 2 : ℝ) := Nat.floor_le (Real.rpow_nonneg hLp.le _)
  have hcut : ∀ n ∈ stock X, ∀ p ∈ n.primeFactors, p ≤ Y := by
    intro n hn p hp
    have hpprime := Nat.prime_of_mem_primeFactors hp
    obtain ⟨_, hsmooth⟩ := mem_filter.mp hn
    apply (Nat.le_floor_iff' hpprime.ne_zero).mpr
    have hsq : (p : ℝ) ^ (2 : ℕ) ≤ L ^ (3 : ℕ) := hsmooth p hp
    by_contra! hbad
    have hab := pow_lt_pow_left₀ hbad (Real.rpow_nonneg hLp.le _) (by decide : (2 : ℕ) ≠ 0)
    have hpow : (L ^ (3 / 2 : ℝ)) ^ (2 : ℕ) = L ^ (3 : ℕ) := by
      rw [← Real.rpow_mul_natCast hLp.le,
        show (3 / 2 : ℝ) * (2 : ℕ) = ((3 : ℕ) : ℝ) by norm_num,
        Real.rpow_natCast]
    rw [hpow] at hab
    exact (not_lt_of_ge hsq) hab
  calc
    mass X s ≤ ∏ p ∈ (Icc 1 Y).filter Nat.Prime, (1 - (p : ℝ) ^ (-s))⁻¹ :=
      rankin_mass_le_euler X Y (by omega) s hs0 hcut
    _ ≤ Real.exp (C * (Y : ℝ) ^ (1 - s)) := rankin_euler_le_exp Y s hs0 hs'
    _ ≤ Real.exp (C * L ^ a) := by
      apply Real.exp_le_exp.mpr
      rw [show a = (3 / 2 : ℝ) * (1 - s) from rfl, Real.rpow_mul hLp.le]
      apply mul_le_mul_of_nonneg_left (Real.rpow_le_rpow (Nat.cast_nonneg _) hY (by linarith))
      exact div_nonneg (inv_nonneg.mpr
        (sub_nonneg.mpr (Real.rpow_lt_one_of_one_lt_of_neg (by norm_num) (by linarith)).le))
        (by linarith)
    _ ≤ (X : ℝ) ^ ε := by
      rw [Real.rpow_def_of_pos hXp]
      apply Real.exp_le_exp.mpr
      change C * L ^ a ≤ L * ε
      have hsml : C * L ^ (a - 1) < ε := hX₀ X ((le_max_right ..).trans hX)
      rw [Real.rpow_sub hLp, Real.rpow_one, ← mul_div_assoc,
        div_lt_iff₀ hLp] at hsml
      linarith

end GoldbachResearch.SmoothEnergy
