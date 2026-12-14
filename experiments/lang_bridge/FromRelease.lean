import OAI.NumberTheory.Vojta.Main
import WeakLang

/-!
No setup or strong Lang hypotheses here: both are supplied by the pinned
source module. This proves the weak rational non-density input only.
-/

open CategoryTheory AlgebraicGeometry

namespace OAI.NumberTheory.Vojta

attribute [local instance high] CategoryTheory.CategoryStruct.toQuiver

theorem weakBL_Q_fromRelease
    (X : Scheme.{0}) (π : X ⟶ sp ℚ) [Smooth π] [GeometricallyIntegral π]
    (hp : Projective π) (hdim : 0 < topologicalKrullDim X)
    (K : X.Modules) (hK : Canonical π K) (hb : Big π K) :
    ∃ Z : Set X, IsClosed Z ∧ Z ≠ Set.univ ∧
      ∀ x : sp ℚ ⟶ X, x ≫ π = spMap (algebraMap ℚ ℚ) → Set.range x ⊆ Z := by
  exact weakBL_Q_closed geometric_and_arithmetic_setup strong_bombieri_lang
    X π hp hdim K hK hb

#print axioms geometric_and_arithmetic_setup
#print axioms strong_bombieri_lang
#print axioms weakBL_Q_fromRelease

end OAI.NumberTheory.Vojta
