import Mathlib

namespace GoldbachResearch

/--
For an ordered four-point block `(a,b;c,d)`, define the first-, second-,
and third-power defects. Their cubic resultant equals twelve times the product
of the four cross-side differences.
-/
theorem fourPointCubicResultant (a b c d : ℤ) :
    let h := (a + b) - (c + d)
    let q := (a ^ 2 + b ^ 2) - (c ^ 2 + d ^ 2)
    let l := (a ^ 3 + b ^ 3) - (c ^ 3 + d ^ 3)
    h ^ 4 + 3 * q ^ 2 - 4 * h * l =
      12 * (a - c) * (a - d) * (b - c) * (b - d) := by
  dsimp
  ring

/-- Translation preserves the first-power defect. -/
theorem firstDefect_translate (a b c d t : ℤ) :
    ((a + t) + (b + t)) - ((c + t) + (d + t))
      = (a + b) - (c + d) := by
  ring

/-- Translation changes the second-power defect by `2*t*h`. -/
theorem secondDefect_translate (a b c d t : ℤ) :
    let h := (a + b) - (c + d)
    ((a + t) ^ 2 + (b + t) ^ 2) - ((c + t) ^ 2 + (d + t) ^ 2)
      = ((a ^ 2 + b ^ 2) - (c ^ 2 + d ^ 2)) + 2 * t * h := by
  dsimp
  ring

/-- Translation changes the third-power defect by `3*t*q + 3*t^2*h`. -/
theorem thirdDefect_translate (a b c d t : ℤ) :
    let h := (a + b) - (c + d)
    let q := (a ^ 2 + b ^ 2) - (c ^ 2 + d ^ 2)
    ((a + t) ^ 3 + (b + t) ^ 3) - ((c + t) ^ 3 + (d + t) ^ 3)
      = ((a ^ 3 + b ^ 3) - (c ^ 3 + d ^ 3)) + 3 * t * q + 3 * t ^ 2 * h := by
  dsimp
  ring

/-- The resultant combination is invariant under a common translation. -/
theorem cubicResultantInvariant_translate (a b c d t : ℤ) :
    let h := (a + b) - (c + d)
    let q := (a ^ 2 + b ^ 2) - (c ^ 2 + d ^ 2)
    let l := (a ^ 3 + b ^ 3) - (c ^ 3 + d ^ 3)
    let q' :=
      ((a + t) ^ 2 + (b + t) ^ 2) - ((c + t) ^ 2 + (d + t) ^ 2)
    let l' :=
      ((a + t) ^ 3 + (b + t) ^ 3) - ((c + t) ^ 3 + (d + t) ^ 3)
    h ^ 4 + 3 * q' ^ 2 - 4 * h * l' = h ^ 4 + 3 * q ^ 2 - 4 * h * l := by
  dsimp
  ring

end GoldbachResearch
