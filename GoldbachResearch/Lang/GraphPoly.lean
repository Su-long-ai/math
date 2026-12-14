module

public import GoldbachResearch.Lang.Rational

/-! The polynomial whose fibres are the affine lift of a ternary cubic level. -/

@[expose] public section

namespace GoldbachResearch.Lang

noncomputable section

def graphArgument (d D : ℕ) (C : Fin 3 → Fin D → ℤ)
    (i : Fin 3) : MvPolynomial (Fin 3 ⊕ Fin D) ℚ :=
  MvPolynomial.X (Sum.inl i) + ∑ j : Fin D,
    MvPolynomial.C (C i j : ℚ) * (MvPolynomial.X (Sum.inr j))^d

def graphPoly (f : Polynomial ℤ) (d D : ℕ)
    (C : Fin 3 → Fin D → ℤ) : MvPolynomial (Fin 3 ⊕ Fin D) ℚ :=
  ∑ i : Fin 3, Polynomial.aeval (graphArgument d D C i) (f.map (Int.castRingHom ℚ))

theorem aeval_graphPoly {K : Type*} [CommSemiring K] [Algebra ℚ K]
    (f : Polynomial ℤ) (d D : ℕ) (C : Fin 3 → Fin D → ℤ)
    (v : Fin 3 → K) (u : Fin D → K) :
    MvPolynomial.aeval (Sum.elim v u) (graphPoly f d D C) =
      ∑ i : Fin 3, Polynomial.aeval
        (v i + ∑ j : Fin D, (algebraMap ℚ K) (C i j : ℚ) * (u j)^d)
        (f.map (Int.castRingHom ℚ)) := by
  let ev : MvPolynomial (Fin 3 ⊕ Fin D) ℚ →ₐ[ℚ] K := MvPolynomial.aeval (Sum.elim v u)
  change ev (graphPoly f d D C) = _
  rw [graphPoly, map_sum]
  apply Finset.sum_congr rfl
  intro i _
  rw [← Polynomial.aeval_algHom_apply ev]
  simp only [ev, graphArgument, map_add, map_sum, map_mul, map_pow,
    MvPolynomial.aeval_X, MvPolynomial.aeval_C, Sum.elim_inl, Sum.elim_inr]

theorem eval_graphPoly (f : Polynomial ℤ) (d D : ℕ)
    (C : Fin 3 → Fin D → ℤ) (v : Fin 3 → ℚ) (u : Fin D → ℚ) :
    MvPolynomial.eval (Sum.elim v u) (graphPoly f d D C) =
      ∑ i : Fin 3, (f.map (Int.castRingHom ℚ)).eval (v i + rationalL d D C u i) := by
  simpa [rationalL] using aeval_graphPoly f d D C v u

theorem aeval_graphPoly_intCast {K : Type*} [CommRing K] [Algebra ℚ K]
    (f : Polynomial ℤ) (d D : ℕ) (C : Fin 3 → Fin D → ℤ)
    (v : Fin 3 → K) (u : Fin D → K) :
    MvPolynomial.aeval (Sum.elim v u) (graphPoly f d D C) =
      ∑ i : Fin 3, (f.map (Int.castRingHom K)).eval
        (v i + ∑ j : Fin D, (C i j : K) * (u j)^d) := by
  have hcast : (algebraMap ℚ K).comp (Int.castRingHom ℚ) = Int.castRingHom K := by
    apply RingHom.ext
    intro z
    simp
  rw [aeval_graphPoly]
  apply Finset.sum_congr rfl
  intro i _
  rw [Polynomial.aeval_def, Polynomial.eval₂_eq_eval_map, Polynomial.map_map, hcast]
  simp

end

end GoldbachResearch.Lang
