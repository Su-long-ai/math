module

public import Mathlib

/-! A single exceptional polynomial, independent of all levels and heights. -/

@[expose] public section

namespace GoldbachResearch.Lang
open MvPolynomial

noncomputable section

private abbrev LiftTotal (D : ℕ) := MvPolynomial (Fin 3 ⊕ Fin D) ℤ
private abbrev LiftIter (D : ℕ) := MvPolynomial (Fin D) (MvPolynomial (Fin 3) ℤ)

private def liftShift {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ) :
    LiftTotal D →ₐ[ℤ] LiftTotal D :=
  MvPolynomial.aeval (Sum.elim
    (fun i => MvPolynomial.X (Sum.inl i) + MvPolynomial.rename Sum.inr (L i))
    (fun j => MvPolynomial.X (Sum.inr j)))

private lemma liftShift_Xl {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ) (i : Fin 3) :
    liftShift L (MvPolynomial.X (Sum.inl i)) =
      MvPolynomial.X (Sum.inl i) + MvPolynomial.rename Sum.inr (L i) := by
  simp [liftShift]

private lemma liftShift_Xr {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ) (j : Fin D) :
    liftShift L (MvPolynomial.X (Sum.inr j)) = MvPolynomial.X (Sum.inr j) := by
  simp [liftShift]

private lemma liftShift_rename {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ)
    (p : MvPolynomial (Fin D) ℤ) :
    liftShift L (MvPolynomial.rename Sum.inr p) = MvPolynomial.rename Sum.inr p := by
  have h : (liftShift L).comp (MvPolynomial.rename Sum.inr) =
      (MvPolynomial.rename Sum.inr : MvPolynomial (Fin D) ℤ →ₐ[ℤ] LiftTotal D) := by
    apply MvPolynomial.algHom_ext
    intro j
    simp [AlgHom.comp_apply, liftShift_Xr]
  exact DFunLike.congr_fun h p

private lemma liftShift_minus_ne_zero {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ)
    {g : LiftTotal D} (hg : g ≠ 0) : liftShift (fun i => -L i) g ≠ 0 := by
  have h : (liftShift L).comp (liftShift (fun i => -L i)) = AlgHom.id ℤ (LiftTotal D) := by
    apply MvPolynomial.algHom_ext
    rintro (i | j)
    · simp [AlgHom.comp_apply, liftShift_Xl, liftShift_rename, add_assoc]
    · simp [AlgHom.comp_apply, liftShift_Xr]
  intro hz
  apply hg
  simpa [AlgHom.comp_apply, hz] using (DFunLike.congr_fun h g).symm

private def liftCurry (D : ℕ) : LiftTotal D ≃ₐ[ℤ] LiftIter D :=
  (MvPolynomial.renameEquiv ℤ (Equiv.sumComm (Fin 3) (Fin D))).trans
    (MvPolynomial.sumAlgEquiv ℤ (Fin D) (Fin 3))

private lemma liftCurry_Xl {D : ℕ} (i : Fin 3) :
    liftCurry D (MvPolynomial.X (Sum.inl i)) = MvPolynomial.C (MvPolynomial.X i) := by
  simp [liftCurry, MvPolynomial.renameEquiv_apply]

private lemma liftCurry_Xr {D : ℕ} (j : Fin D) :
    liftCurry D (MvPolynomial.X (Sum.inr j)) = MvPolynomial.X j := by
  simp [liftCurry, MvPolynomial.renameEquiv_apply]

private def liftFreeze {D : ℕ} (x : Fin 3 → ℤ) :
    LiftTotal D →ₐ[ℤ] MvPolynomial (Fin D) ℤ :=
  MvPolynomial.aeval (Sum.elim (fun i => MvPolynomial.C (x i)) (fun j => MvPolynomial.X j))

private lemma liftFreeze_Xl {D : ℕ} (x : Fin 3 → ℤ) (i : Fin 3) :
    liftFreeze (D := D) x (MvPolynomial.X (Sum.inl i)) = MvPolynomial.C (x i) := by
  simp [liftFreeze]

private lemma liftFreeze_Xr {D : ℕ} (x : Fin 3 → ℤ) (j : Fin D) :
    liftFreeze x (MvPolynomial.X (Sum.inr j)) = MvPolynomial.X j := by
  simp [liftFreeze]

private lemma liftFreeze_rename {D : ℕ} (x : Fin 3 → ℤ)
    (p : MvPolynomial (Fin D) ℤ) : liftFreeze x (MvPolynomial.rename Sum.inr p) = p := by
  have h : (liftFreeze x).comp (MvPolynomial.rename Sum.inr) =
      AlgHom.id ℤ (MvPolynomial (Fin D) ℤ) := by
    apply MvPolynomial.algHom_ext
    intro j
    simp [AlgHom.comp_apply, liftFreeze_Xr]
  exact DFunLike.congr_fun h p

private lemma lift_map_curry {D : ℕ} (x : Fin 3 → ℤ) (p : LiftTotal D) :
    MvPolynomial.map (MvPolynomial.eval x) (liftCurry D p) = liftFreeze x p := by
  have h : (MvPolynomial.mapAlgHom (MvPolynomial.aeval x)).comp (liftCurry D).toAlgHom =
      liftFreeze x := by
    apply MvPolynomial.algHom_ext
    rintro (i | j)
    · simp [AlgHom.comp_apply, liftCurry_Xl, liftFreeze_Xl]
    · simp [AlgHom.comp_apply, liftCurry_Xr, liftFreeze_Xr]
  simpa [AlgHom.comp_apply] using DFunLike.congr_fun h p

/-- Substitute the three polynomials x_i − L_i(u) and retain u. -/
def liftSpecialize {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ) (x : Fin 3 → ℤ) :
    MvPolynomial (Fin 3 ⊕ Fin D) ℤ →ₐ[ℤ] MvPolynomial (Fin D) ℤ :=
  MvPolynomial.aeval (Sum.elim (fun i => MvPolynomial.C (x i) - L i) (fun j => MvPolynomial.X j))

private lemma liftFreeze_shift {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ)
    (x : Fin 3 → ℤ) (g : LiftTotal D) :
    liftFreeze x (liftShift (fun i => -L i) g) = liftSpecialize L x g := by
  have h : (liftFreeze x).comp (liftShift (fun i => -L i)) = liftSpecialize L x := by
    apply MvPolynomial.algHom_ext
    rintro (i | j)
    · simp [AlgHom.comp_apply, liftShift_Xl, liftFreeze_Xl, liftFreeze_rename,
        liftSpecialize, sub_eq_add_neg]
    · simp [AlgHom.comp_apply, liftShift_Xr, liftFreeze_Xr, liftSpecialize]
  exact DFunLike.congr_fun h g

/-- One fixed exception polynomial and one fixed uniform specialization degree. -/
theorem exists_lift_exception {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ)
    (g : MvPolynomial (Fin 3 ⊕ Fin D) ℤ) (hg : g ≠ 0) :
    ∃ H : MvPolynomial (Fin 3) ℤ, H ≠ 0 ∧ ∃ K : ℕ,
      ∀ x : Fin 3 → ℤ, (liftSpecialize L x g).totalDegree ≤ K ∧
        (MvPolynomial.eval x H ≠ 0 → liftSpecialize L x g ≠ 0) := by
  let q := liftShift (fun i => -L i) g
  have hq : q ≠ 0 := liftShift_minus_ne_zero L hg
  let P := liftCurry D q
  have hP : P ≠ 0 := by
    intro hz
    apply hq
    apply (liftCurry D).injective
    simpa [P] using hz
  obtain ⟨e, he⟩ := MvPolynomial.exists_coeff_ne_zero hP
  refine ⟨P.coeff e, he, P.totalDegree, ?_⟩
  intro x
  have hm : MvPolynomial.map (MvPolynomial.eval x) P = liftSpecialize L x g :=
    (lift_map_curry x q).trans (liftFreeze_shift L x g)
  rw [← hm]
  constructor
  · unfold MvPolynomial.totalDegree
    exact Finset.sup_mono (MvPolynomial.support_map_subset (MvPolynomial.eval x) P)
  · intro hx hz
    apply hx
    calc
      MvPolynomial.eval x (P.coeff e) =
          (MvPolynomial.map (MvPolynomial.eval x) P).coeff e :=
        (MvPolynomial.coeff_map (MvPolynomial.eval x) P e).symm
      _ = 0 := by simp [hz]

/-- Direct agreement with substituting v_i = x_i − L_i(u) at integer points. -/
theorem eval_liftSpecialize {D : ℕ} (L : Fin 3 → MvPolynomial (Fin D) ℤ)
    (x : Fin 3 → ℤ) (u : Fin D → ℤ) (g : MvPolynomial (Fin 3 ⊕ Fin D) ℤ) :
    MvPolynomial.eval u (liftSpecialize L x g) =
      MvPolynomial.eval (Sum.elim (fun i => x i - MvPolynomial.eval u (L i)) u) g := by
  have h : (MvPolynomial.aeval u).comp (liftSpecialize L x) =
      MvPolynomial.aeval (Sum.elim (fun i => x i - MvPolynomial.eval u (L i)) u) := by
    apply MvPolynomial.algHom_ext
    rintro (i | j) <;> simp [AlgHom.comp_apply, liftSpecialize]
  simpa [AlgHom.comp_apply] using DFunLike.congr_fun h g

end

end GoldbachResearch.Lang
