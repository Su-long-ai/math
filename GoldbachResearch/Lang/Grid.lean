module

public import GoldbachResearch.Lang.Octets

/-! The exceptional triples are paid just once, over the actual sparse alphabet. -/

open scoped NNRat

@[expose] public section

namespace GoldbachResearch.Lang

private def natIntEmb : ℕ ↪ ℤ :=
  ⟨fun x => (x : ℤ), by intro x y h; exact Int.ofNat.inj h⟩

theorem triple_exception_grid (A : Finset ℕ) (H : MvPolynomial (Fin 3) ℤ)
    (hH : H ≠ 0) :
    ((triples A).filter fun x => MvPolynomial.eval (fun i => (x i : ℤ)) H = 0).card ≤
      H.totalDegree * A.card ^ 2 := by
  classical
  rcases A.eq_empty_or_nonempty with rfl | hA
  · have ht : triples (∅ : Finset ℕ) = ∅ := by
      apply Finset.eq_empty_iff_forall_notMem.mpr
      intro x hx
      change x ∈ Fintype.piFinset (fun _ : Fin 3 => (∅ : Finset ℕ)) at hx
      simpa using (Fintype.mem_piFinset.mp hx 0)
    simp [ht]
  · let B := A.map natIntEmb
    let j : (Fin 3 → ℕ) ↪ (Fin 3 → ℤ) :=
      ⟨fun x i => (x i : ℤ), by
        intro x y h
        funext i
        exact Int.ofNat.inj (congrFun h i)⟩
    let G := (triples A).filter fun x => MvPolynomial.eval (fun i => (x i : ℤ)) H = 0
    let J := (Fintype.piFinset fun _ : Fin 3 => B).filter fun x => MvPolynomial.eval x H = 0
    have hsub : G.map j ⊆ J := by
      intro z hz
      obtain ⟨x, hx, rfl⟩ := Finset.mem_map.mp hz
      have hh : x ∈ triples A ∧ MvPolynomial.eval (fun i => (x i : ℤ)) H = 0 :=
        Finset.mem_filter.mp hx
      have hm := hh.1
      change x ∈ Fintype.piFinset (fun _ : Fin 3 => A) at hm
      exact Finset.mem_filter.mpr ⟨Fintype.mem_piFinset.mpr (fun i =>
        Finset.mem_map.mpr ⟨x i, Fintype.mem_piFinset.mp hm i, rfl⟩), hh.2⟩
    have hBc : B.card = A.card := Finset.card_map _
    have hBp : 0 < B.card := by rw [hBc]; exact Finset.card_pos.mpr hA
    have hq : (0 : ℚ≥0) < B.card := by exact_mod_cast hBp
    have hz := MvPolynomial.schwartz_zippel_totalDegree hH B
    change (J.card : ℚ≥0) / (B.card : ℚ≥0)^3 ≤
      (H.totalDegree : ℚ≥0) / (B.card : ℚ≥0) at hz
    have hjq : (J.card : ℚ≥0) ≤ (H.totalDegree : ℚ≥0) * (B.card : ℚ≥0)^2 := by
      calc
        _ ≤ (H.totalDegree : ℚ≥0) / B.card * (B.card : ℚ≥0)^3 :=
          (div_le_iff₀ (pow_pos hq 3)).mp hz
        _ = _ := by rw [pow_succ' _ 2, ← mul_assoc, div_mul_cancel₀ _ hq.ne']
    have hj : J.card ≤ H.totalDegree * B.card^2 := by exact_mod_cast hjq
    calc
      G.card = (G.map j).card := (Finset.card_map _).symm
      _ ≤ J.card := Finset.card_le_card hsub
      _ ≤ H.totalDegree * A.card^2 := by simpa only [hBc] using hj

theorem cubic_single_fiber (A : Finset ℕ) (f : Polynomial ℤ)
    (hf : f.natDegree = 3) (N : ℤ) :
    (A.filter fun x : ℕ => f.eval (x : ℤ) = N).card ≤ 3 := by
  classical
  let S := A.filter fun x : ℕ => f.eval (x : ℤ) = N
  have hf0 : f ≠ 0 := by intro h; simp [h] at hf
  have hd : 0 < f.degree := by
    rw [Polynomial.degree_eq_natDegree hf0, hf]
    decide
  have hs : S.map natIntEmb ⊆ (f - Polynomial.C N).roots.toFinset := by
    intro y hy
    obtain ⟨x, hx, rfl⟩ := Finset.mem_map.mp hy
    apply Multiset.mem_toFinset.mpr
    exact (Polynomial.mem_roots_sub_C hd).mpr (Finset.mem_filter.mp hx).2
  calc
    S.card = (S.map natIntEmb).card := (Finset.card_map _).symm
    _ ≤ (f - Polynomial.C N).roots.toFinset.card := Finset.card_le_card hs
    _ ≤ (f - Polynomial.C N).roots.card := Multiset.toFinset_card_le _
    _ ≤ 3 := (Polynomial.card_roots_sub_C' (a := N) hd).trans (le_of_eq hf)

end GoldbachResearch.Lang
