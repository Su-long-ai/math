module

public import GoldbachResearch.Lang.GeometricPiece
public import GoldbachResearch.Lang.FermatMatrix
public import GoldbachResearch.Lang.LevelDerivative

/-!
One explicit geometric input, at one generic level with every affine
gradient test and all powers already supplied. The only conclusion is
the original sparse scalar integral; no heights occur in the hypothesis.
-/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

/-- A possible dominant piece of the specified generic fibre. The field,
three translates, level, and set do not change between the tests. -/
structure DominantPiece (f : Polynomial ℤ) {D : ℕ} (P : GraphRing D)
    {K : Type} [Field K] [CharZero K] (v : Fin 3 → K) (N : K)
    (B : Set (Fin D → K)) : Prop where
  reflects : ReflectsQ K
  constants : ∀ x : K, IsAlgebraic ℚ x → ∃ a : ℚ, algebraMap ℚ K a = x
  genericBase : AlgebraicIndependent ℚ (baseCoords v N)
  infinite : B.Infinite
  sameFibre : ∀ u ∈ B, aeval (Sum.elim v u) P = N
  dominant : ∀ p : GraphRing D, p ≠ 0 → ∃ u ∈ B, aeval (Sum.elim v u) p ≠ 0
  geometric : ∀ (E : Type) [Field E] [Algebra K E],
    let J := Ideal.map (MvPolynomial.map (algebraMap K E)) (vanishingIdeal K B)
    J.IsPrime ∧ ∃ x : Fin D → E, J < vanishingIdeal E {x}
  densePowers : ∀ (E : Type) [Field E] [Algebra K E] (l : ℕ)
    (p : MvPolynomial (Fin l × Fin D) E),
    (∀ a : Fin l → Fin D → K, (∀ i, a i ∈ B) →
      eval (fun q : Fin l × Fin D => algebraMap K E (a q.1 q.2)) p = 0) →
    ∀ x : Fin l → Fin D → E,
      (∀ i, x i ∈ zeroLocus E
        (Ideal.map (MvPolynomial.map (algebraMap K E)) (vanishingIdeal K B))) →
      eval (fun q : Fin l × Fin D => x q.1 q.2) p = 0
  affine : ∀ (E : Type) [Field E] [CharZero E] [Algebra K E] (z : Fin D → E),
    aeval (Sum.elim (algebraMap K E ∘ v) z) P = algebraMap K E N →
    ∃ j : Fin D, aeval (Sum.elim (algebraMap K E ∘ v) z) (pderiv (Sum.inr j) P) ≠ 0
  terminal : ∀ (E : Type) [Field E] [CharZero E] [Algebra K E] (x : Fin 3 → E),
    (∑ i : Fin 3, Polynomial.aeval (x i) (f.map (Int.castRingHom ℚ))) = algebraMap K E N →
    ∃ i : Fin 3, Polynomial.aeval (x i) (f.map (Int.castRingHom ℚ)).derivative ≠ 0

/-- No subvariety of this specific graph with all the indicated properties.
This is the paper geometry input; it is not declared as an axiom. -/
def NoDominantPiece (f : Polynomial ℤ) : Prop :=
  ∀ (d : ℕ), 2 ≤ d → ∀ (K : Type) [Field K] [CharZero K]
    (v : Fin 3 → K) (N : K) (B : Set (Fin (3*d-2) → K)),
    DominantPiece f (graphPoly f d (3*d-2) (fermatMatrix (3*d-2))) v N B → False

theorem NoDominantPiece.no_geometric {f : Polynomial ℤ} (hf : f.natDegree = 3)
    (h : NoDominantPiece f) (d : ℕ) (hd : 2 ≤ d) :
    NoGeometricPiece (graphPoly f d (3*d-2) (fermatMatrix (3*d-2))) := by
  intro K _ _ href hc N v B hB hl hdom hgeo
  have hg := base_generic_of_dense_graph _ (fermatGraph_injective f hf d hd (3*d-2)
    (by omega)) v N B hl hdom
  exact h d hd K v N B {
    reflects := href
    constants := hc
    genericBase := hg
    infinite := hB
    sameFibre := hl
    dominant := hdom
    geometric := hgeo
    densePowers := fun _ _ _ _ => powers_after_extension B
    affine := affine_fibre_gradient _ v N hg
    terminal := terminal_fibre_gradient _ v N hg
  }

theorem sparse_cubic_eighth_of_no_dominant_piece
    (f : Polynomial ℤ) (hf : f.natDegree = 3) (h : NoDominantPiece f)
    (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℝ, 1 ≤ M → ∀ A : Finset ℤ,
      (∀ x ∈ A, 1 ≤ x ∧ (x : ℝ) ≤ M) →
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval x : ℤ) : ℂ))‖ ^ 8) ≤ C * M^ε * (A.card : ℝ)^5 := by
  exact sparse_cubic_eighth_of_no_geometric_piece f hf
    (fun d hd => ⟨fermatMatrix (3*d-2), h.no_geometric hf d hd⟩) ε hε

#print axioms sparse_cubic_eighth_of_no_dominant_piece

end GoldbachResearch.Lang
