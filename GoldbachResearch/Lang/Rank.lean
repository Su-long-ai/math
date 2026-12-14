module

public import GoldbachResearch.Lang.Transversality

/-! Singularity and rank tests for the entire D-variable lift at infinity. -/

@[expose] public section

namespace GoldbachResearch.Lang

variable {K : Type*} [Field K] [CharZero K] {D : ℕ}

private theorem col_distinct {j k : Fin D} (h : j ≠ k) : j.val + 1 ≠ k.val + 1 := by
  intro he
  exact h (Fin.ext (Nat.succ.inj he))

/-- Vanishing of all normalized first partials forces the three readings to
vanish; no restriction on the support of u is assumed. -/
theorem singular_readings_zero (d : ℕ) (hd : 2 ≤ d) (u : Fin D → K) (z : Fin 3 → K)
    (hz : ∀ i, z i = ∑ j : Fin D, (u j)^d * fermatColumn K (j.val+1) i)
    (hgrad : ∀ j : Fin D, (d : K) * (u j)^(d-1) *
      (∑ i : Fin 3, (z i)^2 * fermatColumn K (j.val+1) i) = 0) :
    z = 0 := by
  classical
  have hd0 : d ≠ 0 := by omega
  have hder (j : Fin D) (hj : u j ≠ 0) :
      (∑ i : Fin 3, (z i)^2 * fermatColumn K (j.val+1) i) = 0 :=
    (mul_eq_zero.mp (hgrad j)).resolve_left
      (mul_ne_zero (Nat.cast_ne_zero.mpr hd0) (pow_ne_zero _ hj))
  by_cases h₁ : ∃ j, u j ≠ 0
  · obtain ⟨j, hj⟩ := h₁
    by_cases h₂ : ∃ k, k ≠ j ∧ u k ≠ 0
    · obtain ⟨k, hkj, hk⟩ := h₂
      by_cases h₃ : ∃ l, l ≠ j ∧ l ≠ k ∧ u l ≠ 0
      · obtain ⟨l, hlj, hlk, hl⟩ := h₃
        have hw := fermatColumns_orthogonal_zero (j.val+1) (k.val+1) (l.val+1)
          (col_distinct hkj.symm) (col_distinct hlj.symm) (col_distinct hlk.symm)
          (fun i => (z i)^2) (hder j hj) (hder k hk) (hder l hl)
        funext i
        exact eq_zero_of_pow_eq_zero (show (z i)^2 = 0 from congrFun hw i)
      · have he : z = fun i => (u j)^d * fermatColumn K (j.val+1) i +
            (u k)^d * fermatColumn K (k.val+1) i := by
          funext i
          rw [hz i]
          have hs : ({j,k} : Finset (Fin D)) ⊆ Finset.univ := Finset.subset_univ _
          rw [← Finset.sum_subset hs]
          · simp [hkj.symm]
          · intro l _ hm
            have hnl : u l = 0 := by
              by_contra hn
              exact h₃ ⟨l, fun h => hm (by simp [h]), fun h => hm (by simp [h]), hn⟩
            simp [hnl, zero_pow hd0]
        have ht := fermatColumn_pair_vanish (j.val+1) (k.val+1) (by omega) (by omega)
          (col_distinct hkj.symm) ((u j)^d) ((u k)^d)
        rw [he] at hder ⊢
        exact ht (hder j hj) (hder k hk)
    · have he (i : Fin 3) : z i = (u j)^d * fermatColumn K (j.val+1) i := by
        rw [hz i, Finset.sum_eq_single j]
        · intro k _ hkj
          have hu : u k = 0 := by
            by_contra hn
            exact h₂ ⟨k, hkj, hn⟩
          simp [hu, zero_pow hd0]
        · simp
      have hp : ((u j)^d)^2 * (∑ i : Fin 3, (fermatColumn K (j.val+1) i)^3) = 0 := by
        rw [Finset.mul_sum]
        refine Eq.trans ?_ (hder j hj)
        apply Finset.sum_congr rfl
        intro i _
        rw [he i]
        ring
      exact False.elim ((mul_ne_zero (pow_ne_zero _ (pow_ne_zero _ hj))
        (fermatColumn_not_fermat (K := K) (j.val+1))) hp)
  · funext i
    rw [hz i]
    apply Finset.sum_eq_zero
    intro j _
    have hj : u j = 0 := by
      by_contra hn
      exact h₁ ⟨j, hn⟩
    simp [hj, zero_pow hd0]

/-- The three equations defining the singular centre retain three directions
after normalizing any nonzero projective coordinate. -/
theorem fermat_zero_lift_three_others
    (d : ℕ) (hd : 2 ≤ d)
    (u : Fin D → K) (i₀ : Fin D) (hi₀ : u i₀ ≠ 0)
    (H : ∀ i : Fin 3,
      (∑ j : Fin D, (u j)^d * fermatColumn K (j.val + 1) i) = 0) :
    ∃ j k l : Fin D,
      j ≠ i₀ ∧ k ≠ i₀ ∧ l ≠ i₀ ∧ j ≠ k ∧ j ≠ l ∧ k ≠ l ∧
      u j ≠ 0 ∧ u k ≠ 0 ∧ u l ≠ 0 := by
  classical
  let S := (Finset.univ : Finset (Fin D)).filter fun j => j ≠ i₀ ∧ u j ≠ 0
  have hS {j : Fin D} : j ∈ S ↔ j ≠ i₀ ∧ u j ≠ 0 := by simp [S]
  by_cases hbig : 2 < S.card
  · obtain ⟨j, k, l, hj, hk, hl, hjk, hjl, hkl⟩ := Finset.two_lt_card_iff.mp hbig
    obtain ⟨hj₀, hju⟩ := hS.mp hj
    obtain ⟨hk₀, hku⟩ := hS.mp hk
    obtain ⟨hl₀, hlu⟩ := hS.mp hl
    exact ⟨j, k, l, hj₀, hk₀, hl₀, hjk, hjl, hkl, hju, hku, hlu⟩
  · exfalso
    have hle : S.card ≤ 2 := Nat.le_of_not_gt hbig
    have hsep {j : Fin D} (hj : j ∈ S) : j.val + 1 ≠ i₀.val + 1 :=
      col_distinct (hS.mp hj).1
    obtain ⟨a, b, ha, hb, hcover⟩ :
        ∃ a b : ℕ, a ≠ i₀.val + 1 ∧ b ≠ i₀.val + 1 ∧
          ∀ j ∈ S, j.val + 1 = a ∨ j.val + 1 = b := by
      by_cases htwo : S.card = 2
      · obtain ⟨j, k, _, he⟩ := Finset.card_eq_two.mp htwo
        have hj : j ∈ S := by rw [he]; simp
        have hk : k ∈ S := by rw [he]; simp
        refine ⟨j.val + 1, k.val + 1, hsep hj, hsep hk, ?_⟩
        intro x hx
        simp only [he, Finset.mem_insert, Finset.mem_singleton] at hx
        rcases hx with rfl | rfl
        · exact Or.inl rfl
        · exact Or.inr rfl
      · have hone : S.card ≤ 1 := by omega
        by_cases he : S.Nonempty
        · obtain ⟨j, hj⟩ := he
          refine ⟨j.val + 1, 0, hsep hj, by omega, ?_⟩
          intro k hk
          exact Or.inl (congrArg (fun x : Fin D => x.val + 1)
            (Finset.card_le_one.mp hone k hk j hj))
        · exact ⟨0, 0, by omega, by omega, fun j hj => (he ⟨j, hj⟩).elim⟩
    let t : Fin D → K := fun j => ((j.val + 1 : ℕ) : K)
    let v : Fin D → K := fun j => (u j)^d
    let aK : K := a
    let bK : K := b
    have H₀ : (∑ j : Fin D, v j) = 0 := by simpa [v, fermatColumn] using H 0
    have H₁ : (∑ j : Fin D, v j * t j) = 0 := by simpa [v, t, fermatColumn] using H 1
    have H₂ : (∑ j : Fin D, v j * (t j)^2) = 0 := by simpa [v, t, fermatColumn] using H 2
    have Hz : (∑ j : Fin D, v j * ((t j - aK) * (t j - bK))) = 0 := by
      calc
        _ = ∑ j : Fin D,
            (v j * (t j)^2 - (aK + bK) * (v j * t j) + (aK * bK) * v j) := by
          apply Finset.sum_congr rfl
          intro j _
          ring
        _ = (∑ j : Fin D, v j * (t j)^2) - (aK + bK) * (∑ j : Fin D, v j * t j) +
            (aK * bK) * (∑ j : Fin D, v j) := by
          simp only [Finset.mul_sum, Finset.sum_add_distrib, Finset.sum_sub_distrib]
        _ = 0 := by simp [H₀, H₁, H₂]
    have Hsingle : (∑ j : Fin D, v j * ((t j - aK) * (t j - bK))) =
        v i₀ * ((t i₀ - aK) * (t i₀ - bK)) := by
      apply Finset.sum_eq_single i₀
      · intro j _ hj
        by_cases hju : u j = 0
        · have hvj : v j = 0 := by
            dsimp [v]
            rw [hju, zero_pow (by omega : d ≠ 0)]
          rw [hvj, zero_mul]
        · have hjS : j ∈ S := hS.mpr ⟨hj, hju⟩
          rcases hcover j hjS with hja | hjb
          · have ht : t j = aK := congrArg (fun n : ℕ => (n : K)) hja
            simp [ht]
          · have ht : t j = bK := congrArg (fun n : ℕ => (n : K)) hjb
            simp [ht]
      · simp
    have hta : t i₀ - aK ≠ 0 := sub_ne_zero.mpr (fun e => ha (Nat.cast_inj.mp e.symm))
    have htb : t i₀ - bK ≠ 0 := sub_ne_zero.mpr (fun e => hb (Nat.cast_inj.mp e.symm))
    have hv₀ : v i₀ ≠ 0 := pow_ne_zero d hi₀
    exact (mul_ne_zero hv₀ (mul_ne_zero hta htb)) (Hsingle.symm.trans Hz)

/-- The left kernel of the three-row derivative minor in an affine chart is zero. -/
theorem pivot_chart_full_rank (d : ℕ) (hd : 2 ≤ d)
    (u : Fin D → K) (i₀ : Fin D) (hi₀ : u i₀ ≠ 0)
    (H : ∀ i : Fin 3,
      (∑ j : Fin D, (u j)^d * fermatColumn K (j.val + 1) i) = 0)
    (w : Fin 3 → K)
    (hw : ∀ j : Fin D, j ≠ i₀ → (d : K) * (u j)^(d-1) *
      (∑ i : Fin 3, w i * fermatColumn K (j.val+1) i) = 0) :
    w = 0 := by
  obtain ⟨j,k,l,hj,hk,hl,hjk,hjl,hkl,uj,uk,ul⟩ :=
    fermat_zero_lift_three_others d hd u i₀ hi₀ H
  have hder (a : Fin D) (ha : a ≠ i₀) (ua : u a ≠ 0) :
      (∑ i : Fin 3, w i * fermatColumn K (a.val+1) i) = 0 :=
    (mul_eq_zero.mp (hw a ha)).resolve_left
      (mul_ne_zero (Nat.cast_ne_zero.mpr (by omega : d ≠ 0)) (pow_ne_zero _ ua))
  exact fermatColumns_orthogonal_zero (j.val+1) (k.val+1) (l.val+1)
    (col_distinct hjk) (col_distinct hjl) (col_distinct hkl) w
    (hder j hj uj) (hder k hk uk) (hder l hl ul)

#print axioms singular_readings_zero
#print axioms pivot_chart_full_rank

end GoldbachResearch.Lang
