module

public import GoldbachResearch.SmoothEnergy.Difference
public import GoldbachResearch.SmoothEnergy.Dilation
public import GoldbachResearch.SmoothEnergy.Primitive
public import GoldbachResearch.SmoothEnergy.Rankin

@[expose] public section

/-!
A sufficient primitive positive-gap estimate for S01.

The finite inequality below is unconditional. The last theorem is a
reduction: its primitive-energy hypothesis is still an open estimate.
-/

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

/-- Literal statement of L-goldbach-polylog-friable-dyadic-additive-energy
from the public task API, 17 December 2026. This proposition is defined here, not assumed. -/
def FrozenGoal : Prop := by
  classical
  exact
    let F : ℕ → Finset ℕ := fun X =>
      (Finset.Ioc (X / 2) X).filter (fun n : ℕ =>
        Even n ∧ ∀ q ∈ n.primeFactors,
          (q : ℝ) ^ (2 : ℕ) ≤ (Real.log (X : ℝ)) ^ (3 : ℕ))
    let rep : ℕ → ℕ → ℕ := fun X k =>
      (((F X).product (F X)).filter (fun ab => ab.1 + ab.2 = k)).card
    let E : ℕ → ℕ := fun X =>
      ∑ k ∈ Finset.range (2 * X + 1), (rep X k) ^ (2 : ℕ)
    ∃ C δ : ℝ, 0 < C ∧ 0 < δ ∧ δ < (1 / 12 : ℝ) ∧
      ∃ X₀ : ℕ, 4 ≤ X₀ ∧ ∀ X : ℕ, X₀ ≤ X →
        (E X : ℝ) ≤ C * Real.rpow (X : ℝ) ((3 / 4 : ℝ) - δ)

private theorem gap_sum_le {X : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X)
    {s : ℝ} (hs : 0 ≤ s) :
    (∑ k ∈ Ioc 0 X, ((gapRep A k : ℝ) * (X : ℝ) ^ (-s)) ^ 2) ≤
      (mass X s) ^ 2 * primitiveEnergy X s := by
  refine le_trans ?_ (sum_dilates_sq_le X (stock X)
    (fun _ hg => (mem_stock.mp hg).1.1) (fun g => (g : ℝ) ^ (-s))
    (fun _ _ => by positivity) (primitiveGap X s))
  exact sum_le_sum fun k _ => pow_le_pow_left₀ (by positivity) (gapRep_weighted_le hA hs k) _

/-- All pairs, including those with a nontrivial common factor, are covered.
There is no divisor-function loss and the cutoff does not move. -/
theorem energy_le_primitive {X : ℕ} (hX : 0 < X) {A : Finset ℕ}
    (hA : A ⊆ stock X) {s : ℝ} (hs : 0 ≤ s) :
    (energy X A : ℝ) ≤ (X : ℝ) ^ (2*s) * (mass X s) ^ 2 *
      (1 + 2 * primitiveEnergy X s) := by
  have hx : (0 : ℝ) < X := by exact_mod_cast hX
  have hcard := pow_le_pow_left₀ (by positivity) (card_mul_weight_le_mass hA hs) 2
  have hgap := gap_sum_le hA hs
  have hscale : (energy X A : ℝ) * ((X : ℝ) ^ (-s)) ^ 2 ≤
      (mass X s) ^ 2 * (1 + 2 * primitiveEnergy X s) := by
    rw [energy_eq_gap X A (fun _ hn => (mem_stock.mp (hA hn)).1.2)]
    push_cast
    simp_rw [mul_pow, ← sum_mul] at hgap
    rw [mul_pow] at hcard
    nlinarith only [hgap, hcard]
  have hone : (X : ℝ) ^ (2*s) * ((X : ℝ) ^ (-s)) ^ 2 = 1 := by
    rw [sq, ← Real.rpow_add hx, ← Real.rpow_add hx]
    ring_nf
    exact Real.rpow_zero _
  calc
    _ = (X : ℝ) ^ (2*s) * ((energy X A : ℝ) * ((X : ℝ) ^ (-s)) ^ 2) := by
      rw [mul_left_comm, hone, mul_one]
    _ ≤ _ := by
      rw [mul_assoc ((X : ℝ) ^ (2*s)) ((mass X s) ^ 2)]
      exact mul_le_mul_of_nonneg_left hscale (by positivity)

/-- A strict power bound on the primitive positive-gap norm suffices.
This theorem does not prove its last hypothesis. -/
theorem of_primitive_bound (s θ K : ℝ) (hs : 1 / 3 < s) (hθ : 0 ≤ θ)
    (hmargin : 2*s + θ < 3 / 4) (hK : 0 < K)
    (hb : ∃ X₁ : ℕ, ∀ X : ℕ, X₁ ≤ X →
      primitiveEnergy X s ≤ K * (X : ℝ) ^ θ) : FrozenGoal := by
  classical
  let ε : ℝ := (3/4 - (2*s + θ)) / 4
  have he : 0 < ε := by unfold ε; linarith
  obtain ⟨X₁, h₁⟩ := hb
  obtain ⟨X₂, h₂⟩ := mass_subpower s hs (by linarith) ε he
  have hdy (X : ℕ) :
      (Ioc (X / 2) X).filter (fun n : ℕ => Even n ∧ ∀ q ∈ n.primeFactors,
        (q : ℝ) ^ (2 : ℕ) ≤ (Real.log (X : ℝ)) ^ (3 : ℕ)) = dyadic X := by
    ext n
    simp [dyadic, Smooth]
  unfold FrozenGoal
  dsimp only
  simp_rw [hdy]
  change ∃ C δ : ℝ, 0 < C ∧ 0 < δ ∧ δ < (1 / 12 : ℝ) ∧
    ∃ X₀ : ℕ, 4 ≤ X₀ ∧ ∀ X : ℕ, X₀ ≤ X →
      (energy X (dyadic X) : ℝ) ≤ C * (X : ℝ) ^ ((3 / 4 : ℝ) - δ)
  refine ⟨1 + 2*K, 2*ε, by positivity, by positivity, ?_,
    max 4 (max X₁ X₂), le_max_left _ _, ?_⟩
  · unfold ε
    linarith
  intro X hX
  have hx : 0 < X := by omega
  have hxr : (0 : ℝ) < X := by exact_mod_cast hx
  have hpow : (1 : ℝ) ≤ (X : ℝ) ^ θ :=
    Real.one_le_rpow (by exact_mod_cast (show 1 ≤ X by omega)) hθ
  have hgap : 1 + 2 * primitiveEnergy X s ≤ (1 + 2*K) * (X : ℝ) ^ θ := by
    nlinarith only [hpow, h₁ X (by omega)]
  have hm := pow_le_pow_left₀ (mass_nonneg X s) (h₂ X (by omega)) 2
  have hp := primitiveEnergy_nonneg X s
  calc
    _ ≤ _ := energy_le_primitive hx (dyadic_subset_stock X) (show 0 ≤ s by linarith)
    _ ≤ (X : ℝ) ^ (2*s) * ((X : ℝ) ^ ε) ^ 2 * ((1 + 2*K) * (X : ℝ) ^ θ) :=
      mul_le_mul (mul_le_mul_of_nonneg_left hm (by positivity)) hgap (by positivity)
        (by positivity)
    _ = (1 + 2*K) * (X : ℝ) ^ (3/4 - 2*ε) := by
      rw [show (3/4 - 2*ε : ℝ) = 2*s + (ε + ε) + θ by unfold ε; ring,
        Real.rpow_add hxr, Real.rpow_add hxr, Real.rpow_add hxr]
      ring

end GoldbachResearch.SmoothEnergy
