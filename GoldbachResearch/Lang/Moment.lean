module

public import GoldbachResearch.Lang.FromLift
public import GoldbachResearch.Lang.Columns
public import GoldbachResearch.Lang.Specialize
public import GoldbachResearch.Lang.Orthogonality

/-!
The only remaining input is an explicit uniform open of the lifted family.
It involves no height, sparse set, prime choice, moment or exceptional-root budget.
See notes/original-cubic-lang-global-argument.md, §§2.1–2.3, for its paper proof.
-/

@[expose] public section

namespace GoldbachResearch.Lang

noncomputable section

/-- One fixed open before varying both the translate v and the level N. -/
def UniformGraph (f : Polynomial ℤ) : Prop :=
  ∀ d : ℕ, 2 ≤ d →
    ∃ C : Fin 3 → Fin (3*d-2) → ℤ,
    ∃ g : MvPolynomial (Fin 3 ⊕ Fin (3*d-2)) ℤ, g ≠ 0 ∧
    ∃ K : ℕ, ∀ (N : ℤ) (v : Fin 3 → ℤ) (S : Finset (Fin (3*d-2) → ℤ)),
      (∀ u ∈ S, (∑ i : Fin 3, f.eval (v i + L d (3*d-2) C u i)) = N ∧
        MvPolynomial.eval (Sum.elim v u) g ≠ 0) → S.card ≤ K

theorem UniformGraph.lifts {f : Polynomial ℤ} (h : UniformGraph f) (d : ℕ) (hd : 2 ≤ d) :
    Nonempty (LiftData f d) := by
  classical
  obtain ⟨C, g, hg, K₁, hunif⟩ := h d hd
  obtain ⟨H, hH, K₂, hspec⟩ := exists_lift_exception (Lp d (3*d-2) C) g hg
  obtain ⟨K₃, htrans⟩ := bounded_L_translates d (3*d-2) C
  let K := K₁ + K₂ + K₃
  have h₁ : K₁ ≤ K := by dsimp [K]; omega
  have h₂ : K₂ ≤ K := by dsimp [K]; omega
  have h₃ : K₃ ≤ K := by dsimp [K]; omega
  refine ⟨⟨K, H, L d (3*d-2) C,
    fun x => liftSpecialize (Lp d (3*d-2) C) (fun i => (x i : ℤ)) g,
    hH, fun x => (hspec _).1.trans h₂, fun x => (hspec _).2, ?_, ?_⟩⟩
  · intro Q hQ x hx u hu i
    have hu' (j : Fin (3*d-2)) : 1 ≤ u j ∧ u j ≤ (Q : ℤ) :=
      Finset.mem_Icc.mp (Fintype.mem_piFinset.mp hu j)
    refine (htrans Q hQ x hx u hu' i).trans ?_
    exact_mod_cast Nat.mul_le_mul_right (Q^d) h₃
  · intro N v T hT
    have recover (z : (Fin 3 → ℕ) × (Fin (3*d-2) → ℤ)) (hz : z ∈ T) (i : Fin 3) :
        (z.1 i : ℤ) = v i + L d (3*d-2) C z.2 i :=
      sub_eq_iff_eq_add.mp (congrFun (hT z hz).2.2 i)
    have hinj : Set.InjOn Prod.snd (T : Set ((Fin 3 → ℕ) × (Fin (3*d-2) → ℤ))) := by
      intro z hz w hw he
      refine Prod.ext ?_ he
      funext i
      apply Int.ofNat.inj
      change (z.1 i : ℤ) = (w.1 i : ℤ)
      change z.2 = w.2 at he
      rw [recover z hz, recover w hw, he]
    rw [← Finset.card_image_of_injOn hinj]
    refine le_trans (hunif N v _ ?_) h₁
    intro u hu
    obtain ⟨z, hz, rfl⟩ := Finset.mem_image.mp hu
    obtain ⟨heq, hok, hvc⟩ := hT z hz
    constructor
    · unfold level at heq
      simpa only [recover z hz] using heq
    · rw [eval_liftSpecialize] at hok
      simp only [eval_Lp] at hok
      rw [hvc] at hok
      exact hok

theorem scalar_octets_of_uniform_graph (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (h : UniformGraph f) (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℕ, 1 ≤ M → ∀ A ⊆ Finset.Icc 1 M,
      ((collisions f A).card : ℝ) ≤ C * (M : ℝ)^ε * (A.card : ℝ)^5 :=
  scalar_octets_of_lifts hf h.lifts ε hε

theorem eighth_of_uniform_graph (f : Polynomial ℤ) (hf : f.natDegree = 3)
    (h : UniformGraph f) (ε : ℝ) (hε : 0 < ε) :
    ∃ C : ℝ, 0 < C ∧ ∀ M : ℕ, 1 ≤ M → ∀ A ⊆ Finset.Icc 1 M,
      (∫ θ in (0 : ℝ)..1,
        ‖∑ x ∈ A, Complex.exp (2 * (Real.pi : ℂ) * Complex.I * (θ : ℂ) *
          ((f.eval (x : ℤ) : ℤ) : ℂ))‖ ^ 8) ≤ C * (M : ℝ)^ε * (A.card : ℝ)^5 := by
  obtain ⟨C, hc, hbound⟩ := scalar_octets_of_uniform_graph f hf h ε hε
  refine ⟨C, hc, ?_⟩
  intro M hM A hA
  rw [integral_eighth_eq_card_octets A (fun t : ℕ => f.eval (t : ℤ))]
  exact hbound M hM A hA

#print axioms scalar_octets_of_uniform_graph
#print axioms eighth_of_uniform_graph

end

end GoldbachResearch.Lang
