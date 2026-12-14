module

public import GoldbachResearch.Lang.GraphPoly
public import GoldbachResearch.Lang.BaseMap
public import GoldbachResearch.Lang.Partials

/-! Use exactly the integral columns from the infinity test. -/

@[expose] public section

namespace GoldbachResearch.Lang

theorem cubic_diagonal_levels_infinite (v : Fin 3 → ℚ) (f : Polynomial ℤ)
    (hf : f.natDegree = 3) (d : ℕ) (hd : 2 ≤ d) :
    (Set.range (fun t : ℚ =>
      ∑ i : Fin 3, (f.map (Int.castRingHom ℚ)).eval (v i + t^d))).Infinite := by
  classical
  let F : Polynomial ℚ := f.map (Int.castRingHom ℚ)
  let q (i : Fin 3) : Polynomial ℚ := Polynomial.X ^ d + Polynomial.C (v i)
  let P : Polynomial ℚ := ∑ i : Fin 3, F.comp (q i)
  have hdpos : 0 < d := by omega
  have hinj : Function.Injective (Int.castRingHom ℚ) := by
    intro x y h
    exact_mod_cast (show (x : ℚ) = (y : ℚ) from h)
  have hFdeg : F.natDegree = 3 :=
    (Polynomial.natDegree_map_eq_of_injective hinj f).trans hf
  have hFne : F ≠ 0 := by
    intro h
    simp [h] at hFdeg
  have hFlead : F.leadingCoeff ≠ 0 := Polynomial.leadingCoeff_ne_zero.mpr hFne
  have hqdeg (i : Fin 3) : (q i).natDegree = d := Polynomial.natDegree_X_pow_add_C
  have hqlead (i : Fin 3) : (q i).leadingCoeff = 1 :=
    Polynomial.leadingCoeff_X_pow_add_C hdpos
  have hc (i : Fin 3) : (F.comp (q i)).coeff (3*d) = F.leadingCoeff := by
    have hq0 : (q i).natDegree ≠ 0 := by rw [hqdeg i]; exact hdpos.ne'
    simpa only [hFdeg, hqdeg i, hqlead i, one_pow, mul_one] using
      (Polynomial.coeff_comp_degree_mul_degree (p := F) (q := q i) hq0)
  have hpcoeff : P.coeff (3*d) ≠ 0 := by
    change (∑ i : Fin 3, F.comp (q i)).coeff (3*d) ≠ 0
    rw [Polynomial.finsetSum_coeff]
    simp only [hc]
    rw [show (∑ _i : Fin 3, F.leadingCoeff) = (3 : ℚ) * F.leadingCoeff by
      simp [nsmul_eq_mul]]
    exact mul_ne_zero (by norm_num) hFlead
  have hpdeg : P.natDegree ≠ 0 := by
    intro hp0
    exact hpcoeff (Polynomial.coeff_eq_zero_of_natDegree_lt (by omega))
  have heval (t : ℚ) : P.eval t = ∑ i : Fin 3, F.eval (v i + t^d) := by
    change (∑ i : Fin 3, F.comp (q i)).eval t = _
    rw [Polynomial.eval_finsetSum]
    refine Finset.sum_congr rfl fun i _ => ?_
    simp only [Polynomial.eval_comp, q, Polynomial.eval_add, Polynomial.eval_pow,
      Polynomial.eval_X, Polynomial.eval_C, add_comm]
  change (Set.range (fun t : ℚ => ∑ i : Fin 3, F.eval (v i + t^d))).Infinite
  rw [show (fun t : ℚ => ∑ i : Fin 3, F.eval (v i + t^d)) = P.eval from
    funext (fun t => (heval t).symm)]
  intro hfin
  let : Filter.TendstoCofinite P.eval :=
    Polynomial.tendstoCofinite_of_natDegree_ne_zero P hpdeg
  have hb := Filter.TendstoCofinite.finite_preimage P.eval hfin
  exact (Set.infinite_univ : (Set.univ : Set ℚ).Infinite) (hb.subset (by
    intro t _
    exact ⟨t, rfl⟩))

def fermatMatrix (D : ℕ) (i : Fin 3) (j : Fin D) : ℤ :=
  fermatColumn ℤ (j.val+1) i

theorem fermatMatrix_cast (K : Type*) [Field K] (D : ℕ) (i : Fin 3) (j : Fin D) :
    (fermatMatrix D i j : K) = fermatColumn K (j.val+1) i := by
  fin_cases i <;> simp [fermatMatrix, fermatColumn]

theorem fermatGraph_injective (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (d : ℕ) (hd : 2 ≤ d) (D : ℕ) (hD : 0 < D) :
    Function.Injective (basePull (graphPoly f d D (fermatMatrix D))) := by
  apply basePull_injective
  intro v
  apply (cubic_diagonal_levels_infinite v f hf d hd).mono
  rintro _ ⟨t, rfl⟩
  let j : Fin D := ⟨0, hD⟩
  let u : Fin D → ℚ := fun k => if k = j then t else 0
  refine ⟨u, ?_⟩
  dsimp only
  rw [eval_graphPoly]
  apply Finset.sum_congr rfl
  intro i _
  have he : rationalL d D (fermatMatrix D) u i = t^d := by
    rw [rationalL, Finset.sum_eq_single j]
    · rw [fermatMatrix_cast]
      fin_cases i <;> simp [u, j, fermatColumn]
    · intro k _ hkj
      simp [u, hkj, zero_pow (by omega : d ≠ 0)]
    · simp
  rw [he]

#print axioms fermatGraph_injective

end GoldbachResearch.Lang
