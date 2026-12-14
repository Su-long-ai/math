module

public import GoldbachResearch.Lang.DenseColumns

/-!
The ideal after a field extension really is the extension of the original
ideal, not just a prime ideal that happens to contain that extension.
-/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

variable {σ K L ι : Type*} [Field K] [Field L] [Algebra K L]

/-- Split coefficients in an arbitrary basis; a finite set of coordinates
suffices even when the extension is infinite. -/
private theorem split_polynomial (b : Module.Basis ι K L) (p : MvPolynomial σ L) :
    ∃ (q : ι → MvPolynomial σ K) (s : Finset ι),
      (∀ i (z : σ → K), eval z (q i) =
        b.coord i (eval (fun j => algebraMap K L (z j)) p)) ∧
      ∀ t : Finset ι, s ⊆ t →
        p = ∑ i ∈ t, C (b i) * MvPolynomial.map (algebraMap K L) (q i) := by
  classical
  induction p using MvPolynomial.induction_on with
  | C a =>
    refine ⟨fun i => C (b.coord i a), (b.repr a).support, ?_, ?_⟩
    · intro i z
      rw [eval_C, eval_C]
    · intro t ht
      have h : (∑ i ∈ t, b.repr a i • b i) = a := by
        rw [← Finset.sum_subset ht]
        · simpa only [Finsupp.linearCombination_apply, Finsupp.sum] using
            b.linearCombination_repr a
        · intro i _ hi
          rw [Finsupp.notMem_support_iff.mp hi, zero_smul]
      calc
        C a = C (∑ i ∈ t, b.repr a i • b i) := congrArg C h.symm
        _ = _ := by
          rw [map_sum]
          apply Finset.sum_congr rfl
          intro i _
          rw [Algebra.smul_def, map_mul, map_C, mul_comm]
          rfl
  | add p r hp hr =>
    obtain ⟨q, s, hz, hq⟩ := hp
    obtain ⟨q', s', hz', hq'⟩ := hr
    refine ⟨fun i => q i + q' i, s ∪ s', ?_, ?_⟩
    · intro i z
      simp only [map_add, hz, hz']
    · intro t ht
      simp only [map_add, mul_add, Finset.sum_add_distrib]
      exact congrArg₂ (· + ·) (hq t ((Finset.subset_union_left).trans ht))
        (hq' t ((Finset.subset_union_right).trans ht))
  | mul_X p j hp =>
    obtain ⟨q, s, hz, hq⟩ := hp
    refine ⟨fun i => q i * X j, s, ?_, ?_⟩
    · intro i z
      rw [map_mul, map_mul, eval_X, eval_X, hz, mul_comm _ (algebraMap K L (z j)),
        ← Algebra.smul_def, map_smul, smul_eq_mul, mul_comm]
    · intro t ht
      rw [hq t ht, Finset.sum_mul]
      simp only [map_mul, map_X, mul_assoc]

theorem vanishing_base_change (a : ι → σ → K) (S : Set ι)
    (L : Type*) [Field L] [Algebra K L] :
    Ideal.map (MvPolynomial.map (algebraMap K L)) (vanishingIdeal K (a '' S)) =
      vanishingIdeal L ((fun i j => algebraMap K L (a i j)) '' S) := by
  classical
  apply le_antisymm
  · apply Ideal.map_le_iff_le_comap.mpr
    intro p hp
    apply (mem_seq_vanishingIdeal (fun i j => algebraMap K L (a i j)) S _).mpr
    intro i hi
    change eval ((algebraMap K L) ∘ a i) (MvPolynomial.map (algebraMap K L) p) = 0
    rw [eval_map, ← eval₂_comp, (mem_seq_vanishingIdeal a S p).mp hp i hi, map_zero]
  · intro p hp
    let b := Module.Free.chooseBasis K L
    obtain ⟨q, s, hz, hq⟩ := split_polynomial b p
    rw [hq s (Finset.Subset.refl _)]
    apply Submodule.sum_mem
    intro i _
    apply Ideal.mul_mem_left
    apply Ideal.mem_map_of_mem
    rw [mem_seq_vanishingIdeal]
    intro j hj
    rw [hz, (mem_seq_vanishingIdeal _ S p).mp hp j hj, map_zero]

/-- A strict chain of prime ideals after *every* field extension. -/
theorem DenseColumns.geometric {a : ℕ → σ → K} {S : Set ℕ}
    (h : DenseColumns a S) (hinj : Function.Injective a) (hS : S.Infinite)
    (L : Type*) [Field L] [Algebra K L] :
    let J := Ideal.map (MvPolynomial.map (algebraMap K L)) (vanishingIdeal K (a '' S))
    J.IsPrime ∧ ∃ x : σ → L, J < vanishingIdeal L {x} := by
  dsimp only
  rw [vanishing_base_change]
  refine ⟨(h.extend L).prime hS, vanishing_strictly_below_point ?_ hS⟩
  intro i j he
  apply hinj
  funext t
  exact (algebraMap K L).injective (congrFun he t)

#print axioms vanishing_base_change
#print axioms DenseColumns.geometric

end GoldbachResearch.Lang
