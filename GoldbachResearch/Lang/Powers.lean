module

public import GoldbachResearch.Lang.BaseChange

/-! Density of rational tuples on finite Cartesian powers of the selected piece. -/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

private theorem eval_specialize_block {K ι σ : Type*} [Field K] [DecidableEq ι]
    (p : MvPolynomial (ι × σ) K) (a : ι → σ → K) (i : ι) (z : σ → K) :
    eval z (aeval (fun q : ι × σ => if q.1 = i then X q.2 else C (a q.1 q.2)) p) =
      eval (fun q : ι × σ => (if q.1 = i then z else a q.1) q.2) p := by
  let ψ : ι × σ → MvPolynomial σ K := fun q =>
    if q.1 = i then X q.2 else C (a q.1 q.2)
  let E : MvPolynomial σ K →ₐ[K] K := aeval z
  change E (aeval ψ p) = aeval (fun q : ι × σ => (if q.1 = i then z else a q.1) q.2) p
  rw [comp_aeval_apply]
  have h : (fun q : ι × σ => E (ψ q)) =
      (fun q : ι × σ => (if q.1 = i then z else a q.1) q.2) := by
    funext q
    by_cases hq : q.1 = i <;> simp [E, ψ, hq]
  rw [h]

/-- A polynomial vanishing on the product of S vanishes on the product
of its affine closure. No algebraic-closure hypothesis on the field is needed. -/
theorem eval_zero_on_block_closure {K ι σ : Type*} [Field K] [Fintype ι]
    (S : Set (σ → K)) (p : MvPolynomial (ι × σ) K)
    (hp : ∀ a : ι → σ → K, (∀ i, a i ∈ S) →
      eval (fun q : ι × σ => a q.1 q.2) p = 0)
    (x : ι → σ → K)
    (hx : ∀ i, x i ∈ zeroLocus K (vanishingIdeal K S)) :
    eval (fun q : ι × σ => x q.1 q.2) p = 0 := by
  classical
  let W : Set (σ → K) := zeroLocus K (vanishingIdeal K S)
  have H : ∀ t : Finset ι, ∀ a : ι → σ → K,
      (∀ j ∈ t, a j ∈ W) → (∀ j, j ∉ t → a j ∈ S) →
      eval (fun q : ι × σ => a q.1 q.2) p = 0 := by
    intro t
    induction t using Finset.induction_on with
    | empty =>
      intro a _ haS
      exact hp a (fun j => haS j (by simp))
    | @insert i t hit IH =>
      intro a haW haS
      let q : MvPolynomial σ K := aeval
        (fun k : ι × σ => if k.1 = i then X k.2 else C (a k.1 k.2)) p
      have hq (z : σ → K) : eval z q =
          eval (fun k : ι × σ => (if k.1 = i then z else a k.1) k.2) p :=
        eval_specialize_block p a i z
      have hqI : q ∈ vanishingIdeal K S := by
        apply mem_vanishingIdeal_iff.mpr
        intro z hz
        change eval z q = 0
        rw [hq z]
        apply IH (fun j => if j = i then z else a j)
        · intro j hj
          have hji : j ≠ i := by
            intro e
            subst j
            exact hit hj
          simpa only [ite_eq_right hji] using haW j (Finset.mem_insert_of_mem hj)
        · intro j hj
          by_cases hji : j = i
          · simp [hji, hz]
          · have hj' : j ∉ insert i t := by simp [hji, hj]
            simpa only [ite_eq_right hji] using haS j hj'
      have hiW : a i ∈ zeroLocus K (vanishingIdeal K S) :=
        haW i (by simp)
      have hh : eval (a i) q = 0 := mem_zeroLocus_iff.mp hiW q hqI
      rw [hq (a i)] at hh
      have he : (fun k : ι × σ => (if k.1 = i then a i else a k.1) k.2) =
          (fun k : ι × σ => a k.1 k.2) := by
        funext k
        by_cases hk : k.1 = i <;> simp [hk]
      simpa only [he] using hh
  exact H Finset.univ x (fun j _ => hx j) (fun j hj => False.elim (hj (Finset.mem_univ j)))

/-- Check density over arbitrary field extensions, for every finite power.
The assumed zeros need only be tested on the original K-valued points. -/
theorem powers_after_extension {K L ι σ : Type*} [Field K] [Field L] [Algebra K L] [Fintype ι]
    (B : Set (σ → K)) (p : MvPolynomial (ι × σ) L)
    (hp : ∀ a : ι → σ → K, (∀ i, a i ∈ B) →
      eval (fun q : ι × σ => algebraMap K L (a q.1 q.2)) p = 0)
    (x : ι → σ → L)
    (hx : ∀ i, x i ∈ zeroLocus L
      (Ideal.map (MvPolynomial.map (algebraMap K L)) (vanishingIdeal K B))) :
    eval (fun q : ι × σ => x q.1 q.2) p = 0 := by
  let e : (σ → K) → σ → L := fun z j => algebraMap K L (z j)
  have he : Ideal.map (MvPolynomial.map (algebraMap K L)) (vanishingIdeal K B) =
      vanishingIdeal L (e '' B) := by
    have h := vanishing_base_change id B L
    rw [Set.image_id] at h
    exact h
  refine eval_zero_on_block_closure (e '' B) p ?_ x ?_
  · intro a ha
    have hw : ∀ i, ∃ z ∈ B, e z = a i := ha
    choose z hz heq using hw
    rw [show a = fun i => e (z i) from funext (fun i => (heq i).symm)]
    exact hp z hz
  · intro i
    rw [← he]
    exact hx i

#print axioms eval_zero_on_block_closure
#print axioms powers_after_extension

end GoldbachResearch.Lang
