module

public import GoldbachResearch.Lang.Reflects

/-!
Turn failure of a single uniform rational open in an affine polynomial graph
into infinitely many individually generic points on a single fibre. This is
the compactness step, not the general-type argument ruling out such points.
-/

@[expose] public section

namespace GoldbachResearch.Lang

open Filter MvPolynomial

noncomputable section

variable {D : ℕ}

abbrev GraphRing (D : ℕ) := MvPolynomial (Fin 3 ⊕ Fin D) ℚ

/-- One principal open of the total graph, before the translate and level. -/
def PrincipalOpenBound (P : GraphRing D) : Prop :=
  ∃ g : GraphRing D, g ≠ 0 ∧ ∃ b : ℕ, ∀ (N : ℚ) (v : Fin 3 → ℚ)
    (S : Finset (Fin D → ℚ)),
    (∀ u ∈ S, eval (Sum.elim v u) P = N ∧ eval (Sum.elim v u) g ≠ 0) → S.card ≤ b

/-- No infinite list of distinct points of a common fibre, each individually
generic in the whole graph, over a field reflecting finite rational diagrams.
There is no joint independence requirement across different columns. -/
def NoGenericSequence (P : GraphRing D) : Prop :=
  ∀ (K : Type) [Field K] [CharZero K], ReflectsQ K →
    ∀ (N : K) (v : Fin 3 → K) (u : ℕ → Fin D → K), Function.Injective u →
    (∀ i, aeval (Sum.elim v (u i)) P = N) →
    (∀ i, ∀ p : GraphRing D, p ≠ 0 → aeval (Sum.elim v (u i)) p ≠ 0) → False

private abbrev Stage (D : ℕ) := ℕ × Finset {p : GraphRing D // p ≠ 0}

private theorem build_row (P : GraphRing D) (h : ¬ PrincipalOpenBound P)
    (t : Stage D) :
    ∃ (N : ℚ) (v : Fin 3 → ℚ) (u : ℕ → Fin D → ℚ),
      (∀ i j : ℕ, i ≤ t.1 → j ≤ t.1 → u i = u j → i = j) ∧
      ∀ i : ℕ, i ≤ t.1 → eval (Sum.elim v (u i)) P = N ∧
        ∀ p ∈ t.2, eval (Sum.elim v (u i)) p.val ≠ 0 := by
  classical
  let g : GraphRing D := ∏ p ∈ t.2, p.val
  have hg : g ≠ 0 := Finset.prod_ne_zero_iff.mpr (fun p _ => p.property)
  have he : ∃ (N : ℚ) (v : Fin 3 → ℚ) (S : Finset (Fin D → ℚ)),
      (∀ u ∈ S, eval (Sum.elim v u) P = N ∧ eval (Sum.elim v u) g ≠ 0) ∧
      t.1 < S.card := by
    by_contra! hn
    exact h ⟨g, hg, t.1, hn⟩
  obtain ⟨N, v, S, hS, hcard⟩ := he
  let u : ℕ → Fin D → ℚ := fun i =>
    if hi : i < S.card then (S.equivFin.symm ⟨i, hi⟩).val else 0
  refine ⟨N, v, u, ?_, ?_⟩
  · intro i j hi hj heq
    simp only [u, dite_eq_left (hi.trans_lt hcard), dite_eq_left (hj.trans_lt hcard)] at heq
    exact congrArg Fin.val (S.equivFin.symm.injective (Subtype.ext heq))
  · intro i hi
    have hm : u i ∈ S := by
      rw [show u i = (S.equivFin.symm ⟨i, hi.trans_lt hcard⟩).val from
        dite_eq_left (hi.trans_lt hcard)]
      exact (S.equivFin.symm _).property
    obtain ⟨hl, hn⟩ := hS _ hm
    refine ⟨hl, ?_⟩
    unfold g at hn
    rw [map_prod] at hn
    exact Finset.prod_ne_zero_iff.mp hn

/-- A common translate and level survive simultaneously with injectivity
and every individual nonvanishing test. -/
theorem NoGenericSequence.principal {P : GraphRing D} (h : NoGenericSequence P) :
    PrincipalOpenBound P := by
  classical
  by_contra hf
  choose N v u hsep hrow using build_row P hf
  let U : Ultrafilter (Stage D) := Ultrafilter.of atTop
  have hU : U.toFilter ≤ atTop := Ultrafilter.of_le _
  let v' : Fin 3 → QPower U := fun j => ((fun t => v t j) : QPower U)
  let u' : ℕ → Fin D → QPower U := fun i j => ((fun t => u t i j) : QPower U)
  let z : ℕ → (Fin 3 ⊕ Fin D) → Stage D → ℚ := fun i j t => Sum.elim (v t) (u t i) j
  have hz (i : ℕ) : Sum.elim v' (u' i) = fun j => (z i j : QPower U) := by
    funext j
    cases j <;> rfl
  have late (i : ℕ) : ∀ᶠ t in U.toFilter, i ≤ t.1 := by
    exact ((eventually_ge_atTop ((i, ∅) : Stage D)).filter_mono hU).mono fun _ ht => ht.1
  apply h (QPower U) (qpower_reflects U) (N : QPower U) v' u'
  · intro i j he
    have hsame : ∀ᶠ t in U.toFilter, ∀ k : Fin D, u t i k = u t j k := by
      apply eventually_all.mpr
      intro k
      exact Germ.coe_eq.mp (congrFun he k)
    obtain ⟨t, ht, hi, hj⟩ := (hsame.and ((late i).and (late j))).exists
    exact hsep t i j hi hj (funext ht)
  · intro i
    rw [hz, aeval_column]
    apply Germ.coe_eq.mpr
    exact (late i).mono fun t ht => (hrow t i ht).1
  · intro i p hp
    rw [hz, aeval_column_ne]
    let a : {p : GraphRing D // p ≠ 0} := ⟨p, hp⟩
    have hmem : ∀ᶠ t in U.toFilter, a ∈ t.2 := by
      apply ((eventually_ge_atTop ((0, {a}) : Stage D)).filter_mono hU).mono
      intro t ht
      exact ht.2 (Finset.mem_singleton_self a)
    exact ((late i).and hmem).mono fun t ht => (hrow t i ht.1).2 a ht.2

#print axioms NoGenericSequence.principal

end

end GoldbachResearch.Lang
