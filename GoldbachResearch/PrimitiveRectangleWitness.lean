import GoldbachResearch.Resultant

namespace GoldbachResearch

/-- The six ordered chord pairs of the two-parameter rectangle family. -/
structure PrimitiveRectangleChords (R : Type*) where
  first : R × R
  second : R × R
  third : R × R
  fourth : R × R
  fifth : R × R
  sixth : R × R

def primitiveRectangleChords {R : Type*} [CommRing R] (m n : R) :
    PrimitiveRectangleChords R :=
  ⟨(m - 8 * n, 6 * m + 7 * n),
    (4 * m - 5 * n, 4 * m + 9 * n),
    (m, 6 * m + n),
    (2 * m - 7 * n, 5 * m + 8 * n),
    (3 * m + 2 * n, 5 * m + 2 * n),
    (5 * m, 2 * m - n)⟩

def primitiveRectangleChordValue {R : Type*} [CommRing R] (p : R × R) : R :=
  p.1 ^ 3 - p.2 ^ 3

/-- The three homogeneous polynomial identities for the oriented values
`E₁, …, E₆`. -/
theorem primitiveRectangle_chordRelations {R : Type*} [CommRing R] (m n : R) :
    let p := primitiveRectangleChords m n
    let E₁ := primitiveRectangleChordValue p.first
    let E₂ := primitiveRectangleChordValue p.second
    let E₃ := primitiveRectangleChordValue p.third
    let E₄ := primitiveRectangleChordValue p.fourth
    let E₅ := primitiveRectangleChordValue p.fifth
    let E₆ := primitiveRectangleChordValue p.sixth
    E₁ - E₂ = E₃ ∧ E₁ - E₄ = E₅ ∧ E₂ - E₄ = E₆ := by
  dsimp [primitiveRectangleChords, primitiveRectangleChordValue]
  exact ⟨by ring, by ring, by ring⟩

/-- The specialization `m = 10*s + 1, n = s` gives the prescribed four
corners under the identification `(z,h,k) = (E₁,E₂,-E₅)`. -/
theorem primitiveRectangle_specializedCorners (s : ℤ) :
    let p := primitiveRectangleChords (10 * s + 1) s
    let z := primitiveRectangleChordValue p.first
    let h := primitiveRectangleChordValue p.second
    let k := -primitiveRectangleChordValue p.fifth
    z - h = primitiveRectangleChordValue p.third ∧
      z + k = primitiveRectangleChordValue p.fourth ∧
      z - h + k = -primitiveRectangleChordValue p.sixth := by
  obtain ⟨h₁, h₂, h₃⟩ := primitiveRectangle_chordRelations (10 * s + 1) s
  dsimp only at h₁ h₂ h₃ ⊢
  exact ⟨h₁, by omega, by omega⟩

/-- The twelve specialized endpoints, displayed in increasing order for
`s > 0`, are pairwise distinct. -/
theorem primitiveRectangle_specializedRoots_pairwise (s : ℤ) (hs : 0 < s) :
    let p := primitiveRectangleChords (10 * s + 1) s
    ([p.first.1, p.third.1, p.fourth.1, p.sixth.2, p.fifth.1, p.second.1,
      p.second.2, p.sixth.1, p.fifth.2, p.fourth.2, p.third.2, p.first.2] : List ℤ).Pairwise
      (· < ·) := by
  dsimp [primitiveRectangleChords]
  simp [List.pairwise_cons]
  omega

/-- An exact Bézout certificate for two specialized horizontal chord
lengths. It bounds any common divisor of all six horizontal lengths by two;
it is not a statement about the gcd of the cubic values. -/
theorem primitiveRectangle_horizontalBezout (s : ℤ) :
    let p := primitiveRectangleChords (10 * s + 1) s
    31 * (p.fifth.2 - p.fifth.1) - 20 * (p.sixth.1 - p.sixth.2) = 2 := by
  dsimp [primitiveRectangleChords]
  ring

/-- Three specialized cubic values admit a polynomial Bézout certificate
with constant 14. This is a common-divisor bound, not a pairwise-coprimality
claim. -/
theorem primitiveRectangle_cubicBezout (s : ℤ) :
    let p := primitiveRectangleChords (10 * s + 1) s
    (179042 * s ^ 2 + 36851 * s + 1911) * primitiveRectangleChordValue p.second +
      (-8668 * s ^ 2 + 19646 * s + 2114) * primitiveRectangleChordValue p.third +
      (-105980 * s ^ 2 - 53987 * s - 4638) * primitiveRectangleChordValue p.fifth =
        14 := by
  dsimp [primitiveRectangleChords, primitiveRectangleChordValue]
  ring

/-- Every common divisor of all six cubic chord values divides 14, since
already the second, third and fifth values share this property. -/
theorem primitiveRectangle_commonCubicDivisor_dvd_fourteen (s g : ℤ) :
    let p := primitiveRectangleChords (10 * s + 1) s
    g ∣ primitiveRectangleChordValue p.second →
      g ∣ primitiveRectangleChordValue p.third →
      g ∣ primitiveRectangleChordValue p.fifth →
      g ∣ (14 : ℤ) := by
  dsimp only
  intro h₂ h₃ h₅
  have hB := primitiveRectangle_cubicBezout s
  dsimp only at hB
  rw [← hB]
  exact Int.dvd_add (Int.dvd_add (Int.dvd_mul_of_dvd_right h₂) (Int.dvd_mul_of_dvd_right h₃))
    (Int.dvd_mul_of_dvd_right h₅)

end GoldbachResearch
