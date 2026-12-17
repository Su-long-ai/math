module

public import GoldbachResearch.SmoothEnergy.Reduction

@[expose] public section

/-!
Only the primitive positive gaps of large *ordinary* multiplicity are
needed in the weighted estimate. The bound on the omitted terms is
unconditional. The surviving tail is not estimated here.
-/

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

def primitivePairs (X k : ℕ) : Finset (ℕ × ℕ) :=
  (gapPairs (stock X) k).filter (fun ab => Nat.Coprime ab.1 ab.2)

def tailEnergy (X : ℕ) (s B : ℝ) : ℝ :=
  ∑ k ∈ (Ioc 0 X).filter (fun k => B < ((primitivePairs X k).card : ℝ)),
    (primitiveGap X s k) ^ 2

private def massPair (s : ℝ) (ab : ℕ × ℕ) : ℝ :=
  (ab.1 : ℝ) ^ (-s) * (ab.2 : ℝ) ^ (-s)

private theorem primitiveGap_sq_le (X k : ℕ) (s : ℝ) :
    primitiveGap X s k ^ 2 ≤ ((primitivePairs X k).card : ℝ) *
      ∑ ab ∈ primitivePairs X k, massPair s ab := by
  let A := primitivePairs X k
  let w := fun ab : ℕ × ℕ => (ab.1 : ℝ) ^ (-(s / 2)) * (ab.2 : ℝ) ^ (-(s / 2))
  have hsq : ∀ ab ∈ A, w ab ^ 2 ≤ 1 * massPair s ab := by
    intro ab hab
    have hh := mem_product.mp (mem_filter.mp (mem_filter.mp hab).1).1
    have ha : (0 : ℝ) < ab.1 := by exact_mod_cast (mem_stock.mp hh.1).1.1
    have hb : (0 : ℝ) < ab.2 := by exact_mod_cast (mem_stock.mp hh.2).1.1
    unfold w massPair
    rw [one_mul, mul_pow, sq, sq, ← Real.rpow_add ha, ← Real.rpow_add hb,
      show -(s/2) + -(s/2) = -s by ring]
  have hc := sum_sq_le_sum_mul_sum_of_sq_le_mul A (r := w) (f := fun _ => 1)
    (g := massPair s) (by intros; norm_num) (by intros; unfold massPair; positivity) hsq
  simpa [A, primitivePairs, primitiveGap, w] using hc

private theorem sum_primitive_pair_mass_le (X : ℕ) (s : ℝ) (K : Finset ℕ) :
    (∑ k ∈ K, ∑ ab ∈ primitivePairs X k, massPair s ab) ≤ (mass X s) ^ 2 := by
  let A := (stock X).product (stock X)
  let d := fun ab : ℕ × ℕ => ab.1 - ab.2
  have hsub (k : ℕ) : primitivePairs X k ⊆ A.filter (fun ab => d ab = k) := by
    intro ab hab
    obtain ⟨hmem, hgap⟩ := mem_filter.mp (mem_filter.mp hab).1
    exact mem_filter.mpr ⟨hmem, by simp [d, hgap]⟩
  calc
    _ ≤ ∑ k ∈ K, ∑ ab ∈ A.filter (fun ab => d ab = k), massPair s ab := by
      exact sum_le_sum fun k _ => sum_le_sum_of_subset_of_nonneg (hsub k)
        (by intros; unfold massPair; positivity)
    _ = ∑ ab ∈ A.filter (fun ab => d ab ∈ K), massPair s ab := by
      rw [sum_fiberwise_eq_sum_filter]
    _ ≤ ∑ ab ∈ A, massPair s ab :=
      sum_le_sum_of_subset_of_nonneg (filter_subset _ _)
        (by intros; unfold massPair; positivity)
    _ = (mass X s) ^ 2 := by
      simp only [A, massPair, mass, product_eq_sprod, sum_product, ← mul_sum, ← sum_mul, sq]

/-- All primitive rows with at most B pairs cost just B times the squared mass. -/
theorem primitiveEnergy_le_tail (X : ℕ) (s B : ℝ) (hB : 0 ≤ B) :
    primitiveEnergy X s ≤ B * (mass X s) ^ 2 + tailEnergy X s B := by
  let high := fun k => B < ((primitivePairs X k).card : ℝ)
  let K := (Ioc 0 X).filter (fun k => ¬ high k)
  have hlow : (∑ k ∈ K, primitiveGap X s k ^ 2) ≤ B * (mass X s) ^ 2 := by
    calc
      _ ≤ ∑ k ∈ K, B * ∑ ab ∈ primitivePairs X k, massPair s ab := by
        apply sum_le_sum
        intro k hk
        exact (primitiveGap_sq_le X k s).trans (mul_le_mul_of_nonneg_right
          (not_lt.mp (mem_filter.mp hk).2)
          (sum_nonneg fun _ _ => by unfold massPair; positivity))
      _ ≤ _ := by
        rw [← mul_sum]
        exact mul_le_mul_of_nonneg_left (sum_primitive_pair_mass_le X s K) hB
  unfold primitiveEnergy
  rw [← sum_filter_add_sum_filter_not (Ioc 0 X) high (fun k => primitiveGap X s k ^ 2),
    add_comm]
  exact add_le_add_left hlow _

/-- It is enough to bound the tail only at gaps with more than X^θ pairs. -/
theorem of_tail_bound (s θ K : ℝ) (hs : 1/3 < s) (hθ : 0 ≤ θ)
    (hmargin : 2*s + θ < 3/4) (hK : 0 < K)
    (hb : ∃ X₁ : ℕ, ∀ X : ℕ, X₁ ≤ X →
      tailEnergy X s ((X : ℝ) ^ θ) ≤ K * (X : ℝ) ^ θ) : FrozenGoal := by
  let ε : ℝ := (3/4 - (2*s + θ))/4
  have he : 0 < ε := by unfold ε; linarith
  obtain ⟨X₁, h₁⟩ := hb
  obtain ⟨X₂, h₂⟩ := mass_subpower s hs (by linarith) ε he
  apply of_primitive_bound s (θ + (ε + ε)) (1 + K) hs (by positivity)
    (by unfold ε; linarith) (by positivity)
  refine ⟨max 1 (max X₁ X₂), ?_⟩
  intro X hX
  have hx : (1 : ℝ) ≤ X := by exact_mod_cast (show 1 ≤ X by omega)
  have hxp : (0 : ℝ) < X := by linarith
  have hmono : (X : ℝ) ^ θ ≤ (X : ℝ) ^ (θ + (ε + ε)) :=
    Real.rpow_le_rpow_of_exponent_le hx (by linarith)
  have hm := pow_le_pow_left₀ (mass_nonneg X s) (h₂ X (by omega)) 2
  calc
    _ ≤ _ := primitiveEnergy_le_tail X s ((X : ℝ) ^ θ) (by positivity)
    _ ≤ (X : ℝ) ^ θ * ((X : ℝ) ^ ε) ^ 2 +
        K * (X : ℝ) ^ (θ + (ε + ε)) :=
      add_le_add (mul_le_mul_of_nonneg_left hm (by positivity))
        ((h₁ X (by omega)).trans (mul_le_mul_of_nonneg_left hmono hK.le))
    _ = _ := by rw [Real.rpow_add hxp, Real.rpow_add hxp]; ring

/-- A stronger but entirely unweighted sufficient condition. Here the roots
may be odd, and only coprime pairs in the full stock are counted. -/
theorem of_primitive_count (θ : ℝ) (hθ : 0 ≤ θ) (hθ' : θ < 1/12)
    (hb : ∃ X₁ : ℕ, ∀ X : ℕ, X₁ ≤ X → ∀ k ∈ Ioc 0 X,
      ((primitivePairs X k).card : ℝ) ≤ (X : ℝ) ^ θ) : FrozenGoal := by
  obtain ⟨X₁, h₁⟩ := hb
  let s : ℝ := 1/3 + (1/12 - θ)/4
  apply of_tail_bound s θ 1 (by unfold s; linarith) hθ (by unfold s; linarith)
    (by norm_num)
  refine ⟨X₁, ?_⟩
  intro X hX
  have hempty : (Ioc 0 X).filter
      (fun k => (X : ℝ) ^ θ < ((primitivePairs X k).card : ℝ)) = ∅ := by
    apply eq_empty_iff_forall_notMem.mpr
    intro k hk
    exact (not_lt_of_ge (h₁ X hX k (mem_filter.mp hk).1)) (mem_filter.mp hk).2
  unfold tailEnergy
  rw [hempty, sum_empty]
  positivity

end GoldbachResearch.SmoothEnergy
