import Mathlib.Tactic.Ring

namespace GoldbachResearch

private def evalCubic {R : Type*} [CommRing R]
    (a b c d x : R) : R := a * x ^ 3 + b * x ^ 2 + c * x + d

/-- A signed score difference on a common **unsigned** linear row.
No division by the true gap is used. -/
theorem reflected_pair_linear_row {R : Type*} [CommRing R]
    (a b c d x y S : R) :
    2 * (evalCubic a b c d x - evalCubic a b c d (S - x)
         - (evalCubic a b c d y - evalCubic a b c d (S - y))) =
      (x - y) * (3 * a * ((x + y - S) ^ 2 + S ^ 2)
                   + a * (x - y) ^ 2 + 4 * b * S + 4 * c) := by
  unfold evalCubic
  ring

/-- A signed depressed-cubic score on an **unsigned** square row. -/
theorem reflected_pair_square_row {R : Type*} [CommRing R]
    (a c x y : R) :
    2 * (a * x ^ 3 + c * x - (a * y ^ 3 + c * y)) =
      -(a * (x - y) ^ 3) +
        (3 * a * (x ^ 2 + y ^ 2) + 2 * c) * (x - y) := by
  ring

/-- Distinct exact signed lengths are the complement of a binary-norm
formula. This identity handles the equal-length diagonal. -/
theorem reflected_equal_length_score {R : Type*} [CommRing R]
    (a b c d y z h : R) :
    4 * (evalCubic a b c d (y + h) - evalCubic a b c d y
         + (evalCubic a b c d (z + h) - evalCubic a b c d z)) =
      h * (2 * a * h ^ 2 + 3 * a * ((2 * y + h) ^ 2 + (2 * z + h) ^ 2)
           + 4 * b * ((2 * y + h) + (2 * z + h)) + 8 * c) := by
  unfold evalCubic
  ring

/-- At a genuine fixed corner and fixed reflected discrepancy, the
unexposed signed length divides a single explicit pure-cubic label. -/
theorem reflected_fixed_corner_eliminant {R : Type*} [CommRing R]
    (a b c h : R) :
    let u := b - c
    let d := a - h - u
    let ℓ := a ^ 3 + b ^ 3 - c ^ 3 - d ^ 3
    ℓ - a ^ 3 + (a - h) ^ 3 =
      u * (b ^ 2 + b * c + c ^ 2 + (a - h) ^ 2 + (a - h) * d + d ^ 2) := by
  dsimp
  ring

end GoldbachResearch
