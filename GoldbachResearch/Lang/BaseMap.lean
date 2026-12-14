module

public import GoldbachResearch.Lang.Generic

/-!
The same translate and level form a generic point of the four-dimensional
base. Only the *set* B must be dense in the total graph over ℚ.
-/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

noncomputable section

variable {D : ℕ}

/-- Coordinates indexed by some i for the translates and none for the level. -/
def baseCoords {R : Type*} (v : Fin 3 → R) (N : R) : Option (Fin 3) → R
  | some i => v i
  | none => N

def basePull (P : GraphRing D) :
    MvPolynomial (Option (Fin 3)) ℚ →ₐ[ℚ] GraphRing D :=
  aeval (baseCoords (fun i => X (Sum.inl i)) P)

theorem eval_basePull {K : Type*} [CommSemiring K] [Algebra ℚ K]
    (P : GraphRing D) (v : Fin 3 → K) (u : Fin D → K)
    (p : MvPolynomial (Option (Fin 3)) ℚ) :
    aeval (Sum.elim v u) (basePull P p) =
      aeval (baseCoords v (aeval (Sum.elim v u) P)) p := by
  rw [basePull, comp_aeval_apply]
  apply congrArg (fun z : Option (Fin 3) → K => aeval z p)
  funext i
  cases i <;> simp [baseCoords]

private theorem eval_in_level (v : Fin 3 → ℚ)
    (p : MvPolynomial (Option (Fin 3)) ℚ) (t : ℚ) :
    Polynomial.eval t (aeval (baseCoords (fun i => Polynomial.C (v i))
      (Polynomial.X : Polynomial ℚ)) p) = eval (baseCoords v t) p := by
  induction p using MvPolynomial.induction_on with
  | C a => simp
  | add p q hp hq => simp only [map_add, Polynomial.eval_add, hp, hq]
  | mul_X p j hp =>
    rw [map_mul, map_mul, Polynomial.eval_mul, hp, aeval_X, eval_X]
    cases j <;> simp [baseCoords]

/-- Algebraic dominance of the graph over the translate-level base.
Infinite sections in the level direction suffice, not surjectivity on ℚ. -/
theorem basePull_injective (P : GraphRing D)
    (h : ∀ v : Fin 3 → ℚ, (Set.range fun u : Fin D → ℚ => eval (Sum.elim v u) P).Infinite) :
    Function.Injective (basePull P) := by
  apply (injective_iff_map_eq_zero _).mpr
  intro p hp
  apply MvPolynomial.funext
  intro x
  rw [map_zero]
  let v : Fin 3 → ℚ := fun i => x (some i)
  let r : Polynomial ℚ := aeval (baseCoords (fun i => Polynomial.C (v i))
    (Polynomial.X : Polynomial ℚ)) p
  have hr : r = 0 := by
    apply Polynomial.eq_zero_of_infinite_isRoot
    apply (h v).mono
    rintro _ ⟨u, rfl⟩
    change r.eval (eval (Sum.elim v u) P) = 0
    unfold r
    rw [eval_in_level]
    have he := eval_basePull P v u p
    rw [hp, map_zero] at he
    simpa only [aeval_eq_eval] using he.symm
  have hx : baseCoords v (x none) = x := by funext i; cases i <;> rfl
  have he : Polynomial.eval (x none) r = eval (baseCoords v (x none)) p :=
    eval_in_level v p (x none)
  rw [hr, Polynomial.eval_zero, hx] at he
  exact he.symm

theorem base_generic_of_dense_graph {K : Type*} [Field K] [CharZero K]
    (P : GraphRing D) (hinj : Function.Injective (basePull P))
    (v : Fin 3 → K) (N : K) (B : Set (Fin D → K))
    (hl : ∀ u ∈ B, aeval (Sum.elim v u) P = N)
    (hd : ∀ p : GraphRing D, p ≠ 0 → ∃ u ∈ B, aeval (Sum.elim v u) p ≠ 0) :
    AlgebraicIndependent ℚ (baseCoords v N) := by
  apply algebraicIndependent_iff.mpr
  intro p hp
  by_contra hn
  obtain ⟨u, hu, h⟩ := hd (basePull P p) (fun hz => hn (hinj (hz.trans (map_zero _).symm)))
  exact h (by rw [eval_basePull, hl u hu, hp])

#print axioms basePull_injective
#print axioms base_generic_of_dense_graph

end

end GoldbachResearch.Lang
