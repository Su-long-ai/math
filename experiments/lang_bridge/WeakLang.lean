import OAI.NumberTheory.Vojta.Statements

/-!
Specialization of the geometric setup and strong Bombieri–Lang in OpenAI's
2026-12-11 release to the precise rational non-density input of
Davidson–Wooley.  Parameters h and hC are explicit, not axioms here.
This file does not formalize the family theorem or the moment argument.
-/

open CategoryTheory AlgebraicGeometry
open scoped Classical

namespace OAI.NumberTheory.Vojta

attribute [local instance high] CategoryTheory.CategoryStruct.toQuiver

theorem weakBL_Q_finite_off
    (h : Setup) (hC : StrongBombieriLang)
    (X : Scheme.{0}) (π : X ⟶ sp ℚ) [Smooth π] [GeometricallyIntegral π]
    (hp : Projective π) (_hdim : 0 < topologicalKrullDim X)
    (K : X.Modules) (hK : Canonical π K) (hb : Big π K) :
    ∃ Z : Set X, IsClosed Z ∧ Z ≠ Set.univ ∧
      Set.Finite {x : sp ℚ ⟶ X |
        x ≫ π = spMap (algebraMap ℚ ℚ) ∧ Set.range x ⊆ Zᶜ} := by
  classical
  haveI : IsIntegral X := GeometricallyIntegral.isIntegral_of_subsingleton π
  let p := h.projective π hp
  haveI : IsProper π := p.proper
  let lf := (h.variety π).log (inferInstance : Smooth π)
  have hne : (∅ : Set X) ≠ Set.univ := Set.empty_ne_univ
  have hi : Birat (𝟙 X) := by
    refine ⟨X, 𝟙 X, inferInstance, inferInstance, ?_, ?_⟩
    · simpa only [Category.id_comp] using (inferInstance : IsOpenImmersion (𝟙 X))
    · simpa only [Category.id_comp] using (inferInstance : IsDominant (𝟙 X))
  have hr : Resolution π (∅ : Set X) (𝟙 X) := by
    refine ⟨inferInstance, ?_, ?_, hi, ?_⟩
    · simpa only [Category.id_comp] using (inferInstance : Smooth π)
    · simpa only [Category.id_comp] using hp
    · simpa only [Set.preimage_empty] using lf.empty
  obtain ⟨e⟩ := lf.empty_log K hK
  have hb' : Big π (logCanonicalBundle π (vanishing ∅)) :=
    ((h.variety π).positivity _ _
      ((lf.canonical _ (lf.snc _ lf.empty)).1) e).1.mpr hb
  have hgt : GeneralType π (∅ : Set X) := by
    refine ⟨X, 𝟙 X, hr, ?_⟩
    simpa only [logK, Category.id_comp, Set.preimage_empty] using hb'
  let gf := p.geometric (∅ : Set X) isClosed_empty hne
  have hpair : Pair π (∅ : Set X) := gf.pair_iff.mpr hgt
  let pf := gf.pair hpair
  have hfg : (⊤ : IntermediateField ℚ ℚ).FG := by
    rw [show (⊤ : IntermediateField ℚ ℚ) = ⊥ from Subsingleton.elim _ _]
    exact IntermediateField.fg_bot
  have hout := hC (K := ℚ) hfg π hp (∅ : Set X) isClosed_empty hne hpair
    (K' := ℚ) hfg
  exact ⟨E π ∅, pf.closed, pf.ne_univ, hout.1 rfl⟩

theorem weakBL_Q_closed
    (h : Setup) (hC : StrongBombieriLang)
    (X : Scheme.{0}) (π : X ⟶ sp ℚ) [Smooth π] [GeometricallyIntegral π]
    (hp : Projective π) (hdim : 0 < topologicalKrullDim X)
    (K : X.Modules) (hK : Canonical π K) (hb : Big π K) :
    ∃ Z : Set X, IsClosed Z ∧ Z ≠ Set.univ ∧
      ∀ x : sp ℚ ⟶ X, x ≫ π = spMap (algebraMap ℚ ℚ) → Set.range x ⊆ Z := by
  classical
  haveI : IsIntegral X := GeometricallyIntegral.isIntegral_of_subsingleton π
  obtain ⟨Z, hclosed, hproper, hfin⟩ := weakBL_Q_finite_off h hC X π hp hdim K hK hb
  let B : Set (sp ℚ ⟶ X) := {x |
    x ≫ π = spMap (algebraMap ℚ ℚ) ∧ Set.range x ⊆ Zᶜ}
  let W : Set X := ⋃ x ∈ B, Set.range x
  have hid : spMap (algebraMap ℚ ℚ) = 𝟙 (sp ℚ) := by
    rw [Algebra.algebraMap_self]
    exact Scheme.Spec.map_id _
  have hcr (x : sp ℚ ⟶ X) (hx : x ≫ π = spMap (algebraMap ℚ ℚ)) :
      IsClosed (Set.range x) := by
    haveI : IsClosedImmersion x := isClosedImmersion_of_comp_eq_id π x (hx.trans hid)
    exact x.isClosedEmbedding.isClosed_range
  have hpr (x : sp ℚ ⟶ X) : Set.range x ≠ Set.univ := by
    intro hu
    haveI : Subsingleton X := ⟨fun a b => by
      obtain ⟨s, hs⟩ : a ∈ Set.range x := by rw [hu]; exact Set.mem_univ _
      obtain ⟨t, ht⟩ : b ∈ Set.range x := by rw [hu]; exact Set.mem_univ _
      exact hs.symm.trans ((congrArg (fun y : sp ℚ => x y) (Subsingleton.elim s t)).trans ht)⟩
    haveI : Subsingleton (TopologicalSpace.IrreducibleCloseds X) := ⟨fun S T => by
      apply TopologicalSpace.IrreducibleCloseds.ext
      ext a
      constructor
      · intro _
        obtain ⟨b, hb⟩ := T.isIrreducible.nonempty
        exact Subsingleton.elim b a ▸ hb
      · intro _
        obtain ⟨b, hb⟩ := S.isIrreducible.nonempty
        exact Subsingleton.elim b a ▸ hb⟩
    exact (not_lt_of_ge (show topologicalKrullDim X ≤ 0 from
      Order.krullDim_nonpos_of_subsingleton)) hdim
  have hW : IsClosed W := (show B.Finite from hfin).isClosed_biUnion fun x hx => hcr x hx.1
  have avoid (U : Set X) (hc : IsClosed U) (hn : U ≠ Set.univ) : genericPoint X ∉ U := by
    intro hu
    exact hn (Set.Subset.antisymm (Set.subset_univ _)
      (((genericPoint_spec X).mem_closed_set_iff hc).mp hu))
  refine ⟨Z ∪ W, hclosed.union hW, ?_, ?_⟩
  · intro he
    have hh : genericPoint X ∈ Z ∪ W := he.symm ▸ Set.mem_univ _
    rcases hh with hh | hh
    · exact avoid Z hclosed hproper hh
    · simp only [W, Set.mem_iUnion] at hh
      obtain ⟨x, hxB, hxr⟩ := hh
      exact avoid (Set.range x) (hcr x hxB.1) (hpr x) hxr
  · intro x hx a ha
    by_cases hca : Set.range x ⊆ Zᶜ
    · right
      simp only [W, Set.mem_iUnion]
      exact ⟨x, ⟨hx, hca⟩, ha⟩
    · left
      by_contra haZ
      apply hca
      intro b hb
      obtain ⟨s, hs⟩ := ha
      obtain ⟨t, ht⟩ := hb
      rw [← ht, Subsingleton.elim t s, hs]
      exact haZ

#print axioms weakBL_Q_closed

end OAI.NumberTheory.Vojta
