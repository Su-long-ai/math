import GoldbachResearch.Resultant
import Mathlib.Data.Int.ModEq

namespace GoldbachResearch

/-- The doubled sum/difference expansion underlying the resonant
equal-weight conic, without dividing by two or by the weight ratio. -/
theorem signedTriple_resonance_expansion {R : Type*} [CommRing R]
    (s d k T : R) :
    ((s + d) ^ 3 + (s - d) ^ 3) * k ^ 3 + 8 * ((T - s) ^ 3 - T ^ 3) =
      2 * s * (3 * k ^ 3 * d ^ 2 + (k ^ 3 - 4) * s ^ 2 + 12 * T * s - 12 * T ^ 2) := by
  ring

/-- The same expansion in the original weights `a,c`, with
`s = u+v` and `d = u-v`, so it is defined over the integers. -/
theorem weightedSignedTriple_resonance_expansion {R : Type*} [CommRing R]
    (a c S u v : R) :
    let s := u + v
    let d := u - v
    8 * (c ^ 3 * (u ^ 3 + v ^ 3) + (S - a * s) ^ 3 - S ^ 3) =
      2 * s * (3 * c ^ 3 * d ^ 2 + (c ^ 3 - 4 * a ^ 3) * s ^ 2 +
        12 * S * a ^ 2 * s - 12 * S ^ 2 * a) := by
  dsimp
  ring

/-- In the resonant integer case, the weighted ordinary equation and the
cubic resonance force the denominator-free quadratic relation. -/
theorem weightedSignedTriple_resonant_conic
    (a c S u v w : ℤ)
    (hweighted : a * (u + v) + c * w = S)
    (hresonant : c ^ 3 * (u ^ 3 + v ^ 3 + w ^ 3) = S ^ 3)
    (hsum : u + v ≠ 0) :
    let s := u + v
    let d := u - v
    3 * c ^ 3 * d ^ 2 + (c ^ 3 - 4 * a ^ 3) * s ^ 2 +
      12 * S * a ^ 2 * s - 12 * S ^ 2 * a = 0 := by
  have hw : S - a * (u + v) = c * w := by
    rw [← hweighted]
    ring
  have hz : c ^ 3 * (u ^ 3 + v ^ 3) + (S - a * (u + v)) ^ 3 - S ^ 3 = 0 := by
    calc
      _ = c ^ 3 * (u ^ 3 + v ^ 3 + w ^ 3) - S ^ 3 := by rw [hw]; ring
      _ = 0 := sub_eq_zero.mpr hresonant
  have hconic := weightedSignedTriple_resonance_expansion a c S u v
  dsimp only at hconic ⊢
  rw [hz, mul_zero] at hconic
  exact (mul_eq_zero.mp hconic.symm).resolve_left
    (mul_ne_zero (by norm_num) hsum)

/-- Exact first-order Taylor remainder for the cube. -/
theorem cubicTaylor_remainder_exact {R : Type*} [CommRing R] (r m y : R) :
    (r + m * y) ^ 3 - r ^ 3 - 3 * m * r ^ 2 * y =
      m ^ 2 * (3 * r * y ^ 2 + m * y ^ 3) := by
  ring

/-- A square residue `r² ≡ U*w (mod m)` can replace the derivative
coefficient in the cubic lift modulo `m²`. -/
theorem cubicTaylor_weighted_modEq (r m y U w : ℤ)
    (h : r ^ 2 ≡ U * w [ZMOD m]) :
    (r + m * y) ^ 3 ≡ r ^ 3 + 3 * m * U * w * y [ZMOD m ^ 2] := by
  apply Int.ModEq.symm
  apply Int.modEq_iff_dvd.mpr
  obtain ⟨j, hj⟩ := h.symm.dvd
  refine ⟨3 * r * y ^ 2 + m * y ^ 3 + 3 * y * j, ?_⟩
  calc
    _ = m ^ 2 * (3 * r * y ^ 2 + m * y ^ 3) + 3 * m * y * (r ^ 2 - U * w) := by ring
    _ = _ := by rw [hj]; ring

/-- Applying the same lift to each of three signed terms gives the
weighted ordinary-sum predictor's exact congruence. The sign multipliers
are permitted to be arbitrary integers. -/
theorem weightedSignedTriple_taylor_modEq
    (m U e₁ e₂ e₃ w₁ w₂ w₃ r₁ r₂ r₃ y₁ y₂ y₃ : ℤ)
    (h₁ : r₁ ^ 2 ≡ U * w₁ [ZMOD m])
    (h₂ : r₂ ^ 2 ≡ U * w₂ [ZMOD m])
    (h₃ : r₃ ^ 2 ≡ U * w₃ [ZMOD m]) :
    e₁ * (r₁ + m * y₁) ^ 3 + e₂ * (r₂ + m * y₂) ^ 3 + e₃ * (r₃ + m * y₃) ^ 3 ≡
      e₁ * r₁ ^ 3 + e₂ * r₂ ^ 3 + e₃ * r₃ ^ 3 +
        3 * m * U * (e₁ * w₁ * y₁ + e₂ * w₂ * y₂ + e₃ * w₃ * y₃) [ZMOD m ^ 2] := by
  have h₁' := (cubicTaylor_weighted_modEq r₁ m y₁ U w₁ h₁).mul_left e₁
  have h₂' := (cubicTaylor_weighted_modEq r₂ m y₂ U w₂ h₂).mul_left e₂
  have h₃' := (cubicTaylor_weighted_modEq r₃ m y₃ U w₃ h₃).mul_left e₃
  have hright :
      e₁ * (r₁ ^ 3 + 3 * m * U * w₁ * y₁) + e₂ * (r₂ ^ 3 + 3 * m * U * w₂ * y₂) +
        e₃ * (r₃ ^ 3 + 3 * m * U * w₃ * y₃) =
      e₁ * r₁ ^ 3 + e₂ * r₂ ^ 3 + e₃ * r₃ ^ 3 +
        3 * m * U * (e₁ * w₁ * y₁ + e₂ * w₂ * y₂ + e₃ * w₃ * y₃) := by ring
  rw [← hright]
  exact (h₁'.add h₂').add h₃'

end GoldbachResearch
