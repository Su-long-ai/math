import OAI.NumberTheory.Vojta.Statements

/-!
The two inputs to the alternative family argument, abstracting only the
same geometric setup and strong Bombieri–Lang as in WeakLang.lean.
-/

open CategoryTheory CategoryTheory.Limits AlgebraicGeometry
open scoped Classical

namespace OAI.NumberTheory.Vojta

attribute [local instance high] CategoryTheory.CategoryStruct.toQuiver

/-- A proper exceptional subset whose inverse image contains the range of
every positive-dimensional non-general-type subvariety, after arbitrary
algebraically closed field extension. No countability assumption. -/
theorem exception_for_subfamilies (h : Setup)
    {k : Type} [Field k] [CharZero k] {X : Scheme.{0}} (π : X ⟶ sp k)
    [GeometricallyIntegral π] (hp : Projective π) (hg : GeneralType π ∅) :
    IsClosed (E π ∅) ∧ E π ∅ ≠ Set.univ ∧
    ∀ {K : Type} [Field K] [IsAlgClosed K] {Y : Scheme.{0}} {p : Y ⟶ sp K}
      {q : Y ⟶ X} {i : sp K ⟶ sp k}, IsPullback q p π i →
      ∀ {V : Scheme.{0}} (j : V ⟶ Y), IsPositiveDimensionalSubvariety j →
        ¬ GeneralType (j ≫ p) ∅ → Set.range j ⊆ q ⁻¹' (E π ∅) := by
  classical
  have : IsIntegral X := GeometricallyIntegral.isIntegral_of_subsingleton π
  let gf := (h.projective π hp).geometric (∅ : Set X) isClosed_empty Set.empty_ne_univ
  let pf := gf.pair (gf.pair_iff.mpr hg)
  refine ⟨pf.closed, pf.ne_univ, ?_⟩
  intro K _ _ Y p q i hpb V j hj hbad
  rw [pf.geometric hpb, Set.preimage_empty]
  intro y hy
  obtain ⟨x, hx⟩ := hy
  have : Nonempty V := ⟨x⟩
  refine Or.inr ⟨V, j, hj, ?_, ?_, ⟨x, hx⟩⟩
  · rw [Set.preimage_empty]
    exact Set.empty_ne_univ
  · simpa only [Set.preimage_empty] using hbad

/-- The rational-point input over each finitely generated field of definition. -/
theorem finite_off_over_fg (h : Setup) (hC : StrongBombieriLang)
    {k : Type} [Field k] [CharZero k] (hfg : (⊤ : IntermediateField ℚ k).FG)
    {X : Scheme.{0}} (π : X ⟶ sp k) [GeometricallyIntegral π]
    (hp : Projective π) (hg : GeneralType π ∅) :
    IsClosed (E π ∅) ∧ E π ∅ ≠ Set.univ ∧
    Set.Finite {x : sp k ⟶ X | x ≫ π = spMap (algebraMap k k) ∧ Set.range x ⊆ (E π ∅)ᶜ} := by
  classical
  have : IsIntegral X := GeometricallyIntegral.isIntegral_of_subsingleton π
  let gf := (h.projective π hp).geometric (∅ : Set X) isClosed_empty Set.empty_ne_univ
  let pf := gf.pair (gf.pair_iff.mpr hg)
  have hself : (⊤ : IntermediateField k k).FG := by
    rw [show (⊤ : IntermediateField k k) = ⊥ from Subsingleton.elim _ _]
    exact IntermediateField.fg_bot
  have hout := hC (K := k) hfg π hp (∅ : Set X) isClosed_empty Set.empty_ne_univ
    (gf.pair_iff.mpr hg) (K' := k) hself
  exact ⟨pf.closed, pf.ne_univ, hout.1 rfl⟩

#print axioms exception_for_subfamilies
#print axioms finite_off_over_fg

end OAI.NumberTheory.Vojta
