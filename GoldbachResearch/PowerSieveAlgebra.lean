import GoldbachResearch.Resultant

namespace GoldbachResearch

/-- Division-free depressed-coordinate change for a general cubic. -/
theorem cubic_depressedCoordinate {R : Type*} [CommRing R] (α β γ δ x : R) :
    let P := α * x ^ 3 + β * x ^ 2 + γ * x + δ
    let U := 3 * α * x + β
    let C₁ := 9 * α * γ - 3 * β ^ 2
    let C₀ := 2 * β ^ 3 - 9 * α * β * γ + 27 * α ^ 2 * δ
    27 * α ^ 2 * P = U ^ 3 + C₁ * U + C₀ := by
  dsimp
  ring

/-- A signed sum of two cubic values, after subtracting the constant
term in depressed coordinates, factors through the sum of the signed
coordinates. The hypotheses hold for either choice of sign. -/
theorem cubic_signedTwoValues_depressedFactorization {R : Type*} [CommRing R]
    (α β γ δ x y ε₁ ε₂ : R) (h₁ : ε₁ ^ 3 = ε₁) (h₂ : ε₂ ^ 3 = ε₂) :
    let P (z : R) := α * z ^ 3 + β * z ^ 2 + γ * z + δ
    let U := ε₁ * (3 * α * x + β)
    let V := ε₂ * (3 * α * y + β)
    let C₁ := 9 * α * γ - 3 * β ^ 2
    let C₀ := 2 * β ^ 3 - 9 * α * β * γ + 27 * α ^ 2 * δ
    27 * α ^ 2 * (ε₁ * P x + ε₂ * P y) - (ε₁ + ε₂) * C₀ =
      (U + V) * (U ^ 2 - U * V + V ^ 2 + C₁) := by
  dsimp
  have hFactor (A B D : R) :
      (A + B) * (A ^ 2 - A * B + B ^ 2 + D) =
        A ^ 3 + B ^ 3 + D * (A + B) := by ring
  rw [hFactor]
  simp only [mul_pow, h₁, h₂]
  ring

/-- Difference factorization for a depressed cubic; distinct lifts of
one value satisfy the symmetric quadratic relation. -/
theorem depressedCubic_difference_conic {R : Type*} [CommRing R] (x y D : R) :
    (x ^ 3 + D * x) - (y ^ 3 + D * y) =
      (x - y) * (x ^ 2 + x * y + y ^ 2 + D) := by
  ring

/-- Three signed entries are determined up to restricted choices of the
three pair sums, whose product is given by this identity. -/
theorem signedCubicTriple_pairSumProduct {R : Type*} [CommRing R] (x y z : R) :
    (x + y + z) ^ 3 - (x ^ 3 + y ^ 3 + z ^ 3) =
      3 * (x + y) * (x + z) * (y + z) := by
  ring

/-- The moving-horizontal square test on a genuine cubic chord. -/
theorem actualCubicChord_sieveSquare {R : Type*} [CommRing R] (x y : R) :
    let h := x - y
    let U := x ^ 3 - y ^ 3
    let S := x + y
    3 * h * (4 * U - h ^ 3) = (3 * h * S) ^ 2 := by
  dsimp
  ring

/-- Positive distinct integer endpoints give a nonzero square in the
moving-horizontal test. -/
theorem actualCubicChord_sieveSquare_nonzero (x y : ℤ)
    (hx : 0 < x) (hy : 0 < y) (hxy : x ≠ y) :
    ∃ v : ℤ, v ≠ 0 ∧
      3 * (x - y) * (4 * (x ^ 3 - y ^ 3) - (x - y) ^ 3) = v ^ 2 := by
  refine ⟨3 * (x - y) * (x + y), ?_, actualCubicChord_sieveSquare x y⟩
  exact mul_ne_zero (mul_ne_zero (by norm_num) (sub_ne_zero.mpr hxy)) (by omega)

/-- Denominator clearing for the ratio rule: with `a = b*h`, the integral
polynomial in the labels `a,b` differs from the original detector by
exactly the fourth power of the denominator. -/
theorem cubicChord_ratioDenominatorCleared {R : Type*} [CommRing R]
    (U h a b : R) (hRatio : a = b * h) :
    3 * a * (4 * U * b ^ 3 - a ^ 3) = b ^ 4 * (3 * h * (4 * U - h ^ 3)) := by
  rw [hRatio]
  ring

/-- The denominator-cleared ratio detector has an explicit square witness
whenever the label ratio and the chord equation hold. -/
theorem cubicChord_ratioSieveSquare {R : Type*} [CommRing R]
    (U h S a b : R) (hRatio : a = b * h) (hChord : 3 * h * S ^ 2 = 4 * U - h ^ 3) :
    3 * a * (4 * U * b ^ 3 - a ^ 3) = (3 * a * b * S) ^ 2 := by
  calc
    _ = b ^ 4 * (3 * h * (4 * U - h ^ 3)) := cubicChord_ratioDenominatorCleared U h a b hRatio
    _ = _ := by rw [← hChord, hRatio]; ring

/-- Expand a signed four-point depressed cubic along an affine line. -/
theorem depressedCubic_affineLine_fourExpansion {R : Type*} [CommRing R]
    (D t e₁ e₂ e₃ e₄ z₁ z₂ z₃ z₄ v₁ v₂ v₃ v₄ : R) :
    let P (z : R) := z ^ 3 + D * z
    let F (s : R) :=
      e₁ * P (z₁ + s * v₁) + e₂ * P (z₂ + s * v₂) +
        e₃ * P (z₃ + s * v₃) + e₄ * P (z₄ + s * v₄)
    F t - F 0 =
      t * (3 * (e₁ * z₁ ^ 2 * v₁ + e₂ * z₂ ^ 2 * v₂ +
          e₃ * z₃ ^ 2 * v₃ + e₄ * z₄ ^ 2 * v₄) +
        D * (e₁ * v₁ + e₂ * v₂ + e₃ * v₃ + e₄ * v₄)) +
      t ^ 2 * (3 * (e₁ * z₁ * v₁ ^ 2 + e₂ * z₂ * v₂ ^ 2 +
        e₃ * z₃ * v₃ ^ 2 + e₄ * z₄ * v₄ ^ 2)) +
      t ^ 3 * (e₁ * v₁ ^ 3 + e₂ * v₂ ^ 3 + e₃ * v₃ ^ 3 + e₄ * v₄ ^ 3) := by
  dsimp
  ring

/-- After solving the line's linear constraint for the fourth base
coordinate, the quadratic expression in the third base coordinate can
be written with no division, by multiplying by the cube of the fourth
direction. Here `B` is the known part of the linear constraint. -/
theorem affineLine_eliminatedQuadraticCleared {R : Type*} [CommRing R]
    (e₃ e₄ z₃ z₄ v₃ v₄ B : R) (he₃ : e₃ ^ 2 = 1) (he₄ : e₄ ^ 2 = 1)
    (hlinear : v₄ ^ 2 * z₄ = -(e₄ * (B + e₃ * z₃ * v₃ ^ 2))) :
    v₄ ^ 3 * (e₃ * z₃ ^ 2 * v₃ + e₄ * z₄ ^ 2 * v₄) =
      (e₃ * v₃ * v₄ ^ 3 + e₄ * v₃ ^ 4) * z₃ ^ 2 +
        2 * e₃ * e₄ * B * v₃ ^ 2 * z₃ + e₄ * B ^ 2 := by
  have hsq : (v₄ ^ 2 * z₄) ^ 2 = (B + e₃ * z₃ * v₃ ^ 2) ^ 2 := by
    rw [hlinear, neg_sq, mul_pow, he₄, one_mul]
  calc
    _ = e₃ * v₃ * v₄ ^ 3 * z₃ ^ 2 + e₄ * (v₄ ^ 2 * z₄) ^ 2 := by ring
    _ = e₃ * v₃ * v₄ ^ 3 * z₃ ^ 2 +
        e₄ * (B ^ 2 + 2 * B * e₃ * z₃ * v₃ ^ 2 + e₃ ^ 2 * z₃ ^ 2 * v₃ ^ 4) := by
      rw [hsq]
      ring
    _ = _ := by rw [he₃]; ring

/-- Factoring the denominator-cleared leading coefficient explains
why a pair of noncancelling cubic directions gives a genuine quadratic. -/
theorem affineLine_quadraticCoefficientCleared_factor {R : Type*} [CommRing R]
    (e₃ e₄ v₃ v₄ : R) (he₃ : e₃ ^ 2 = 1) (he₄ : e₄ ^ 2 = 1) :
    e₃ * v₃ * v₄ ^ 3 + e₄ * v₃ ^ 4 =
      e₃ * e₄ * v₃ * (e₃ * v₃ ^ 3 + e₄ * v₄ ^ 3) := by
  calc
    _ = e₃ ^ 2 * e₄ * v₃ ^ 4 + e₃ * e₄ ^ 2 * v₃ * v₄ ^ 3 := by
      rw [he₃, he₄]
      ring
    _ = _ := by ring

/-- The cleared coefficient is nonzero under the integer direction
condition used in the affine-line cut. -/
theorem affineLine_quadraticCoefficientCleared_ne_zero
    (e₃ e₄ v₃ v₄ : ℤ) (he₃ : e₃ ^ 2 = 1) (he₄ : e₄ ^ 2 = 1)
    (hv₃ : v₃ ≠ 0) (hpair : e₃ * v₃ ^ 3 + e₄ * v₄ ^ 3 ≠ 0) :
    e₃ * v₃ * v₄ ^ 3 + e₄ * v₃ ^ 4 ≠ 0 := by
  have hn₃ : e₃ ≠ 0 := by
    intro hz
    norm_num [hz] at he₃
  have hn₄ : e₄ ≠ 0 := by
    intro hz
    norm_num [hz] at he₄
  rw [affineLine_quadraticCoefficientCleared_factor e₃ e₄ v₃ v₄ he₃ he₄]
  exact mul_ne_zero (mul_ne_zero (mul_ne_zero hn₃ hn₄) hv₃) hpair

/-- The pure-cube example has a constant level in its parameter `s`;
this is the identity for twice the four displayed endpoints. -/
theorem pureCube_affineFamily_doubledEndpoints {R : Type*} [CommRing R]
    (a b u s : R) :
    (a * s + b ^ 2 * u) ^ 3 + (b * s - a ^ 2 * u) ^ 3 -
      (a * s - b ^ 2 * u) ^ 3 - (b * s + a ^ 2 * u) ^ 3 =
        2 * (b ^ 6 - a ^ 6) * u ^ 3 := by
  ring

/-- For integral endpoints with the given doubled coordinates, four times
the actual pure-cube level is the claimed constant. -/
theorem pureCube_affineFamily_constantLevel
    (a b u s x₁ x₂ x₃ x₄ : ℤ)
    (h₁ : 2 * x₁ = a * s + b ^ 2 * u) (h₂ : 2 * x₂ = b * s - a ^ 2 * u)
    (h₃ : 2 * x₃ = a * s - b ^ 2 * u) (h₄ : 2 * x₄ = b * s + a ^ 2 * u) :
    4 * (x₁ ^ 3 + x₂ ^ 3 - x₃ ^ 3 - x₄ ^ 3) = (b ^ 6 - a ^ 6) * u ^ 3 := by
  have hfamily := pureCube_affineFamily_doubledEndpoints a b u s
  rw [← h₁, ← h₂, ← h₃, ← h₄] at hfamily
  have hzero :
      2 * (4 * (x₁ ^ 3 + x₂ ^ 3 - x₃ ^ 3 - x₄ ^ 3) - (b ^ 6 - a ^ 6) * u ^ 3) = 0 := by
    calc
      _ = (2 * x₁) ^ 3 + (2 * x₂) ^ 3 - (2 * x₃) ^ 3 - (2 * x₄) ^ 3 -
          2 * (b ^ 6 - a ^ 6) * u ^ 3 := by ring
      _ = 0 := by rw [hfamily]; ring
  exact sub_eq_zero.mp ((mul_eq_zero.mp hzero).resolve_left (by norm_num))

end GoldbachResearch
