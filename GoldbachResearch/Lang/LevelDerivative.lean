module

public import GoldbachResearch.Lang.AffinePartials

/-!
A level derivative on every characteristic-zero extension of the generic
base. Extend the four coordinates to a transcendence basis and use formal
étaleness of localization followed by a separable extension.
-/

@[expose] public section

open scoped IntermediateField.algebraAdjoinAdjoin

namespace GoldbachResearch.Lang

theorem exists_derivation_level {K : Type*} [Field K] [CharZero K]
    (v : Fin 3 → K) (N : K) (h : AlgebraicIndependent ℚ (baseCoords v N)) :
    ∃ D : Derivation ℚ K K, D N = 1 ∧ ∀ i : Fin 3, D (v i) = 0 := by
  classical
  let a : Option (Fin 3) → K := baseCoords v N
  have ha : AlgebraicIndependent ℚ a := h
  obtain ⟨s, hs, hb⟩ := exists_isTranscendenceBasis_superset
    (show AlgebraicIndepOn ℚ id (Set.range a) from ha.coe_range)
  let b : s → K := Subtype.val
  have hb' : IsTranscendenceBasis ℚ b := hb
  let P := MvPolynomial s ℚ
  let A := Algebra.adjoin ℚ (Set.range b)
  let F := IntermediateField.adjoin ℚ (Set.range b)
  let e : P ≃ₐ[ℚ] A := hb'.1.aevalEquiv
  let fPF : P →ₐ[ℚ] F := (IsScalarTower.toAlgHom ℚ A F).comp e.toAlgHom
  let fPK : P →ₐ[ℚ] K := (IsScalarTower.toAlgHom ℚ F K).comp fPF
  let : Algebra P F := fPF.toRingHom.toAlgebra
  let : Algebra P K := fPK.toRingHom.toAlgebra
  let : IsScalarTower ℚ P K := IsScalarTower.of_algHom fPK
  let : IsScalarTower P F K := IsScalarTower.of_algebraMap_eq' rfl
  let : IsFractionRing P F := IsFractionRing.of_ringEquiv_left e.toRingEquiv (fun _ => rfl)
  let : Algebra.IsAlgebraic A K := hb'.isAlgebraic
  let : Algebra.IsAlgebraic F K :=
    Algebra.IsAlgebraic.extendScalars (IsFractionRing.injective A F)
  let : Algebra.FormallyEtale P F :=
    Algebra.FormallyEtale.of_isLocalization (nonZeroDivisors P)
  let : Algebra.FormallyEtale F K := Algebra.FormallyEtale.of_isSeparable F K
  let : Algebra.FormallyEtale P K := Algebra.FormallyEtale.comp P F K
  let d0 : Derivation ℚ P K := MvPolynomial.mkDerivation ℚ (fun j : s =>
    if (j : K) = N then (1 : K) else 0)
  let E := KaehlerDifferential.tensorKaehlerEquivOfFormallyEtale ℚ P K
  let D : Derivation ℚ K K := KaehlerDifferential.linearMapEquivDerivation ℚ K
    ((d0.liftKaehlerDifferential.liftBaseChange K).comp E.symm.toLinearMap)
  have hD (p : P) : D (algebraMap P K p) = d0 p := by
    simp only [D, KaehlerDifferential.linearMapEquivDerivation_apply_apply, LinearMap.comp_apply]
    change d0.liftKaehlerDifferential.liftBaseChange K
      (E.symm (KaehlerDifferential.D ℚ K (algebraMap P K p))) = d0 p
    rw [show E.symm (KaehlerDifferential.D ℚ K (algebraMap P K p)) =
          TensorProduct.tmul P (1 : K) (KaehlerDifferential.D ℚ P p) from
        KaehlerDifferential.tensorKaehlerEquivOfFormallyEtale_symm_D_algebraMap ℚ P K p,
      LinearMap.liftBaseChange_one_tmul, Derivation.liftKaehlerDifferential_comp_D]
  have hX (j : s) : algebraMap P K (MvPolynomial.X j : P) = (j : K) := by
    change algebraMap A K (hb'.1.aevalEquiv (MvPolynomial.X j)) = (j : K)
    rw [hb'.1.algebraMap_aevalEquiv, MvPolynomial.aeval_X] <;> rfl
  have hcoord (j : s) : D (j : K) = if (j : K) = N then 1 else 0 := by
    calc
      D (j : K) = D (algebraMap P K (MvPolynomial.X j : P)) :=
        congrArg (fun x : K => D x) (hX j).symm
      _ = d0 (MvPolynomial.X j : P) := hD _
      _ = if (j : K) = N then 1 else 0 := MvPolynomial.mkDerivation_X ℚ _ _
  refine ⟨D, ?_, ?_⟩
  · simpa using hcoord (⟨N, hs ⟨none, rfl⟩⟩ : s)
  · intro i
    have hi : v i ≠ N := by
      intro hi
      have h' : a (some i) = a none := hi
      cases ha.injective h'
    simpa [hi] using hcoord (⟨v i, hs ⟨some i, rfl⟩⟩ : s)

open MvPolynomial

theorem independent_coords_extension {K : Type*} [Field K] [CharZero K]
    (v : Fin 3 → K) (N : K) (h : AlgebraicIndependent ℚ (baseCoords v N))
    (E : Type*) [Field E] [CharZero E] [Algebra K E] :
    AlgebraicIndependent ℚ (baseCoords (algebraMap K E ∘ v) (algebraMap K E N)) := by
  let e : K →ₐ[ℚ] E := IsScalarTower.toAlgHom ℚ K E
  have he : AlgebraicIndependent ℚ (e ∘ baseCoords v N) := h.map' e.injective
  have hv : e ∘ baseCoords v N = baseCoords (algebraMap K E ∘ v) (algebraMap K E N) := by
    funext i
    cases i <;> rfl
  rw [hv] at he
  exact he

/-- No singular affine point over any field containing this generic base. -/
theorem affine_fibre_gradient {D : ℕ} {K : Type*} [Field K] [CharZero K]
    (P : GraphRing D) (v : Fin 3 → K) (N : K)
    (h : AlgebraicIndependent ℚ (baseCoords v N))
    (E : Type*) [Field E] [CharZero E] [Algebra K E] (z : Fin D → E)
    (hz : aeval (Sum.elim (algebraMap K E ∘ v) z) P = algebraMap K E N) :
    ∃ j : Fin D, aeval (Sum.elim (algebraMap K E ∘ v) z) (pderiv (Sum.inr j) P) ≠ 0 := by
  have he := independent_coords_extension v N h E
  obtain ⟨δ, hN, hδ⟩ := exists_derivation_level _ _ he
  exact exists_nonzero_fibre_partial P _ z _ hz δ hδ hN

/-- The unlifted ternary equation in the last w-chart also has no
critical point at the generic level. -/
theorem terminal_fibre_gradient {K : Type*} [Field K] [CharZero K]
    (f : Polynomial ℚ) (v : Fin 3 → K) (N : K)
    (h : AlgebraicIndependent ℚ (baseCoords v N))
    (E : Type*) [Field E] [CharZero E] [Algebra K E] (x : Fin 3 → E)
    (hx : ∑ i : Fin 3, Polynomial.aeval (x i) f = algebraMap K E N) :
    ∃ i : Fin 3, Polynomial.aeval (x i) f.derivative ≠ 0 := by
  have he := independent_coords_extension v N h E
  obtain ⟨δ, hN, _⟩ := exists_derivation_level _ _ he
  by_contra! hn
  have heq := congrArg (fun z : E => δ z) hx
  simp only [map_sum, Derivation.map_aeval, hn, zero_smul, Finset.sum_const_zero, hN] at heq
  exact zero_ne_one heq

#print axioms affine_fibre_gradient
#print axioms terminal_fibre_gradient

end GoldbachResearch.Lang
