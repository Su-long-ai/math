import GoldbachResearch.Resultant

namespace GoldbachResearch

/-- The division-free offset identity: balancing the square offsets kills
the terms involving the center `X`, while the ordinary defect is `a+b`. -/
theorem signedOffset_fixedScore {R : Type*} [CommRing R] (X a b m : R)
    (h : X * (a + b) = 2 * m ^ 2 - a ^ 2 - b ^ 2) :
    (X + a) ^ 3 + (X + b) ^ 3 - (X - m) ^ 3 - (X + m) ^ 3 = a ^ 3 + b ^ 3 ∧
      (X + a) + (X + b) - (X - m) - (X + m) = a + b := by
  constructor
  · calc
      _ = a ^ 3 + b ^ 3 + 3 * X * (X * (a + b) + a ^ 2 + b ^ 2 - 2 * m ^ 2) := by ring
      _ = _ := by rw [h]; ring
  · ring

/-- In the fixed-score family, `q=s²/H` can be handled without division. -/
theorem signedOffset_construction {R : Type*} [CommRing R] (H h s q : R)
    (hq : H * q = s ^ 2) :
    let a := H * h
    let b := H * (1 - h)
    let m := H * h + s
    let X := 4 * h * s + 2 * H * h + 2 * q - H
    X * (a + b) = 2 * m ^ 2 - a ^ 2 - b ^ 2 ∧
      a + b = H ∧ a ^ 3 + b ^ 3 = H ^ 3 * (3 * h ^ 2 - 3 * h + 1) := by
  dsimp
  refine ⟨?_, by ring, by ring⟩
  calc
    _ = 2 * (H * h + s) ^ 2 - (H * h) ^ 2 - (H * (1 - h)) ^ 2 +
          2 * (H * q - s ^ 2) := by ring
    _ = _ := by rw [hq]; ring

/-- Under the shear `(x,y) ↦ (x,x+y)`, the signed mixed coefficient with
two second slots is `C+2*B+A₁` in the original coordinates. -/
theorem signedBinaryTensor_shear {R : Type*} [CommRing R]
    (e₁ e₂ e₃ e₄ x₁ x₂ x₃ x₄ y₁ y₂ y₃ y₄ : R) :
    let C := e₁ * x₁ ^ 3 + e₂ * x₂ ^ 3 + e₃ * x₃ ^ 3 + e₄ * x₄ ^ 3
    let B := e₁ * y₁ * x₁ ^ 2 + e₂ * y₂ * x₂ ^ 2 + e₃ * y₃ * x₃ ^ 2 + e₄ * y₄ * x₄ ^ 2
    let A₁ := e₁ * y₁ ^ 2 * x₁ + e₂ * y₂ ^ 2 * x₂ + e₃ * y₃ ^ 2 * x₃ + e₄ * y₄ ^ 2 * x₄
    e₁ * (x₁ + y₁) ^ 2 * x₁ + e₂ * (x₂ + y₂) ^ 2 * x₂ +
      e₃ * (x₃ + y₃) ^ 2 * x₃ + e₄ * (x₄ + y₄) ^ 2 * x₄ = C + 2 * B + A₁ := by
  dsimp
  ring

/-- Isolate the first unknown of a three-column Vandermonde matrix by
testing the polynomial `(X-s)(X-t)` against the three zero moments. -/
theorem vandermonde3_first_zero {R : Type*} [CommRing R] [IsDomain R]
    (r s t x y z : R) (hrs : r ≠ s) (hrt : r ≠ t)
    (h₀ : x + y + z = 0) (h₁ : r * x + s * y + t * z = 0)
    (h₂ : r ^ 2 * x + s ^ 2 * y + t ^ 2 * z = 0) :
    x = 0 := by
  have hp : ((r - s) * (r - t)) * x = 0 := by
    calc
      _ = (r ^ 2 * x + s ^ 2 * y + t ^ 2 * z) -
          (s + t) * (r * x + s * y + t * z) + s * t * (x + y + z) := by ring
      _ = 0 := by rw [h₂, h₁, h₀]; ring
  exact (mul_eq_zero.mp hp).resolve_left
    (mul_ne_zero (sub_ne_zero.mpr hrs) (sub_ne_zero.mpr hrt))

/-- Three distinct scalar ratios give uniqueness from moments of degrees
zero, one and two. Any nonzero column weights can be absorbed into the
three unknowns before applying this theorem. -/
theorem vandermonde3_moments_unique {R : Type*} [CommRing R] [IsDomain R]
    (r s t x y z x' y' z' : R) (hrs : r ≠ s) (hrt : r ≠ t) (hst : s ≠ t)
    (h₀ : x + y + z = x' + y' + z')
    (h₁ : r * x + s * y + t * z = r * x' + s * y' + t * z')
    (h₂ : r ^ 2 * x + s ^ 2 * y + t ^ 2 * z = r ^ 2 * x' + s ^ 2 * y' + t ^ 2 * z') :
    x = x' ∧ y = y' ∧ z = z' := by
  have d₀ : (x - x') + (y - y') + (z - z') = 0 := by
    calc
      _ = (x + y + z) - (x' + y' + z') := by ring
      _ = 0 := sub_eq_zero.mpr h₀
  have d₁ : r * (x - x') + s * (y - y') + t * (z - z') = 0 := by
    calc
      _ = (r * x + s * y + t * z) - (r * x' + s * y' + t * z') := by ring
      _ = 0 := sub_eq_zero.mpr h₁
  have d₂ : r ^ 2 * (x - x') + s ^ 2 * (y - y') + t ^ 2 * (z - z') = 0 := by
    calc
      _ = (r ^ 2 * x + s ^ 2 * y + t ^ 2 * z) -
        (r ^ 2 * x' + s ^ 2 * y' + t ^ 2 * z') := by ring
      _ = 0 := sub_eq_zero.mpr h₂
  refine ⟨sub_eq_zero.mp (vandermonde3_first_zero r s t _ _ _ hrs hrt d₀ d₁ d₂), ?_, ?_⟩
  · apply sub_eq_zero.mp
    apply vandermonde3_first_zero s r t (y - y') (x - x') (z - z') (Ne.symm hrs) hst
    · simpa only [add_assoc, add_comm, add_left_comm] using d₀
    · simpa only [add_assoc, add_comm, add_left_comm] using d₁
    · simpa only [add_assoc, add_comm, add_left_comm] using d₂
  · apply sub_eq_zero.mp
    apply vandermonde3_first_zero t r s (z - z') (x - x') (y - y') (Ne.symm hrt) (Ne.symm hst)
    · simpa only [add_assoc, add_comm, add_left_comm] using d₀
    · simpa only [add_assoc, add_comm, add_left_comm] using d₁
    · simpa only [add_assoc, add_comm, add_left_comm] using d₂

/-- Centered second and third numerators of a weighted two-point measure,
with both denominators cleared. The two weights may be signed. -/
theorem twoWeights_centeredNumerators {R : Type*} [CommRing R] (W V r s : R) :
    let E := W + V
    let A₁ := W * r + V * s
    let B := W * r ^ 2 + V * s ^ 2
    let C := W * r ^ 3 + V * s ^ 3
    E * B - A₁ ^ 2 = W * V * (r - s) ^ 2 ∧
      E ^ 2 * C - 3 * E * A₁ * B + 2 * A₁ ^ 3 = W * V * (V - W) * (r - s) ^ 3 := by
  dsimp
  exact ⟨by ring, by ring⟩

/-- The division-free singular relation for two ratio blocks of weights
`W` and `V = E-W`. -/
theorem twoWeights_singularRelation {R : Type*} [CommRing R] (W V r s : R) :
    let E := W + V
    let A₁ := W * r + V * s
    let B := W * r ^ 2 + V * s ^ 2
    let C := W * r ^ 3 + V * s ^ 3
    let P := E * B - A₁ ^ 2
    let T := E ^ 2 * C - 3 * E * A₁ * B + 2 * A₁ ^ 3
    W * V * (T ^ 2 + 4 * P ^ 3) - E ^ 2 * P ^ 3 = 0 := by
  obtain ⟨hP, hT⟩ := twoWeights_centeredNumerators W V r s
  dsimp only at hP hT ⊢
  rw [hP, hT]
  ring

/-- With equal norms `wᵢ*bᵢ=c`, multiplying the third elementary
symmetric sum by `c` is the product of four roots times the sum of their
respective conjugate coordinates. -/
theorem normCircle_e3_product_identity {R : Type*} [CommRing R]
    (w₁ w₂ w₃ w₄ b₁ b₂ b₃ b₄ c : R)
    (h₁ : w₁ * b₁ = c) (h₂ : w₂ * b₂ = c) (h₃ : w₃ * b₃ = c) (h₄ : w₄ * b₄ = c) :
    c * (w₁ * w₂ * w₃ + w₁ * w₂ * w₄ + w₁ * w₃ * w₄ + w₂ * w₃ * w₄) =
      w₁ * w₂ * w₃ * w₄ * (b₁ + b₂ + b₃ + b₄) := by
  calc
    _ = (w₄ * b₄) * (w₁ * w₂ * w₃) + (w₃ * b₃) * (w₁ * w₂ * w₄) +
        (w₂ * b₂) * (w₁ * w₃ * w₄) + (w₁ * b₁) * (w₂ * w₃ * w₄) := by
      rw [h₁, h₂, h₃, h₄]
      ring
    _ = _ := by ring

/-- The vanishing conjugate sum and nonzero common norm force `e₃=0`. -/
theorem normCircle_e3_eq_zero {R : Type*} [CommRing R] [IsDomain R]
    (w₁ w₂ w₃ w₄ b₁ b₂ b₃ b₄ c : R)
    (h₁ : w₁ * b₁ = c) (h₂ : w₂ * b₂ = c) (h₃ : w₃ * b₃ = c) (h₄ : w₄ * b₄ = c)
    (hc : c ≠ 0) (hsum : b₁ + b₂ + b₃ + b₄ = 0) :
    w₁ * w₂ * w₃ + w₁ * w₂ * w₄ + w₁ * w₃ * w₄ + w₂ * w₃ * w₄ = 0 := by
  have h := normCircle_e3_product_identity w₁ w₂ w₃ w₄ b₁ b₂ b₃ b₄ c h₁ h₂ h₃ h₄
  rw [hsum, mul_zero] at h
  exact (mul_eq_zero.mp h).resolve_left hc

set_option maxRecDepth 16384 in
set_option maxHeartbeats 3000000 in
/-- Finite residue check at `(8,7;5,9)`, after the linear tangent
condition has eliminated `d₁=d₃-3(d₂+d₄)`. The only simultaneous zero of
the remaining quadratic and cubic tangent conditions is the zero tuple.
This uses kernel reduction on all residue representatives. -/
theorem lineFreeWitness_mod13_tangentCheck :
    ∀ d₂ d₃ d₄ : Fin 13,
      let x : ℤ := d₂.val
      let y : ℤ := d₃.val
      let z : ℤ := d₄.val
      let t := y - 3 * (x + z)
      (8 * t ^ 2 + 7 * x ^ 2 - 5 * y ^ 2 - 9 * z ^ 2) % 13 = 0 →
        (t ^ 3 + x ^ 3 - y ^ 3 - z ^ 3) % 13 = 0 →
        d₂ = 0 ∧ d₃ = 0 ∧ d₄ = 0 := by
  decide

end GoldbachResearch
