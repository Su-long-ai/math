module

public import GoldbachResearch.Lang.DoubleCount

/-! At least half of each surviving source's lifts avoid the exceptional hypersurface. -/

open scoped NNRat

@[expose] public section

namespace GoldbachResearch.Lang

noncomputable section

def rawBox (D Q : ℕ) : Finset (Fin D → ℤ) :=
  Fintype.piFinset fun _ : Fin D => Finset.Icc (1 : ℤ) (Q : ℤ)

theorem rawBox_card (D Q : ℕ) : (rawBox D Q).card = Q^D := by
  rw [rawBox, Fintype.card_piFinset_const, Int.card_Icc]
  simp

def shiftBox (B : ℕ) : Finset (Fin 3 → ℤ) :=
  Fintype.piFinset fun _ : Fin 3 => Finset.Icc (-(B : ℤ)) (B : ℤ)

theorem shiftBox_card (B : ℕ) : (shiftBox B).card = (2 * B + 1)^3 := by
  rw [shiftBox, Fintype.card_piFinset_const, Int.card_Icc]
  congr 1
  omega

theorem rawBox_half {D Q K : ℕ} (hQ : 0 < Q) (hK : 2*K ≤ Q)
    (p : MvPolynomial (Fin D) ℤ) (hp : p ≠ 0) (hd : p.totalDegree ≤ K) :
    (rawBox D Q).card ≤ 2 * ((rawBox D Q).filter fun u => MvPolynomial.eval u p ≠ 0).card := by
  let S := Finset.Icc (1 : ℤ) (Q : ℤ)
  let Z := (rawBox D Q).filter fun u => MvPolynomial.eval u p = 0
  have hc : S.card = Q := by simp [S, Int.card_Icc]
  have hz := MvPolynomial.schwartz_zippel_totalDegree hp S
  change (Z.card : ℚ≥0) / (S.card : ℚ≥0)^D ≤ (p.totalDegree : ℚ≥0) / (S.card : ℚ≥0) at hz
  rw [hc] at hz
  have hq : (0 : ℚ≥0) < (Q : ℚ≥0) := by exact_mod_cast hQ
  have hz' : Z.card * Q ≤ p.totalDegree * Q^D := by
    exact_mod_cast (div_le_div_iff₀ (pow_pos hq D) hq).mp hz
  have hhalf : 2 * Z.card ≤ Q^D := by
    apply Nat.le_of_mul_le_mul_right _ hQ
    calc
      _ = 2 * (Z.card * Q) := by rw [Nat.mul_assoc]
      _ ≤ 2 * (p.totalDegree * Q^D) := Nat.mul_le_mul_left _ hz'
      _ = (2 * p.totalDegree) * Q^D := (Nat.mul_assoc _ _ _).symm
      _ ≤ Q * Q^D := Nat.mul_le_mul_right _ ((Nat.mul_le_mul_left 2 hd).trans hK)
      _ = _ := Nat.mul_comm _ _
  have hsum := Finset.card_filter_add_card_filter_not (s := rawBox D Q)
    (fun u => MvPolynomial.eval u p = 0)
  change Z.card + ((rawBox D Q).filter fun u => MvPolynomial.eval u p ≠ 0).card =
    (rawBox D Q).card at hsum
  rw [← rawBox_card] at hhalf
  omega

end

end GoldbachResearch.Lang
