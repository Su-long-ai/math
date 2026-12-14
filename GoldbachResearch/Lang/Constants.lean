module

public import GoldbachResearch.Lang.Reflects

/-!
No new algebraic constants occur in a field reflecting finite rational
tests. Consequently finitely generated intermediate fields stay regular over ℚ.
-/

@[expose] public section

namespace GoldbachResearch.Lang

open MvPolynomial

variable {K : Type} [Field K] [CharZero K]

private theorem promote_univariate (f : Polynomial ℚ) (x : Fin 1 → K) :
    aeval x (Polynomial.aeval (X (0 : Fin 1) : MvPolynomial (Fin 1) ℚ) f) =
      Polynomial.aeval (x 0) f := by
  rw [← Polynomial.aeval_algHom_apply (MvPolynomial.aeval x)]
  simp

/-- Testing all rational roots of one polynomial at once prevents an extraneous
algebraic constant in the auxiliary field. -/
theorem ReflectsQ.no_new_constants (h : ReflectsQ K) (x : K) (hx : IsAlgebraic ℚ x) :
    ∃ a : ℚ, algebraMap ℚ K a = x := by
  classical
  obtain ⟨f, hf, hfx⟩ := hx
  let p : MvPolynomial (Fin 1) ℚ := Polynomial.aeval (X (0 : Fin 1)) f
  let q : ℚ → MvPolynomial (Fin 1) ℚ := fun a => X 0 - C a
  let R := f.roots.toFinset
  obtain ⟨y, hy⟩ := h 1 (fun _ => x) (insert p (R.image q))
  have hpx : aeval (fun _ : Fin 1 => x) p = 0 :=
    (promote_univariate f (fun _ => x)).trans hfx
  have hpy : eval y p = 0 := (hy p (Finset.mem_insert_self _ _)).mpr hpx
  have hroot : f.eval (y 0) = 0 := by
    have he : eval y p = f.eval (y 0) := by simpa [p] using promote_univariate f y
    exact he.symm.trans hpy
  have hm : y 0 ∈ R := Multiset.mem_toFinset.mpr ((Polynomial.mem_roots hf).mpr hroot)
  have hq : q (y 0) ∈ insert p (R.image q) :=
    Finset.mem_insert_of_mem (Finset.mem_image_of_mem q hm)
  have hz := (hy (q (y 0)) hq).mp (by simp [q])
  refine ⟨y 0, ?_⟩
  simpa [q, sub_eq_zero, eq_comm] using hz

#print axioms ReflectsQ.no_new_constants

end GoldbachResearch.Lang
