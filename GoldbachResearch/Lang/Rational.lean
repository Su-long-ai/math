module

public import GoldbachResearch.Lang.RealHeight
public import GoldbachResearch.Lang.Denominators

/-! An affine Zariski open over ℚ in the graph of the lifted family suffices. -/

@[expose] public section

namespace GoldbachResearch.Lang

noncomputable section

def rationalL (d D : ℕ) (C : Fin 3 → Fin D → ℤ) (u : Fin D → ℚ) (i : Fin 3) : ℚ :=
  ∑ j : Fin D, (C i j : ℚ) * (u j)^d

/-- The affine graph is parametrized by (v,u), with N = F(v+L(u)).
One and the same proper closed subset is removed for all translates and levels. -/
def RationalGraphOpen (f : Polynomial ℤ) : Prop :=
  ∀ d : ℕ, 2 ≤ d →
    ∃ C : Fin 3 → Fin (3*d-2) → ℤ,
    ∃ I : Ideal (MvPolynomial (Fin 3 ⊕ Fin (3*d-2)) ℚ), I ≠ ⊥ ∧
    ∃ K : ℕ, ∀ (N : ℚ) (v : Fin 3 → ℚ) (S : Finset (Fin (3*d-2) → ℚ)),
      (∀ u ∈ S, (∑ i : Fin 3, (f.map (Int.castRingHom ℚ)).eval
        (v i + rationalL d (3*d-2) C u i)) = N ∧
        Sum.elim v u ∉ MvPolynomial.zeroLocus ℚ I) → S.card ≤ K

private theorem cast_level (f : Polynomial ℤ) (d D : ℕ)
    (C : Fin 3 → Fin D → ℤ) (v : Fin 3 → ℤ) (u : Fin D → ℤ) :
    (∑ i : Fin 3, (f.map (Int.castRingHom ℚ)).eval
        ((v i : ℚ) + rationalL d D C (fun j => (u j : ℚ)) i)) =
    ((∑ i : Fin 3, f.eval (v i + L d D C u i) : ℤ) : ℚ) := by
  rw [Int.cast_sum]
  apply Finset.sum_congr rfl
  intro i _
  have hx : (v i : ℚ) + rationalL d D C (fun j => (u j : ℚ)) i =
      Int.castRingHom ℚ (v i + L d D C u i) := by
    simp [rationalL, L]
  rw [hx, Polynomial.eval_map_apply]
  rfl

theorem RationalGraphOpen.uniform {f : Polynomial ℤ} (h : RationalGraphOpen f) :
    UniformGraph f := by
  classical
  intro d hd
  obtain ⟨C, I, hI, K, hbound⟩ := h d hd
  obtain ⟨g, hg, hgood⟩ := principal_inside_rational_open I hI
  refine ⟨C, g, hg, K, ?_⟩
  intro N v S hS
  let toQ : (Fin (3*d-2) → ℤ) → (Fin (3*d-2) → ℚ) := fun u j => (u j : ℚ)
  have hinj : Set.InjOn toQ (S : Set (Fin (3*d-2) → ℤ)) := by
    intro u _ w _ he
    funext i
    exact_mod_cast (show (u i : ℚ) = (w i : ℚ) from congrFun he i)
  rw [← Finset.card_image_of_injOn hinj]
  apply hbound (N : ℚ) (fun i => (v i : ℚ))
  intro u hu
  obtain ⟨w, hw, rfl⟩ := Finset.mem_image.mp hu
  obtain ⟨he, hn⟩ := hS w hw
  constructor
  · exact (cast_level f d _ C v w).trans (congrArg (fun x : ℤ => (x : ℚ)) he)
  · have ht : Sum.elim (fun i => (v i : ℚ)) (toQ w) =
        (fun i => ((Sum.elim v w i : ℤ) : ℚ)) := by
      funext i
      cases i <;> rfl
    rw [ht]
    exact hgood _ hn

/-- Literal eighth moment, assuming only the uniform rational open of the lifted graph. -/
theorem sparse_cubic_eighth_of_rational_open (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (h : RationalGraphOpen f) (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℝ, 1 ≤ M → ∀ A : Finset ℤ,
      (∀ x ∈ A, 1 ≤ x ∧ (x : ℝ) ≤ M) →
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval x : ℤ) : ℂ))‖ ^ 8) ≤ C * M^ε * (A.card : ℝ)^5 :=
  sparse_cubic_eighth f hf h.uniform ε hε

#print axioms sparse_cubic_eighth_of_rational_open

end

end GoldbachResearch.Lang
