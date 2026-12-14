import Conjectures.Goldbach.PolynomialEighthMomentSupport
import Transfer

/-! Pinned upstream theorem, exact degree specialization and literal integral.
No additional mathematical assumption occurs in the final theorem. -/

namespace GoldbachResearch.Pinned

theorem natural_cubic (f : Polynomial ℤ) (hf : f.natDegree = 3) : NaturalBound f := by
  classical
  have h := Conjectures.Goldbach.PolynomialEighthMomentSupport f (le_of_eq hf.symm)
  simp only [if_pos hf] at h
  exact h

theorem sparse_cubic_eighth (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℝ, 1 ≤ M → ∀ A : Finset ℤ,
      (∀ x ∈ A, 1 ≤ x ∧ (x : ℝ) ≤ M) →
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval x : ℤ) : ℂ))‖ ^ 8) ≤ C * M^ε * (A.card : ℝ)^5 :=
  real_height f (natural_cubic f hf) ε hε

set_option maxHeartbeats 800000 in
/-- Public statement field of
https://www.goldbach.tech/api/task?lemma=L-goldbach-cut-5b31165ddb202c44682a5942
with whitespace reflowed. This is a local theorem, not a submission.
The extra support hypothesis and the four filters can only restrict
the inventory. We use the *count* direction of integer orthogonality. -/
theorem cut_5b31165ddb202c44682a5942 : (by
  classical
  exact ∀ (x1 : Polynomial ℤ), x1.natDegree = (3 : ℕ) →
    ∀ (x3 : ℝ), (0 : ℝ) < x3 →
    ∃ (x5 : ℝ), (0 : ℝ) < x5 ∧
    ∀ (x6 : ℕ), (2 : ℕ) ≤ x6 →
    ∀ x8 ⊆ Finset.Icc (1 : ℕ) x6,
    (↑x6 : ℝ) ^ (x3 / (3 : ℝ)) < (↑x8.card : ℝ) →
    (↑{x11 ∈ {x11 ∈ {x11 ∈ {x11 ∈
      (Fintype.piFinset fun (x11 : Fin (4 : ℕ)) => x8).product
        (Fintype.piFinset fun (x11 : Fin (4 : ℕ)) => x8) |
        ∑ x12 : Fin (4 : ℕ), Polynomial.eval (↑(x11.1 x12) : ℤ) x1 =
        ∑ x12 : Fin (4 : ℕ), Polynomial.eval (↑(x11.2 x12) : ℤ) x1 ∧
        ∀ (x12 : Fin (4 : ℕ) × Fin (4 : ℕ)), x11.1 x12.1 ≠ x11.2 x12.2} |
      ∀ (x12 x13 : Fin (4 : ℕ) × Fin (4 : ℕ)), x12.1 ≠ x12.2 → x13.1 ≠ x13.2 →
        x11.1 x12.1 + x11.1 x12.2 ≠ x11.2 x13.1 + x11.2 x13.2 ∧
        x11.1 x12.1 ^ (2 : ℕ) + x11.1 x12.2 ^ (2 : ℕ) ≠ x11.2 x13.1 ^ (2 : ℕ) + x11.2 x13.2 ^ (2 : ℕ)} |
      (Finset.image x11.1 Finset.univ ∪ Finset.image x11.2 Finset.univ).card = (8 : ℕ) ∧
      ∑ x12 : Fin (4 : ℕ), x11.1 x12 ≠ ∑ x12 : Fin (4 : ℕ), x11.2 x12} |
      {x12 ∈ Finset.Icc (1 : ℤ) (Int.ofNat x6) |
        Polynomial.eval x12 x1 = Polynomial.eval (↑(x11.1 (0 : Fin (4 : ℕ))) : ℤ) x1 +
          Polynomial.eval (↑(x11.1 (1 : Fin (4 : ℕ))) : ℤ) x1 +
          Polynomial.eval (↑(x11.1 (2 : Fin (4 : ℕ))) : ℤ) x1}.card = (0 : ℕ)}.card : ℝ) ≤
        x5 * (↑x6 : ℝ) ^ x3 * (↑x8.card : ℝ) ^ (5 : ℕ)) := by
  classical
  intro f hf ε hε
  obtain ⟨C, hC, hb⟩ := natural_cubic f hf ε hε
  refine ⟨C, hC, ?_⟩
  intro M hm A ha _hsize
  have horth := EightMomentBridge.even_moment_eq_collisions A
    (fun x => f.eval (x : ℤ)) 4
  refine le_trans ?_ (horth.symm.le.trans (hb M hm A ha))
  apply Nat.cast_le.mpr
  apply Finset.card_le_card
  intro z hz
  have h₁ := (Finset.mem_filter.mp hz).1
  have h₂ := (Finset.mem_filter.mp h₁).1
  have h₃ := (Finset.mem_filter.mp h₂).1
  obtain ⟨hprod, heq, _⟩ := Finset.mem_filter.mp h₃
  exact Finset.mem_filter.mpr ⟨hprod, heq⟩

#print axioms Conjectures.Goldbach.PolynomialTripleCollisions
#print axioms Conjectures.Goldbach.PolynomialEighthMomentSupport
#print axioms GoldbachResearch.Pinned.natural_cubic
#print axioms GoldbachResearch.Pinned.sparse_cubic_eighth
#print axioms GoldbachResearch.Pinned.cut_5b31165ddb202c44682a5942
#check GoldbachResearch.Pinned.sparse_cubic_eighth

end GoldbachResearch.Pinned
