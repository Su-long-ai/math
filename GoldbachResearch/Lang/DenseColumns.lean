module

public import GoldbachResearch.Lang.Projection

/-! Choosing an infinite irreducible piece without losing the original columns. -/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

variable {K σ : Type*} [Field K]

theorem mem_seq_vanishingIdeal {ι : Type*} (a : ι → σ → K) (S : Set ι) (p : MvPolynomial σ K) :
    p ∈ vanishingIdeal K (a '' S) ↔ ∀ i ∈ S, eval (a i) p = 0 := by
  rw [mem_vanishingIdeal_iff]
  constructor
  · intro h i hi
    simpa only [aeval_eq_eval] using (h (a i) ⟨i, hi, rfl⟩)
  · intro h x hx
    obtain ⟨i, hi, rfl⟩ := hx
    simpa only [aeval_eq_eval] using (h i hi)

/-- Either a polynomial vanishes identically along the chosen columns
or the set of its zeros among them is finite. -/
def DenseColumns (a : ℕ → σ → K) (S : Set ℕ) : Prop :=
  ∀ p : MvPolynomial σ K, (∀ i ∈ S, eval (a i) p = 0) ∨
    {i ∈ S | eval (a i) p = 0}.Finite

theorem exists_dense_columns [Finite σ] (a : ℕ → σ → K) :
    ∃ S : Set ℕ, S.Infinite ∧ DenseColumns a S := by
  classical
  let I : Set ℕ → Ideal (MvPolynomial σ K) := fun S => vanishingIdeal K (a '' S)
  have hI (S : Set ℕ) (p : MvPolynomial σ K) : p ∈ I S ↔
      ∀ i ∈ S, eval (a i) p = 0 := mem_seq_vanishingIdeal a S p
  let F : Set (Ideal (MvPolynomial σ K)) :=
    {J | ∃ S : Set ℕ, S.Infinite ∧ J = I S}
  have hF : F.Nonempty := ⟨I Set.univ, Set.univ, Set.infinite_univ, rfl⟩
  have hNoeth : IsNoetherian (MvPolynomial σ K) (MvPolynomial σ K) := inferInstance
  obtain ⟨J, hJF, hmax⟩ := (set_has_maximal_iff_noetherian.mpr hNoeth) F hF
  change ∃ S : Set ℕ, S.Infinite ∧ J = I S at hJF
  obtain ⟨S, hS, rfl⟩ := hJF
  refine ⟨S, hS, ?_⟩
  intro p
  by_cases hp : p ∈ I S
  · exact Or.inl ((hI S p).mp hp)
  · right
    by_contra hfin
    let T : Set ℕ := {i ∈ S | eval (a i) p = 0}
    have hT : T.Infinite := hfin
    have hle : I S ≤ I T := by
      intro q hq
      apply (hI T q).mpr
      intro i hi
      exact (hI S q).mp hq i hi.1
    have hpT : p ∈ I T := (hI T p).mpr (fun _ hi => hi.2)
    exact hmax (I T) ⟨T, hT, rfl⟩
      (lt_of_le_not_ge hle (fun hrev => hp (hrev hpT)))

theorem DenseColumns.prime {a : ℕ → σ → K} {S : Set ℕ} (h : DenseColumns a S)
    (hS : S.Infinite) : (vanishingIdeal K (a '' S)).IsPrime := by
  rw [Ideal.isPrime_iff]
  constructor
  · intro ht
    obtain ⟨i, hi⟩ := hS.nonempty
    have h1 : (1 : MvPolynomial σ K) ∈ vanishingIdeal K (a '' S) := by simp [ht]
    have he := (mem_seq_vanishingIdeal a S 1).mp h1 i hi
    simp at he
  · intro p q hpq
    by_contra hn
    have hp : p ∉ vanishingIdeal K (a '' S) := fun h => hn (Or.inl h)
    have hq : q ∉ vanishingIdeal K (a '' S) := fun h => hn (Or.inr h)
    have hfp := (h p).resolve_left (fun h => hp ((mem_seq_vanishingIdeal a S p).mpr h))
    have hfq := (h q).resolve_left (fun h => hq ((mem_seq_vanishingIdeal a S q).mpr h))
    apply hS
    refine (hfp.union hfq).subset ?_
    intro i hi
    have hz := (mem_seq_vanishingIdeal a S (p * q)).mp hpq i hi
    rw [map_mul] at hz
    rcases mul_eq_zero.mp hz with hz | hz
    · exact Or.inl ⟨hi, hz⟩
    · exact Or.inr ⟨hi, hz⟩

theorem DenseColumns.extend {a : ℕ → σ → K} {S : Set ℕ} (h : DenseColumns a S)
    (L : Type*) [Field L] [Algebra K L] :
    DenseColumns (fun i j => algebraMap K L (a i j)) S :=
  polynomial_dichotomy_extend a S h

/-- There is a strict larger proper point ideal, so the component has
positive dimension. Injectivity is essential for this last assertion. -/
theorem vanishing_strictly_below_point {a : ℕ → σ → K} {S : Set ℕ}
    (hinj : Function.Injective a) (hS : S.Infinite) :
    ∃ x : σ → K, vanishingIdeal K (a '' S) < vanishingIdeal K {x} := by
  classical
  obtain ⟨i, hi⟩ := hS.nonempty
  have hdiff : ∃ j ∈ S, j ≠ i := by
    by_contra! h
    exact hS ((Set.finite_singleton i).subset (fun j hj => h j hj))
  obtain ⟨j, hj, hji⟩ := hdiff
  have hd : a j ≠ a i := hinj.ne hji
  obtain ⟨k, hk⟩ := Function.ne_iff.mp hd
  refine ⟨a i, lt_of_le_not_ge (vanishingIdeal_anti_mono
    (Set.singleton_subset_iff.mpr (Set.mem_image_of_mem a hi))) ?_⟩
  intro hle
  let p : MvPolynomial σ K := X k - C (a i k)
  have hp : p ∈ vanishingIdeal K {a i} := by
    rw [mem_vanishingIdeal_singleton_iff]
    simp [p]
  have he := (mem_seq_vanishingIdeal a S p).mp (hle hp) j hj
  exact hk (by simpa [p, sub_eq_zero] using he)

#print axioms exists_dense_columns
#print axioms DenseColumns.prime
#print axioms vanishing_strictly_below_point

end GoldbachResearch.Lang
