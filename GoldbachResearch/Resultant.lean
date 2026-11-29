import Mathlib.Tactic.Ring
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Linarith
import Lean.Elab.Tactic.Omega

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


/--
If a common translation preserves the second-power defect and the first-power
defect is nonzero, then the translation is zero.
-/
theorem translate_eq_zero_of_secondDefect_eq
    (a b c d t : ℤ)
    (hh : (a + b) - (c + d) ≠ 0)
    (hq :
      ((a + t) ^ 2 + (b + t) ^ 2) - ((c + t) ^ 2 + (d + t) ^ 2)
        = (a ^ 2 + b ^ 2) - (c ^ 2 + d ^ 2)) :
    t = 0 := by
  have hprod : 2 * t * ((a + b) - (c + d)) = 0 := by
    nlinarith
  rcases mul_eq_zero.mp hprod with ht | hh'
  · nlinarith
  · exact (hh hh').elim

/--
Using the internal pair differences `u = a-b`, `v = c-d` and
`T = c+d`, the cubic defect is quadratic in `T` whenever the
ordinary defect `h` is fixed.
-/
theorem cubicDefect_internalDifference (a b c d : ℤ) :
    let h := (a + b) - (c + d)
    let u := a - b
    let v := c - d
    let T := c + d
    4 * ((a ^ 3 + b ^ 3) - (c ^ 3 + d ^ 3)) =
      3 * h * T ^ 2
        + 3 * (h ^ 2 + u ^ 2 - v ^ 2) * T
        + h ^ 3 + 3 * h * u ^ 2 := by
  dsimp
  ring

/-- The ordinary defect is the sum of either opposite pair of cross differences. -/
theorem firstDefect_crossDifference (a b c d : ℤ) :
    (a + b) - (c + d) = (a - c) + (b - d) := by
  ring
