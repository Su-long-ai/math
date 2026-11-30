import Mathlib.Tactic.Ring

namespace GoldbachResearch

/-- The two actual lengths divide the resultant of their own four-root
block. This equality avoids division even in the presence of a zero gap. -/
theorem crossed_resultant_real_factors {R : Type*} [CommRing R]
    (x₁ y₁ x₂ y₂ : R) :
    4 * ((x₁ - y₁) * (x₁ - x₂) * (y₂ - y₁) * (y₂ - x₂)) =
      (x₁ - y₁) * (x₂ - y₂) *
        (((x₂ + y₂) - (x₁ + y₁)) ^ 2 -
          ((x₁ - y₁) - (x₂ - y₂)) ^ 2) := by
  ring

/-- In the alternate pairing, fixing the real coordinate of the
crossed norm and the first chord prescribes one true cofactor row. -/
theorem crossed_norm_real_coordinate_row {R : Type*} [CommRing R]
    (L H h C₁ Cₛ : R) :
    (L * C₁ + h * Cₛ - H * (C₁ + Cₛ)) - (L - H) * C₁ =
      (h - H) * Cₛ := by
  ring

/-- Difference of depressed cubic scores at a common signed gap. -/
theorem same_gap_signed_score_factor {R : Type*} [CommRing R]
    (k y w h : R) :
    (((y + w + h) ^ 3 + k * (y + w + h)) -
      ((y + w) ^ 3 + k * (y + w))) -
      (((y + h) ^ 3 + k * (y + h)) - (y ^ 3 + k * y)) =
        3 * h * w * (2 * y + w + h) := by
  ring

/-- The quartic relation obtained by eliminating two centered
square-root coordinates on an exact fixed outer score row. -/
theorem crossed_norm_quartic_elimination {R : Type*} [CommRing R]
    (a b x y : R) :
    ((a * x + b * y) ^ 2 - a ^ 2 * x ^ 2 - b ^ 2 * y ^ 2) ^ 2 =
      4 * a ^ 2 * x ^ 2 * b ^ 2 * y ^ 2 := by
  ring

/-- The resultant image of a centered outer zero-norm line.
The identity includes the coincident-center case. -/
theorem crossed_resultant_parabola_identity {R : Type*} [CommRing R]
    (a ρ c c' t s w : R) :
    let r := a * (t - s) ^ 2 + c
    let r' := ρ * a * (t - w) ^ 2 + c'
    let ζ := s - w
    let β := ρ * a * ζ ^ 2 + c' - ρ * c
    let γ := 4 * ρ ^ 2 * a * ζ ^ 2
    (r' - ρ * r - β) ^ 2 = γ * (r - c) := by
  dsimp
  ring

/-- Arithmetic factorization of the constant on the exceptional
coincident-center line for a fixed depressed cubic. -/
theorem crossed_zero_norm_constant_factor {R : Type*} [CommRing R]
    (L H r k : R) :
    L ^ 3 + (-r * L) ^ 3 - H ^ 3 - (-r * H) ^ 3 +
        4 * k * (L - r * L - H + r * H) =
      (1 - r) * (L - H) *
        ((1 + r + r ^ 2) * (L ^ 2 + L * H + H ^ 2) + 4 * k) := by
  ring

/-- Norm of a cubed quadratic integer, written without half-integral
coordinates or a class-group assumption. -/
theorem quadratic_cube_cleared_norm {R : Type*} [CommRing R]
    (a b e : R) :
    (a ^ 3 - 3 * e * a * b ^ 2) ^ 2 +
        e * (3 * a ^ 2 * b - e * b ^ 3) ^ 2 =
      (a ^ 2 + e * b ^ 2) ^ 3 := by
  ring

/-- The integer multiple that the linear factor of the primitive
quadratic-cube discriminant row divides. -/
theorem primitive_cube_discriminant_eliminant {R : Type*} [CommRing R]
    (a b e H : R) :
    4 * H ^ 3 + 27 * (a ^ 3 - H * a ^ 2 - e * (3 * a + H) * b ^ 2) =
      (3 * a + H) * (9 * a ^ 2 - 12 * H * a + 4 * H ^ 2 - 27 * e * b ^ 2) := by
  ring

end GoldbachResearch
