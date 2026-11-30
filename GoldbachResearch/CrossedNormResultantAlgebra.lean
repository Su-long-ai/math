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

/-- Clearing the rational center quotient leaves a linear divisor
in the true ordinary sum of the crossed lengths. -/
theorem true_center_quotient_divisor {R : Type*} [CommRing R]
    (B t A k z : R) :
    (B * t) ^ 3 + 4 * k * (B * t) * B ^ 2 + 3 * B ^ 2 * (A - B * t) * z
        - A ^ 3 - 4 * k * A * B ^ 2 =
      (A - B * t) *
        (3 * B ^ 2 * z - (A ^ 2 + A * (B * t) + (B * t) ^ 2) -
          4 * k * B ^ 2) := by
  ring

/-- Same positive affine direction: the score difference gives a
definite two-center form after extracting the common displacement. -/
theorem fixed_positive_center_score_difference {R : Type*} [CommRing R]
    (a b k x y t : R) :
    4 * ((((x + b * t) ^ 3 + k * (x + b * t)) -
        ((y - a * t) ^ 3 + k * (y - a * t))) - ((x ^ 3 + k * x) - (y ^ 3 + k * y))) =
      t * ((a ^ 3 + b ^ 3) * t ^ 2 + 4 * k * (a + b) +
        3 * (b * (2 * x + b * t) ^ 2 + a * (2 * y - a * t) ^ 2)) := by
  ring

/-- On the genuine parabola a crossed center tag differs from the
depressed cubic score by an alternating determinant and a linear term. -/
theorem actual_center_tag_parabolic_determinant {R : Type*} [CommRing R]
    (x y k : R) :
    (x - y) * (x + y) ^ 2 =
      ((x ^ 3 + k * x) - (y ^ 3 + k * y)) +
        (x ^ 2 * y - x * y ^ 2) - k * (x - y) := by
  ring

/-- The full exceptional cubic label factors through the true
difference of the two lengths, within an Eisenstein norm. -/
theorem true_center_quotient_eisenstein_factor {R : Type*} [CommRing R]
    (k gamma u v : R) :
    let s := u + v
    let d4 := s * (s ^ 2 + 4 * k) + 3 * (gamma - s) * u * v
    4 * (gamma ^ 3 + 4 * k * gamma - d4) =
      (gamma - s) * ((2 * gamma + s) ^ 2 + 3 * (u - v) ^ 2 + 16 * k) := by
  dsimp
  ring

/-- The alternating parabolic determinant is equivalent to a
cubic additive difference after two separate phase shifts. -/
theorem parabolic_determinant_cubic_convolution {R : Type*} [CommRing R]
    (u w : R) :
    3 * (u ^ 2 * w - u * w ^ 2) = u ^ 3 - w ^ 3 - (u - w) ^ 3 := by
  ring

/-- Cubically bending the actual horizontal gap gives the two-label
chord relation without any division. -/
theorem curved_gap_score_label_identity {R : Type*} [CommRing R]
    (x y k : R) :
    4 * (((x ^ 3 + k * x)) - (y ^ 3 + k * y)) =
      (x - y) ^ 3 + 4 * k * (x - y) +
      3 * (x - y) * (x + y) ^ 2 := by
  ring

/-- Difference across one endpoint of the genuine norm fibre. -/
theorem actual_center_tag_row_difference {R : Type*} [CommRing R]
    (x y z : R) :
    (x - y) * (x + y) ^ 2 - (x - z) * (x + z) ^ 2 =
      (y - z) * (x ^ 2 - x * (y + z) - (y ^ 2 + y * z + z ^ 2)) := by
  ring


/-- Two true own-prime edges and one true cross-prime contact give
a divisor of the raw resultant, with no congruence-only edge. -/
theorem mixed_crt_path_resultant_dvd (p q x y x' y' : ℤ)
    (h₁ : p ∣ x - y) (h₂ : p ∣ y' - x') (h₃ : q ∣ x - x') :
    p ^ 2 * q ∣ (x - y) * (y' - x') * (x - x') * (y' - y) := by
  rcases h₁ with ⟨a, ha⟩
  rcases h₂ with ⟨b, hb⟩
  rcases h₃ with ⟨c, hc⟩
  refine ⟨a * b * c * (y' - y), ?_⟩
  rw [ha, hb, hc]
  ring

/-- Closing the fourth true edge yields both squared axes. -/
theorem mixed_crt_square_resultant_dvd (p q x y x' y' : ℤ)
    (h₁ : p ∣ x - y) (h₂ : p ∣ y' - x') (h₃ : q ∣ x - x')
    (h₄ : q ∣ y' - y) :
    p ^ 2 * q ^ 2 ∣ (x - y) * (y' - x') * (x - x') * (y' - y) := by
  rcases h₁ with ⟨a, ha⟩
  rcases h₂ with ⟨b, hb⟩
  rcases h₃ with ⟨c, hc⟩
  rcases h₄ with ⟨z, hz⟩
  refine ⟨a * b * c * z, ?_⟩
  rw [ha, hb, hc, hz]
  ring

/-- In the crossed orientation a contact makes the other true chord
the only possibly nonzero contribution modulo its prime. -/
theorem mixed_crt_contact_reduces_exact_cubic (q x y x' y' : ℤ)
    (h : q ∣ x - x') :
    (q ∣ x ^ 3 - y ^ 3 - x' ^ 3 + y' ^ 3) ↔ (q ∣ y' ^ 3 - y ^ 3) := by
  have hx : q ∣ x ^ 3 - x' ^ 3 := h.trans
    ⟨x ^ 2 + x * x' + x' ^ 2, by ring⟩
  have he : x ^ 3 - y ^ 3 - x' ^ 3 + y' ^ 3 =
      (x ^ 3 - x' ^ 3) + (y' ^ 3 - y ^ 3) := by ring
  rw [he]
  constructor
  · intro hh
    have hh' := Int.dvd_sub hh hx
    convert hh' using 1
    ring
  · intro hh
    exact Int.dvd_add hx hh

/-- A genuine square agrees on both axes for every power defect.
The explicit Bezout identity ensures the product of the axes divides. -/
theorem mixed_crt_square_power_defects_dvd (p q x y x' y' a b : ℤ)
    (hc : a * p + b * q = 1)
    (h₁ : p ∣ x - y) (h₂ : p ∣ y' - x') (h₃ : q ∣ x - x')
    (h₄ : q ∣ y' - y) :
    ∀ k : ℕ, p * q ∣ x ^ k - y ^ k - x' ^ k + y' ^ k := by
  intro k
  have powerDifference (u v : ℤ) : (u - v) ∣ (u ^ k - v ^ k) := by
    induction k with
    | zero => simp
    | succ k ih =>
      rcases ih with ⟨z, hz⟩
      refine ⟨u ^ k + z * v, ?_⟩
      calc
        u ^ (k + 1) - v ^ (k + 1) =
            (u - v) * u ^ k + (u ^ k - v ^ k) * v := by
              rw [pow_succ, pow_succ]
              ring
        _ = (u - v) * (u ^ k + z * v) := by rw [hz]; ring
  let D := x ^ k - y ^ k - x' ^ k + y' ^ k
  have hp : p ∣ D := by
    have hsum := Int.dvd_add (h₁.trans (powerDifference x y))
      (h₂.trans (powerDifference y' x'))
    dsimp [D]
    convert hsum using 1
    ring
  have hq : q ∣ D := by
    have hsum := Int.dvd_add (h₃.trans (powerDifference x x'))
      (h₄.trans (powerDifference y' y))
    dsimp [D]
    convert hsum using 1
    ring
  rcases hp with ⟨u, hu⟩
  rcases hq with ⟨v, hv⟩
  change p * q ∣ D
  refine ⟨a * v + b * u, ?_⟩
  calc
    D = (a * p + b * q) * D := by rw [hc, one_mul]
    _ = a * p * D + b * q * D := by ring
    _ = a * p * (q * v) + b * q * (p * u) := by
      conv_lhs => arg 1; arg 2; rw [hv]
      conv_lhs => arg 2; arg 2; rw [hu]
    _ = (p * q) * (a * v + b * u) := by ring

/-- The quadratic for lifting a projected pair of actual points
on a fixed-level affine cubic line has nonzero leading coefficient
when the remaining cubic slope sum is nonzero. -/
theorem affine_cubic_line_lift_quadratic {R : Type*} [CommRing R]
    (r s x y : R) :
    let K := r ^ 2 * x + s ^ 2 * y
    s ^ 4 * (r * x ^ 2 + s * y ^ 2) =
       s * r * (r ^ 3 + s ^ 3) * x ^ 2 -
           2 * s * K * r ^ 2 * x + s * K ^ 2 := by
  dsimp
  ring

/-- Exact discriminant identity underlying all true integer-valued
progressions on an affine quadratic rational parametrization. -/
theorem rational_quadratic_integer_discriminant (a b c u : ℤ) :
    (2 * a * u + b) ^ 2 - (b ^ 2 - 4 * a * c) =
      4 * a * (a * u ^ 2 + b * u + c) := by ring

/-- The characteristic-free finite difference giving integral doubled
leading coefficient on an integer-valued quadratic progression. -/
theorem quadratic_progression_second_difference {R : Type*} [CommRing R]
    (a b c t : R) :
    let f := fun u => a * u ^ 2 + b * u + c
    f (t + 2) - 2 * f (t + 1) + f t = 2 * a := by
  dsimp
  ring

/-- At a fixed score, fixed ordinary carry, and fixed corner, the other
three actual roots are recovered from this nonzero triple product. -/
theorem closed_crt_fixed_corner_carry_product {R : Type*} [CommRing R]
    (x y x' y' : R) :
    let H := x + y' - y - x'
    (x ^ 3 + y' ^ 3 - y ^ 3 - x' ^ 3) - x ^ 3 + (x - H) ^ 3 =
      3 * (y' - x') * (y' - y) * (y + x') := by
  dsimp
  ring

/-- Cleared coefficient comparison in the constant-ordinary-defect
parabolic normal form, after eliminating the center sum. -/
theorem constant_defect_parabolic_coefficient_identity {R : Type*} [CommRing R]
    (H A B C t : R) :
    let l := A * t + B
    let W := t * l + C
    16 * H * W ^ 2 + H ^ 3 * l ^ 2 - 16 * H * t * l * W + 64 * H * t ^ 2 =
      H * (A ^ 2 * H ^ 2 + 16 * A * C + 64) * t ^ 2 +
        2 * H * B * (A * H ^ 2 + 8 * C) * t + H * (H ^ 2 * B ^ 2 + 16 * C ^ 2) := by
  dsimp
  ring

/-- Clearing a nonzero denominator in the actual Pell chord label. -/
theorem parabolic_pell_chord_identity {R : Type*} [CommRing R]
    (K g : R) : (K ^ 2 - g ^ 2) ^ 2 + (2 * K * g) ^ 2 =
      (K ^ 2 + g ^ 2) ^ 2 := by ring

/-- Four true contacts, with different crossed prime labels, divide
the product of the actual cross factors before any scalar projection. -/
theorem two_independent_cross_contacts_resultant_dvd (p q s x y x' y' : ℤ)
    (h₁ : p ∣ x - y) (h₂ : p ∣ y' - x')
    (h₃ : q ∣ x - x') (h₄ : s ∣ y' - y) :
    p ^ 2 * q * s ∣ (x - y) * (y' - x') * (x - x') * (y' - y) := by
  rcases h₁ with ⟨a, ha⟩
  rcases h₂ with ⟨b, hb⟩
  rcases h₃ with ⟨c, hc⟩
  rcases h₄ with ⟨z, hz⟩
  refine ⟨a * b * c * z, ?_⟩
  rw [ha, hb, hc, hz]
  ring

/-- Exact Legendre projection for the residual-direction quadratic
norm, assuming the two genuinely paired center squares differ by c. -/
theorem parabolic_residual_legendre_projection {R : Type*} [CommRing R]
    (s t w c u : R) (h : t ^ 2 = s ^ 2 - c)
    (hw : w ^ 2 = (s ^ 2 - 1) * (t ^ 2 - u)) :
    (s * w) ^ 2 = s ^ 2 * (s ^ 2 - 1) * (s ^ 2 - (c + u)) := by
  rw [mul_pow, hw, h]
  ring

/-- The residual discriminant is independent of the chosen representative
of a pencil direction modulo the centre of projection. -/
theorem fermat_parabolic_projection_discriminant_invariant {R : Type*}
    [CommRing R] (B Q F t : R) :
    4 * B * (F + 3 * t * Q + 3 * t ^ 2 * B) -
      3 * (Q + 2 * t * B) ^ 2 =
    4 * B * F - 3 * Q ^ 2 := by
  ring

/-- A genuine double intersection in the projected quadratic forces
the branch quartic to vanish in every representative of that direction. -/
theorem fermat_parabolic_projection_double_point {R : Type*} [CommRing R]
    (B Q F t : R) (hf : F + 3 * t * Q + 3 * t ^ 2 * B = 0)
    (ht : Q + 2 * t * B = 0) : 4 * B * F - 3 * Q ^ 2 = 0 := by
  rw [← fermat_parabolic_projection_discriminant_invariant B Q F t, hf, ht]
  ring

/-- Score of the centers-zero normal form when a residual line lies on a
matched Fermat infinity direction.  The linear coefficient k is allowed. -/
theorem depressed_matched_residual_line_score {R : Type*} [CommRing R]
    (a b t k : R) :
    (b ^ 2 * t) ^ 3 + (-(a ^ 2 * t)) ^ 3 +
      4 * k * (b ^ 2 * t - a ^ 2 * t) =
    (b ^ 2 - a ^ 2) * t * ((b ^ 4 + a ^ 2 * b ^ 2 + a ^ 4) * t ^ 2 + 4 * k) := by
  ring

/-- A fixed rational sparse infinity direction gives one common
denominator and the usual signed binary divisor factorization. -/
theorem depressed_sparse_residual_denominator {R : Type*} [CommRing R]
    (u v k D : R) :
    (D * u) ^ 3 + (D * v) ^ 3 + k * D ^ 2 * (D * u + D * v) =
      D ^ 3 * (u ^ 3 + v ^ 3 + k * (u + v)) := by
  ring

/-- The whole ordinary defect gives one exact quadratic mark for two
independently prime-labelled crossed chords. -/
theorem both_open_whole_defect_square_mark {R : Type*} [CommRing R]
    (u v S W : R) :
    let H := u + v
    let J := u * S ^ 2 + v * W ^ 2 - u * v * H
    H * J - (u * S + v * W) ^ 2 = u * v * ((S - W) ^ 2 - H ^ 2) := by
  dsimp
  ring

/-- Completing the square in the genuine horizontal label gives a
denominator-free binary norm identity, including the degenerate case. -/
theorem horizontal_label_completed_square_norm {R : Type*} [CommRing R]
    (r v z Z k : R)
    (h : 3 * Z ^ 2 = (4 * r ^ 3 - 1) * v ^ 2 +
      12 * r ^ 2 * z * v + 12 * r * z ^ 2 + 4 * k * (r - 1)) :
    ((4 * r ^ 3 - 1) * v + 6 * r ^ 2 * z) ^ 2 -
      3 * (4 * r ^ 3 - 1) * Z ^ 2 =
      4 * (1 - r) * (3 * r * (1 + r + r ^ 2) * z ^ 2 + k * (4 * r ^ 3 - 1)) := by
  calc
    _ = ((4 * r ^ 3 - 1) * v + 6 * r ^ 2 * z) ^ 2 -
          (4 * r ^ 3 - 1) * (3 * Z ^ 2) := by ring
    _ = _ := by rw [h]; ring

/-- For a score predicted by a cubic in its whole ordinary defect, the
second actual bottom-score cofactor is a quadratic in its true gap.
Writing it without division keeps the identity valid in any commutative ring. -/
theorem composed_cubic_bottom_score {R : Type*} [CommRing R]
    (a b c k u v : R) :
    4 * ((a * (u + v) ^ 3 + b * (u + v) ^ 2 + c * (u + v)) -
        (a * u ^ 3 + b * u ^ 2 + c * u)) -
        v * (v ^ 2 + 4 * k) =
      v * ((4 * a - 1) * v ^ 2 + (12 * a * u + 4 * b) * v +
        12 * a * u ^ 2 + 8 * b * u + 4 * (c - k)) := by
  ring

/-- The discriminant of the true composed bottom-centre conic is
quadratic in the separately exposed signed top gap. -/
theorem composed_cubic_bottom_discriminant {R : Type*} [CommRing R]
    (a b c k u : R) :
    (12 * a * u + 4 * b) ^ 2 -
        4 * (4 * a - 1) * (12 * a * u ^ 2 + 8 * b * u + 4 * (c - k)) =
      48 * a * (1 - a) * u ^ 2 + 32 * b * (1 - a) * u +
        16 * (b ^ 2 - (4 * a - 1) * (c - k)) := by
  ring

/-- Completion of the square in the bottom centre, without assuming
that the moving quadratic discriminant is nonzero. -/
theorem composed_cubic_bottom_norm {R : Type*} [CommRing R]
    (a b c v w : R) :
    (2 * a * v + b) ^ 2 - 12 * a * w ^ 2 - (b ^ 2 - 4 * a * c) =
      4 * a * (a * v ^ 2 + b * v + c - 3 * w ^ 2) := by
  ring

/-- Exact integer-secant expansion of a composed conic after the first
point is supplied. This identity does not require a good reduction prime. -/
theorem composed_conic_secant_expansion {R : Type*} [CommRing R]
    (a b c d e g U u Q z : R) :
    (a * (U + z * Q) ^ 2 + b * (U + z * Q) * (u + z) +
        c * (u + z) ^ 2 + d * (U + z * Q) + e * (u + z) + g) -
      (a * U ^ 2 + b * U * u + c * u ^ 2 + d * U + e * u + g) =
      z * ((2 * a * U + b * u + d) * Q + b * U + 2 * c * u + e) +
        z ^ 2 * (a * Q ^ 2 + b * Q + c) := by
  ring

/-- In the cubic secant equation the true signed gap supplies the
square root of the discriminant after division by the secant factor. -/
theorem composed_secant_discriminant_square {R : Type*} [CommRing R]
    (a1 a2 a3 v : R) :
    (2 * a3 * v + a2) ^ 2 - (a2 ^ 2 - 4 * a3 * a1) =
      4 * a3 * (a3 * v ^ 2 + a2 * v + a1) := by
  ring

/-- The virtual whole-defect chord at the block's own top endpoint
factors into its bottom length, one true cross-gap, and one centre. -/
theorem virtual_whole_defect_self_factor {R : Type*} [CommRing R]
    (x x' y y' k : R) :
    let f := fun z => z ^ 3 + k * z
    let h := x - x' + y' - y
    let d := f x - f x' + f y' - f y
    d - f x + f (x - h) = 3 * (y' - y) * (y' - x') * (y + x') := by
  dsimp
  ring

/-- The difference of two virtual chords of the same signed length
vanishes only at equality or the reflected ordinary row, off bad factors. -/
theorem virtual_whole_defect_two_centres {R : Type*} [CommRing R]
    (d h z z' k : R) :
    let f := fun x => x ^ 3 + k * x
    (d - f z + f (z - h)) - (d - f z' + f (z' - h)) =
      -3 * h * (z - z') * (z + z' - h) := by
  dsimp
  ring

/-- When a virtual chord gives the true level modulo a modulus, it
supplies an explicit square root of the exact whole-defect mark there. -/
theorem virtual_whole_defect_square {R : Type*} [CommRing R]
    (h z k : R) :
    let f := fun x => x ^ 3 + k * x
    h * (4 * (f z - f (z - h)) - h ^ 3 - 4 * k * h) =
      3 * h ^ 2 * (2 * z - h) ^ 2 := by
  dsimp
  ring

/-- The ordinary area and the Eisenstein directional factor together
are the exact difference of the cubed cross-products. -/
theorem length_direction_cyclotomic_factor {R : Type*} [CommRing R]
    (u v u' v' : R) :
    (u * v' - u' * v) *
        ((u * v') ^ 2 + (u * v') * (u' * v) + (u' * v) ^ 2) =
      (u * v') ^ 3 - (u' * v) ^ 3 := by
  ring

/-- A cube-root-of-unity change in slope also changes the square-centre
coefficient by a square. The real contracted identity is exact here,
or may be applied over a true residue ring. -/
theorem cube_unity_direction_centres {R : Type*} [CommRing R]
    (ζ r S S' W W' : R) (hz : ζ ^ 3 = 1) :
    r * S ^ 2 - (ζ * r) * S' ^ 2 + W ^ 2 - W' ^ 2 =
      r * (S - ζ ^ 2 * S') * (S + ζ ^ 2 * S') + (W - W') * (W + W') := by
  calc
    _ = r * (S - ζ ^ 2 * S') * (S + ζ ^ 2 * S') + (W - W') * (W + W') +
        r * ζ * S' ^ 2 * (ζ ^ 3 - 1) := by ring
    _ = _ := by rw [hz]; ring

/-- The common-centre condition is exactly the middle coefficient
condition in the virtual chord's cubic in its signed length. -/
theorem shared_virtual_length_middle_coefficient {R : Type*} [CommRing R]
    (a b c k : R) :
    let z3 := a + b + c
    z3 ^ 3 - (z3 - 3 * a) ^ 3 + 27 * k * a - 27 * a * b * c =
      9 * a * (a ^ 2 + b ^ 2 + c ^ 2 - a * b - a * c - b * c + 3 * k) := by
  dsimp
  ring

/-- The cleared rational invariant of the virtual chord: differences
factor through the common-centre and common-score-pair eliminants. -/
theorem shared_virtual_score_pair_factor {R : Type*} [CommRing R]
    (a b d k : R) :
    let Jnum := fun h => (h ^ 3 + k * h - d) *
      ((h ^ 3 - 2 * k * h - d) ^ 2 + 9 * k * h ^ 4)
    let D := a ^ 2 * b ^ 4 - a ^ 3 * b ^ 3 +
      (a ^ 4 + 3 * k * a ^ 2 - a * d) * b ^ 2 - a ^ 2 * d * b + d ^ 2
    let L := (a * b * (a + b) + d) * (a ^ 2 + a * b + b ^ 2) +
      3 * k * a * b * (a + b)
    b ^ 3 * Jnum a - a ^ 3 * Jnum b = (a - b) * D * L := by
  dsimp
  ring

/-- Discriminant of the two complementary virtual endpoint scores,
with the rational centre denominator removed. -/
theorem shared_virtual_score_pair_discriminant {R : Type*} [CommRing R]
    (h d k : R) :
    27 * h ^ 3 * d ^ 2 - 4 * (h ^ 3 + k * h - d) *
        ((h ^ 3 - 2 * k * h - d) ^ 2 + 9 * k * h ^ 4) =
      (4 * d - h ^ 3 - 4 * k * h) * (2 * h ^ 3 + 2 * k * h + d) ^ 2 := by
  ring

/-- For any depressed cubic, the new virtual score mark has a square
remainder modulo the normalized whole-defect factor. -/
theorem combined_whole_mark_square_remainder {R : Type*} [CommRing R]
    (h d k : R) :
    (h ^ 3 - 3 * k * h - d) ^ 2 + 12 * k * h ^ 4 - (3 * d + k * h) ^ 2 =
      (h ^ 3 + 4 * k * h - 4 * d) * (h ^ 3 + 2 * h * k + 2 * d) := by
  ring

/-- On a true virtual chord, the new mark is the product of two
actual quadratic endpoint tags, with the nonzero length a square. -/
theorem combined_whole_mark_endpoint_product {R : Type*} [CommRing R]
    (z w k : R) :
    let h := z + w
    let d := z ^ 3 + w ^ 3 + k * h
    (h ^ 3 - 3 * k * h - d) ^ 2 + 12 * k * h ^ 4 =
      h ^ 2 * (3 * z ^ 2 + 4 * k) * (3 * w ^ 2 + 4 * k) := by
  dsimp
  ring

/-- The quadratic-field split is polynomial after clearing its
coefficient relation. -/
theorem combined_whole_mark_quadratic_factors {R : Type*} [CommRing R]
    (h d k t : R) (ht : t ^ 2 = -3 * k) :
    (h * (h + t) ^ 2 - d) * (h * (h - t) ^ 2 - d) =
      (h ^ 3 - 3 * k * h - d) ^ 2 + 12 * k * h ^ 4 := by
  calc
    _ = (h ^ 3 + h * t ^ 2 - d) ^ 2 - 4 * t ^ 2 * h ^ 4 := by ring
    _ = _ := by rw [ht]; ring

/-- The linear split-field mark and the normalized whole-defect mark
differ by a genuine square after clearing the factor three. -/
theorem split_field_mark_square_difference {R : Type*} [CommRing R]
    (h d k t : R) (ht : t ^ 2 = -3 * k) :
    3 * ((h ^ 3 + 4 * k * h - 4 * d) - 4 * (h * (h + t) ^ 2 - d)) =
      -h * (3 * h + 4 * t) ^ 2 := by
  calc
    _ = -h * (3 * h + 4 * t) ^ 2 + 4 * h * (t ^ 2 + 3 * k) := by ring
    _ = _ := by rw [ht]; ring

/-- The cubic has a double root at its critical score. This is also
valid over the prime-residue splitting field. -/
theorem virtual_critical_score_factor {R : Type*} [CommRing R]
    (z a : R) :
    z ^ 3 - 3 * a ^ 2 * z + 2 * a ^ 3 = (z - a) ^ 2 * (z + 2 * a) := by
  ring

/-- The split-field mark on a virtual chord agrees in squareclass
with the linear shift of the product of its two virtual endpoint
scores determined by the cubic critical value. The denominator-free
identity does not assume that the two endpoints are integral. -/
theorem split_field_mark_critical_score_product {R : Type*} [CommRing R]
    (z w a : R) :
    let f := fun x => x ^ 3 - 3 * a ^ 2 * x
    let h := z + w
    let d := f z + f w
    let j := f z * f w
    let c := f a
    (-3 * h * (h * (h + 3 * a) ^ 2 - d)) * ((z - a) * (w - a)) ^ 2 =
      -9 * h ^ 2 * (j - c * d + c ^ 2) := by
  dsimp
  ring

/-- The numerator of the virtual score code has isolated constant and
linear terms; these handle the exact exceptional vertex-tag value. -/
theorem virtual_score_numerator_at_ordinary_pole {R : Type*} [CommRing R]
    (h d k : R) :
    (h ^ 3 + k * h - d) * ((h ^ 3 - 2 * k * h - d) ^ 2 + 9 * k * h ^ 4) +
        d ^ 3 + 3 * d ^ 2 * k * h =
      h ^ 3 * (h ^ 6 + 6 * k * h ^ 4 - 3 * d * h ^ 3 + 9 * k ^ 2 * h ^ 2 -
        3 * d * k * h + 3 * d ^ 2 + 4 * k ^ 3) := by
  ring

/-- The exceptional pure-cube actual-vertex code is a fixed nonzero
binary norm. This identity does not assume the vertex is virtual. -/
theorem pure_virtual_vertex_exceptional_norm {R : Type*} [CommRing R]
    (h z d : R) :
    4 * (27 * z ^ 3 * (d - z ^ 3) - h ^ 6 + 3 * d * h ^ 3 - 3 * d ^ 2) =
      24 * d ^ 2 - (2 * h ^ 3 - 3 * d) ^ 2 - 27 * (2 * z ^ 3 - d) ^ 2 := by
  ring

/-- The two displayed vertex products on an actual own-p chord
factor through the complementary true chord score. -/
theorem own_chord_vertex_product_difference {R : Type*} [CommRing R]
    (u v d : R) :
    u * (d - u) - (-v) * (d + v) = (u + v) * (d - u + v) := by
  ring

/-- The common-centre edge mark exposes the product of both true
horizontal endpoints, except at its exact exceptional value. -/
theorem shared_virtual_D_exposes_product {R : Type*} [CommRing R]
    (a b d k : R) :
    (a ^ 2 * b ^ 4 - a ^ 3 * b ^ 3 +
      (a ^ 4 + 3 * k * a ^ 2 - a * d) * b ^ 2 - a ^ 2 * d * b + d ^ 2) - d ^ 2 =
      (a * b) * (a * b * ((a + b) ^ 2 - 3 * a * b + 3 * k) - d * (a + b)) := by
  ring

/-- The second virtual edge mark at a fixed level is a shifted product
of a binary norm and an ordinary cubic product. -/
theorem shared_virtual_L_shifted_product {R : Type*} [CommRing R]
    (a b d k : R) :
    (a * b * (a + b) + d) * (a ^ 2 + a * b + b ^ 2) +
        3 * k * a * b * (a + b) + 3 * k * d =
      (a ^ 2 + a * b + b ^ 2 + 3 * k) * (a * b * (a + b) + d) := by
  ring

/-- The cleared alternate-root vertex mark has a product comparison
at its exceptional constant level. -/
theorem alternate_virtual_vertex_exceptional_product {R : Type*} [CommRing R]
    (h x d k : R) :
    let c := h ^ 3 + k * h - d
    let l := x * (h - x)
    let B := c ^ 2 + 3 * h * c * (l - 2 * k) +
      9 * h ^ 2 * ((l - k) ^ 2 + k * h ^ 2) + 27 * h ^ 3 * (x ^ 3 + k * x)
    B - d ^ 2 = h * (h * (h ^ 2 + 3 * x ^ 2 + 4 * k) *
      (h ^ 2 + 3 * h * x + 3 * x ^ 2 + k) -
      d * (2 * h ^ 2 + 3 * h * x - 3 * x ^ 2 - 4 * k)) := by
  dsimp
  ring

/-- The two alternative preimages of the actual vertex score give the
same explicit quadratic norm, without denominators. -/
theorem alternate_virtual_vertex_norm {R : Type*} [CommRing R]
    (h x d k : R) :
    let c := h ^ 3 + k * h - d
    let l := x * (h - x)
    let B := c ^ 2 + 3 * h * c * (l - 2 * k) +
      9 * h ^ 2 * ((l - k) ^ 2 + k * h ^ 2) + 27 * h ^ 3 * (x ^ 3 + k * x)
    let e := 2 * h ^ 3 + 3 * h ^ 2 * x - 3 * h * x ^ 2 - 4 * k * h - 2 * d
    4 * B = e ^ 2 + 9 * h ^ 2 * (h + x) ^ 2 * (3 * x ^ 2 + 4 * k) := by
  dsimp
  ring

/-- Dividing the direct virtual deficit by the true ordinary height
gives an odd pole and an exact square-completion in the vertex. -/
theorem virtual_deficit_cleared_pole_norm {R : Type*} [CommRing R]
    (h z d k : R) :
    let f := fun t => t ^ 3 + k * t
    4 * (d - f z + f (z - h)) =
      4 * d - h * (h ^ 2 + 4 * k) - 3 * h * (2 * z - h) ^ 2 := by
  dsimp
  ring

/-- Two true endpoint deficit polynomials share a nonzero horizontal
root only at the sum of their endpoints (or in the equal endpoint branch). -/
theorem reverse_virtual_deficit_difference {R : Type*} [CommRing R]
    (h u v d k : R) :
    let f := fun t => t ^ 3 + k * t
    (f u - f (u - h) - d) - (f v - f (v - h) - d) =
      3 * h * (u - v) * (u + v - h) := by
  dsimp
  ring

/-- At the sum supplied by the two true endpoints the reverse
deficit is their score sum minus the common exact level. -/
theorem reverse_virtual_deficit_at_endpoint_sum {R : Type*} [CommRing R]
    (u v d k : R) :
    let f := fun t => t ^ 3 + k * t
    f u - f (u - (u + v)) - d = f u + f v - d := by
  dsimp
  ring

/-- The mixed-sign squared defect is an actual difference-product
when its whole signed ordinary sum is subtracted. -/
theorem signed_square_triple_gap_product {R : Type*} [CommRing R]
    (a b e : R) :
    a ^ 2 + b ^ 2 - e ^ 2 - (a + b - e) ^ 2 =
      -2 * (a - e) * (b - e) := by
  ring

/-- The fixed-cubic mixed-sign triple score and signed square label
give a one-factor ordinary completion. -/
theorem signed_square_cubic_triple_factor {R : Type*} [CommRing R]
    (a b e k : R) :
    let s := a + b - e
    let f := fun x => x ^ 3 + k * x
    3 * (a + b) * (a ^ 2 + b ^ 2 - e ^ 2 - s ^ 2) =
      2 * (f a + f b - f e - k * s - s ^ 3) := by
  dsimp
  ring

/-- The virtual chord locus intersects the actual exposed-root
parabola exactly at the known cubic difference polynomial. -/
theorem ordinary_square_curve_virtual_specialization {R : Type*} [CommRing R]
    (h c d k : R) :
    let f := fun x => x ^ 3 + k * x
    h ^ 4 + 3 * (h ^ 2 + 2 * c * h) ^ 2 + 4 * k * h ^ 2 - 4 * d * h =
      -4 * h * (d - f (c + h) + f c) := by
  dsimp
  ring

/-- Subtracting the true-anchor quadratic projection gives a
cubic with stationary ordinary values at both visible anchors. -/
theorem actual_anchor_critical_add {R : Type*} [CommRing R]
    (x y u : R) :
    let F := fun z => 2 * z ^ 3 - 3 * (x + y) * z ^ 2 + 6 * x * y * z
    F (x + u) - F x = u ^ 2 * (3 * (x - y) + 2 * u) := by
  dsimp
  ring

/-- The discriminant of the constant true-pair-sum completion,
evaluated at the actual remaining root. -/
theorem actual_root_primitive_cubic_discriminant {R : Type*} [CommRing R]
    (a b z : R) :
    (3 * a * z ^ 2 + b) ^ 2 * (3 * a * z ^ 2 + 4 * b) =
      4 * b ^ 3 + 27 * a * (a * z ^ 3 + b * z) ^ 2 := by
  ring

/-- Two actual positive-side roots have score divisible by their sum,
also in a nonmonic primitive depressed integral normalization. -/
theorem true_pair_sum_primitive_cubic {R : Type*} [CommRing R]
    (a b u v : R) :
    (a * u ^ 3 + b * u) + (a * v ^ 3 + b * v) =
      (u + v) * (a * ((u + v) ^ 2 - 3 * u * v) + b) := by
  ring

end GoldbachResearch
