module

public import GoldbachResearch.Lang.Arithmetic
public import GoldbachResearch.Lang.Grid
public import GoldbachResearch.Lang.Boxes

/-!
The count after specializing the open in the lifted family.  The finite geometric
hypothesis is isolated in LiftData; it is not an assumption about octets.
-/

@[expose] public section

namespace GoldbachResearch.Lang

noncomputable section

structure LiftData (f : Polynomial ℤ) (d : ℕ) where
  K : ℕ
  H : MvPolynomial (Fin 3) ℤ
  shift : (Fin (3*d-2) → ℤ) → (Fin 3 → ℤ)
  g : (Fin 3 → ℕ) → MvPolynomial (Fin (3*d-2)) ℤ
  hH : H ≠ 0
  hdeg : ∀ x, (g x).totalDegree ≤ K
  hnonzero : ∀ x, MvPolynomial.eval (fun i => (x i : ℤ)) H ≠ 0 → g x ≠ 0
  htranslate : ∀ Q : ℕ, 0 < Q →
    ∀ x : Fin 3 → ℕ, (∀ i, x i ≤ Q^d) →
    ∀ u ∈ rawBox (3*d-2) Q, ∀ i, |(x i : ℤ) - shift u i| ≤ ((K*Q^d : ℕ) : ℤ)
  huniform : ∀ N : ℤ, ∀ v : Fin 3 → ℤ,
    ∀ T : Finset ((Fin 3 → ℕ) × (Fin (3*d-2) → ℤ)),
    (∀ z ∈ T, level (fun x : ℕ => f.eval (x : ℤ)) z.1 = N ∧
      MvPolynomial.eval z.2 (g z.1) ≠ 0 ∧ (fun i => (z.1 i : ℤ) - shift z.2 i) = v) →
      T.card ≤ K

def exceptions (A : Finset ℕ) (H : MvPolynomial (Fin 3) ℤ) :=
  (triples A).filter fun x => MvPolynomial.eval (fun i => (x i : ℤ)) H = 0

theorem count_good_triples {f : Polynomial ℤ} {d : ℕ} (hd : 2 ≤ d)
    (l : LiftData f d) (Q : ℕ) (hQ : 0 < Q) (hK : 2*l.K ≤ Q)
    (A : Finset ℕ) (hA : ∀ a ∈ A, a ≤ Q^d) (N : ℤ) :
    ((triples A).filter fun x => x ∉ exceptions A l.H ∧
      level (fun t : ℕ => f.eval (t : ℤ)) x = N).card ≤
      2*l.K * (2*l.K+1)^3 * Q^2 := by
  classical
  let X := (triples A).filter fun x => x ∉ exceptions A l.H ∧
    level (fun t : ℕ => f.eval (t : ℤ)) x = N
  let U := rawBox (3*d-2) Q
  let V := shiftBox (l.K*Q^d)
  let v : ((Fin 3 → ℕ) × (Fin (3*d-2) → ℤ)) → (Fin 3 → ℤ) :=
    fun z i => (z.1 i : ℤ) - l.shift z.2 i
  have hdc : X.card * U.card ≤ 2*l.K * V.card := by
    apply lift_double_count X U V (fun x u => MvPolynomial.eval u (l.g x) ≠ 0) v l.K
    · intro x hx
      obtain ⟨ht, hn, _⟩ := Finset.mem_filter.mp hx
      have hp : MvPolynomial.eval (fun i => (x i : ℤ)) l.H ≠ 0 := by
        intro he
        exact hn (Finset.mem_filter.mpr ⟨ht, he⟩)
      exact rawBox_half hQ hK (l.g x) (l.hnonzero x hp) (l.hdeg x)
    · intro x hx u hu _
      have ht : x ∈ triples A := (Finset.mem_filter.mp hx).1
      have hxb (i : Fin 3) : x i ≤ Q^d := hA _ (Fintype.mem_piFinset.mp ht i)
      apply Fintype.mem_piFinset.mpr
      intro i
      exact Finset.mem_Icc.mpr (abs_le.mp (l.htranslate Q hQ x hxb u hu i))
    · intro c _
      apply l.huniform N c
      intro z hz
      obtain ⟨hzp, hok, hvc⟩ := Finset.mem_filter.mp hz
      have hzx : z.1 ∈ X := (Finset.mem_product.mp hzp).1
      exact ⟨(Finset.mem_filter.mp hzx).2.2, hok, hvc⟩
  dsimp only [U, V] at hdc
  rw [rawBox_card, shiftBox_card, ← Nat.mul_assoc 2 l.K] at hdc
  exact lift_double_count_bound l.K Q d X.card hd hQ hdc

def collisions (f : Polynomial ℤ) (A : Finset ℕ) :=
  ((quads A) ×ˢ (quads A)).filter fun z =>
    level (fun t : ℕ => f.eval (t : ℤ)) z.1 = level (fun t : ℕ => f.eval (t : ℤ)) z.2

theorem octets_le_of_lift {f : Polynomial ℤ} (hf : f.natDegree = 3) {d : ℕ} (hd : 2 ≤ d)
    (l : LiftData f d) (Q : ℕ) (hQ : 0 < Q) (hK : 2*l.K ≤ Q)
    (A : Finset ℕ) (hA : ∀ a ∈ A, a ≤ Q^d) :
    (collisions f A).card ≤
      (2 * (2*l.K * (2*l.K+1)^3) * Q^2 + 3 * l.H.totalDegree^2) * A.card^5 := by
  have hb : (exceptions A l.H).card ≤ l.H.totalDegree * A.card^2 :=
    triple_exception_grid A _ l.hH
  refine (card_eighth_le_good_bad A (fun t : ℕ => f.eval (t : ℤ)) (exceptions A l.H) _
    (count_good_triples hd l Q hQ hK A hA) (cubic_single_fiber A f hf)).trans ?_
  calc
    _ ≤ 2 * (2*l.K * (2*l.K+1)^3 * Q^2) * A.card^5 +
        3 * (l.H.totalDegree * A.card^2)^2 * A.card :=
      Nat.add_le_add le_rfl (Nat.mul_le_mul_right _ (Nat.mul_le_mul_left _ (Nat.pow_le_pow_left hb 2)))
    _ = _ := by ring

/-- All ordered octets, before any of the narrower filters in the scalar cut. -/
theorem scalar_octets_of_lifts {f : Polynomial ℤ} (hf : f.natDegree = 3)
    (hlifts : ∀ d : ℕ, 2 ≤ d → Nonempty (LiftData f d)) (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℕ, 1 ≤ M → ∀ A ⊆ Finset.Icc 1 M,
      ((collisions f A).card : ℝ) ≤ C * (M : ℝ)^ε * (A.card : ℝ)^5 := by
  obtain ⟨d, hd, hchoose⟩ := choose_lift_degree ε hε
  obtain ⟨l⟩ := hlifts d hd
  let B : ℕ := 2 * (2*l.K * (2*l.K+1)^3)
  let Z : ℕ := 3 * l.H.totalDegree^2
  refine ⟨(B : ℝ)*(2*(l.K : ℝ)+2)^2 + (Z : ℝ) + 1, by positivity, ?_⟩
  intro M hM A hA
  obtain ⟨Q, hQ, hK, hMqd, hQ2⟩ := hchoose l.K M hM
  have hA' (a : ℕ) (ha : a ∈ A) : a ≤ Q^d := (Finset.mem_Icc.mp (hA ha)).2.trans hMqd
  have hn : (collisions f A).card ≤ (B * Q^2 + Z) * A.card^5 :=
    octets_le_of_lift hf hd l Q hQ hK A hA'
  have hm1 : (1 : ℝ) ≤ (M : ℝ) := by exact_mod_cast hM
  have hmε : (1 : ℝ) ≤ (M : ℝ)^ε := Real.one_le_rpow hm1 hε.le
  calc
    _ ≤ ((B : ℝ) * (Q : ℝ)^2 + (Z : ℝ)) * (A.card : ℝ)^5 := by exact_mod_cast hn
    _ ≤ ((B : ℝ) * ((2*(l.K : ℝ)+2)^2 * (M : ℝ)^ε) +
        ((Z : ℝ) + 1)*(M : ℝ)^ε) * (A.card : ℝ)^5 := by
      refine mul_le_mul_of_nonneg_right (add_le_add ?_ ?_) (by positivity)
      · exact mul_le_mul_of_nonneg_left hQ2 (by positivity)
      · exact (le_add_of_nonneg_right zero_le_one).trans
          (le_mul_of_one_le_right (by positivity) hmε)
    _ = _ := by ring

#print axioms scalar_octets_of_lifts

end

end GoldbachResearch.Lang
