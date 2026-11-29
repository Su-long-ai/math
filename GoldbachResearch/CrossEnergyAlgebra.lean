import GoldbachResearch.FiberAlgebra

namespace GoldbachResearch

/-- Cubic chord value in difference and sum coordinates. -/
theorem cubicDifference_sumDifference {R : Type*} [CommRing R] (x y : R) :
    let h := x - y
    let s := x + y
    4 * (x ^ 3 - y ^ 3) = h * (h ^ 2 + 3 * s ^ 2) := by
  dsimp
  ring

/-- The polynomial obtained by fixing the last negative endpoint `d`
at the shifted cubic level `t`. -/
def anchoredCubicPolynomial {R : Type*} [CommRing R] (k t d h : R) : R :=
  t - (k + 3 * d ^ 2) * h - 3 * d * h ^ 2 - h ^ 3

/-- At an actual block, the square-defect remainder after subtracting the
anchor parabola factors as a product of the two cross gaps to `z`. -/
theorem quadraticDefect_anchorRemainder (x y z d : ℤ) :
    let h := linearDefect x y z d
    let q := quadraticDefect x y z d
    q - h ^ 2 - 2 * d * h = -2 * (x - z) * (y - z) := by
  dsimp [linearDefect, quadraticDefect]
  ring

/-- At `t = cubicDefect x y z d + k*h`, the square-defect remainder
divides twice the fixed-endpoint cubic polynomial. -/
theorem anchoredCubicPolynomial_eq_remainder (x y z d k : ℤ) :
    let h := linearDefect x y z d
    let q := quadraticDefect x y z d
    let t := cubicDefect x y z d + k * h
    let w := q - h ^ 2 - 2 * d * h
    2 * anchoredCubicPolynomial k t d h = 3 * (h + d + z) * w := by
  dsimp [anchoredCubicPolynomial, linearDefect, quadraticDefect, cubicDefect]
  ring

/-- The fixed-endpoint cubic and the translated resultant quartic agree,
up to the factor `-4*h`, on the anchor parabola. The variables need not
come from an integral block. -/
theorem anchoredCubicPolynomial_mul_eq_projection
    {R : Type*} [CommRing R] (k t d h : R) :
    let q₀ := h ^ 2 + 2 * d * h
    4 * h * anchoredCubicPolynomial k t d h =
      -(h ^ 4 + 3 * q₀ ^ 2 + 4 * k * h ^ 2 - 4 * t * h) := by
  dsimp [anchoredCubicPolynomial]
  ring

/-- The same-side anchor equation forces the factorization of four times
the resultant, even if the two unmarked endpoints do not exist. -/
theorem anchoredSameSide_resultant_factorization
    (a b h q l R : ℤ)
    (hAnchor : 3 * (a + b - h) * (a ^ 2 + b ^ 2 - q) - (a + b - h) ^ 3 =
      2 * (a ^ 3 + b ^ 3 - l))
    (hR : 12 * R = h ^ 4 + 3 * q ^ 2 - 4 * h * l) :
    4 * R = (2 * h * a - h ^ 2 - q) * (2 * h * b - h ^ 2 - q) := by
  have hFactor :
      3 * ((2 * h * a - h ^ 2 - q) * (2 * h * b - h ^ 2 - q)) -
          (h ^ 4 + 3 * q ^ 2 - 4 * h * l) =
        2 * h * ((3 * (a + b - h) * (a ^ 2 + b ^ 2 - q) - (a + b - h) ^ 3) -
          2 * (a ^ 3 + b ^ 3 - l)) := by
    ring
  rw [hAnchor, sub_self, mul_zero, ← hR] at hFactor
  omega

/-- A concrete rainbow four-cycle at cubic level 6461 with twelve
pairwise distinct roots. The square and ordinary defects of its four
oriented blocks are the values recorded in the research note. -/
theorem cubicRainbowFourCycle_example :
    ([2, 20, 15, 21, 6, 11, 1, 17, 7, 18, 4, 14] : List ℤ).Nodup ∧
      cubicDefect 2 20 6 11 = 6461 ∧
      cubicDefect 15 20 1 17 = 6461 ∧
      cubicDefect 15 21 7 18 = 6461 ∧
      cubicDefect 2 21 4 14 = 6461 ∧
      [linearDefect 2 20 6 11, linearDefect 15 20 1 17,
        linearDefect 15 21 7 18, linearDefect 2 21 4 14] = [5, 17, 11, 5] ∧
      [quadraticDefect 2 20 6 11, quadraticDefect 15 20 1 17,
        quadraticDefect 15 21 7 18, quadraticDefect 2 21 4 14] = [247, 335, 293, 233] := by
  exact ⟨by decide, by decide, by decide, by decide, by decide, by decide, by decide⟩

end GoldbachResearch
