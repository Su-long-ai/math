module

public import GoldbachResearch.Lang.GenericMoment
public import GoldbachResearch.Lang.Constants
public import GoldbachResearch.Lang.BaseChange
public import GoldbachResearch.Lang.Powers

/-!
The final geometric obstruction: a positive-dimensional, geometrically integral
piece of one fibre with dense points over a rationally approximable field,
whose image dominates the graph over ℚ. No uniform estimate is assumed here.
-/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

/-- The set B consists of points of a lifted fibre over K. It has nothing
to do with the original sparse integer alphabet. Its closure is required
to be geometrically integral, with a strict larger proper point ideal.
Dominance over ℚ is required of the whole piece, not of each K-point. -/
def NoGeometricPiece {D : ℕ} (P : GraphRing D) : Prop :=
  ∀ (K : Type) [Field K] [CharZero K], ReflectsQ K →
    (∀ x : K, IsAlgebraic ℚ x → ∃ a : ℚ, algebraMap ℚ K a = x) →
    ∀ (N : K) (v : Fin 3 → K) (B : Set (Fin D → K)), B.Infinite →
    (∀ u ∈ B, aeval (Sum.elim v u) P = N) →
    (∀ p : GraphRing D, p ≠ 0 → ∃ u ∈ B, aeval (Sum.elim v u) p ≠ 0) →
    (∀ (L : Type) [Field L] [Algebra K L],
      let J := Ideal.map (MvPolynomial.map (algebraMap K L)) (vanishingIdeal K B)
      J.IsPrime ∧ ∃ x : Fin D → L, J < vanishingIdeal L {x}) → False

theorem NoGeometricPiece.no_sequence {D : ℕ} {P : GraphRing D}
    (h : NoGeometricPiece P) : NoGenericSequence P := by
  intro K _ _ hK N v u hinj hl hg
  obtain ⟨S, hS, hs⟩ := exists_dense_columns u
  apply h K hK hK.no_new_constants N v (u '' S) (hS.image hinj.injOn)
  · rintro _ ⟨i, _, rfl⟩
    exact hl i
  · intro p hp
    obtain ⟨i, hi⟩ := hS.nonempty
    exact ⟨u i, Set.mem_image_of_mem u hi, hg i p hp⟩
  · intro L _ _
    exact hs.geometric hinj hS L

/-- The intervening algebraic geometry on paper gives the premise h.
The conclusion is the unrestricted scalar eighth moment. -/
theorem sparse_cubic_eighth_of_no_geometric_piece
    (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (h : ∀ d : ℕ, 2 ≤ d → ∃ C : Fin 3 → Fin (3*d-2) → ℤ,
      NoGeometricPiece (graphPoly f d (3*d-2) C))
    (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℝ, 1 ≤ M → ∀ A : Finset ℤ,
      (∀ x ∈ A, 1 ≤ x ∧ (x : ℝ) ≤ M) →
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval x : ℤ) : ℂ))‖ ^ 8) ≤ C * M^ε * (A.card : ℝ)^5 := by
  apply sparse_cubic_eighth_of_no_generic_sequence f hf _ ε hε
  intro d hd
  obtain ⟨C, hC⟩ := h d hd
  exact ⟨C, hC.no_sequence⟩

#print axioms sparse_cubic_eighth_of_no_geometric_piece

end GoldbachResearch.Lang
