import GoldbachResearch.Resultant

namespace GoldbachResearch

/-- For a rectangle with edge scores `p - q + label` at one common
level, the label values on opposite edges have the same sum. Here `p`
and `q` can be the cubes of the two role vertices. -/
theorem rectangularSignedCycle_labelBalance {R : Type*} [CommRing R]
    (p₁ p₂ q₁ q₂ l₁₁ l₂₁ l₂₂ l₁₂ t : R)
    (h₁₁ : p₁ - q₁ + l₁₁ = t) (h₂₁ : p₂ - q₁ + l₂₁ = t)
    (h₂₂ : p₂ - q₂ + l₂₂ = t) (h₁₂ : p₁ - q₂ + l₁₂ = t) :
    l₁₁ + l₂₂ = l₂₁ + l₁₂ := by
  calc
    l₁₁ + l₂₂ =
        (p₁ - q₁ + l₁₁) + (p₂ - q₂ + l₂₂) - (p₁ + p₂ - q₁ - q₂) := by ring
    _ = (p₂ - q₁ + l₂₁) + (p₁ - q₂ + l₁₂) - (p₁ + p₂ - q₁ - q₂) := by
      rw [h₁₁, h₂₂, h₂₁, h₁₂]
    _ = l₂₁ + l₁₂ := by ring

/-- The edge score for a positive vertex `x`, a negative vertex `y`,
and an ordered signed label pair `(c,d)`. -/
def signedCubicEdgeScore (x y c d : ℤ) : ℤ :=
  x ^ 3 - y ^ 3 + c ^ 3 - d ^ 3

/-- A genuine sign-role rectangle at level 442. The four scores are listed
in the cyclic order `x₁y₁, x₂y₁, x₂y₂, x₁y₂`. The four vertices and the
eight entries of the label pairs are all distinct. -/
theorem signedCubicDisjointFourCycle_example :
    ([1, 9, 14, 7, 17, 12, 18, 15, 4, 2, 10, 6] : List ℤ).Nodup ∧
      signedCubicEdgeScore 1 14 17 12 = 442 ∧
      signedCubicEdgeScore 9 14 18 15 = 442 ∧
      signedCubicEdgeScore 9 7 4 2 = 442 ∧
      signedCubicEdgeScore 1 7 10 6 = 442 := by
  exact ⟨by decide, by decide, by decide, by decide, by decide⟩

end GoldbachResearch
