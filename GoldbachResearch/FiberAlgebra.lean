import GoldbachResearch.Resultant

namespace GoldbachResearch

/-- The three ordinary power defects of the ordered block `(a,b;c,d)`. -/
def linearDefect (a b c d : ℤ) : ℤ := (a + b) - (c + d)

def quadraticDefect (a b c d : ℤ) : ℤ := (a ^ 2 + b ^ 2) - (c ^ 2 + d ^ 2)

def cubicDefect (a b c d : ℤ) : ℤ := (a ^ 3 + b ^ 3) - (c ^ 3 + d ^ 3)

def crossResultant (a b c d : ℤ) : ℤ := (a - c) * (a - d) * (b - c) * (b - d)

def translatedCubicDefect (a b c d t : ℤ) : ℤ :=
  cubicDefect (a + t) (b + t) (c + t) (d + t)

/-- The common-translation parameters of two equal cubic levels obey a
linear relation once their nonzero difference has been cancelled. -/
theorem quadraticDefect_add_translationSum_mul_linearDefect_eq_zero
    (a b c d s t : ℤ) (hst : s ≠ t)
    (heq : translatedCubicDefect a b c d s = translatedCubicDefect a b c d t) :
    quadraticDefect a b c d + (s + t) * linearDefect a b c d = 0 := by
  have hfactor :
      translatedCubicDefect a b c d s - translatedCubicDefect a b c d t =
        3 * (s - t) * (quadraticDefect a b c d + (s + t) * linearDefect a b c d) := by
    unfold translatedCubicDefect cubicDefect quadraticDefect linearDefect
    ring
  rw [heq, sub_self] at hfactor
  rcases mul_eq_zero.mp hfactor.symm with hleft | hright
  · rcases mul_eq_zero.mp hleft with hthree | hdiff
    · norm_num at hthree
    · exact (hst (sub_eq_zero.mp hdiff)).elim
  · exact hright

/-- A fixed nondegenerate shape has at most two translations at any cubic
level. Indeed, three distinct translates at that level force both lower
defects to vanish and hence force the cross resultant to be zero. -/
theorem translatedCubicDefect_eq_twoTranslations
    (a b c d r s t : ℤ)
    (hR : crossResultant a b c d ≠ 0) (hrs : r ≠ s)
    (hrsLevel : translatedCubicDefect a b c d r = translatedCubicDefect a b c d s)
    (hrtLevel : translatedCubicDefect a b c d r = translatedCubicDefect a b c d t) :
    t = r ∨ t = s := by
  by_cases htr : t = r
  · exact Or.inl htr
  by_cases hts : t = s
  · exact Or.inr hts
  have hqs := quadraticDefect_add_translationSum_mul_linearDefect_eq_zero
    a b c d r s hrs hrsLevel
  have hqt := quadraticDefect_add_translationSum_mul_linearDefect_eq_zero
    a b c d r t (Ne.symm htr) hrtLevel
  have hprod : (s - t) * linearDefect a b c d = 0 := by
    calc
      (s - t) * linearDefect a b c d =
          (quadraticDefect a b c d + (r + s) * linearDefect a b c d) -
            (quadraticDefect a b c d + (r + t) * linearDefect a b c d) := by ring
      _ = 0 := by rw [hqs, hqt, sub_self]
  have hh : linearDefect a b c d = 0 := by
    rcases mul_eq_zero.mp hprod with hdiff | hh
    · exact (hts (sub_eq_zero.mp hdiff).symm).elim
    · exact hh
  have hq : quadraticDefect a b c d = 0 := by simpa [hh] using hqs
  have hid : linearDefect a b c d ^ 4 + 3 * quadraticDefect a b c d ^ 2 -
      4 * linearDefect a b c d * cubicDefect a b c d =
        12 * crossResultant a b c d := by
    unfold linearDefect quadraticDefect cubicDefect crossResultant
    calc
      _ = 12 * (a - c) * (a - d) * (b - c) * (b - d) :=
        fourPointCubicResultant a b c d
      _ = _ := by ring
  have hzero : (12 : ℤ) * crossResultant a b c d = 0 := by
    simpa [hh, hq] using hid.symm
  rcases mul_eq_zero.mp hzero with htwelve | hcross
  · norm_num at htwelve
  · exact (hR hcross).elim

/-- The linear defect and the two ordered internal differences determine
an ordered four-point shape up to common translation. -/
theorem commonTranslation_of_shape_eq
    (a b c d a' b' c' d' : ℤ)
    (hh : linearDefect a b c d = linearDefect a' b' c' d')
    (hu : a - b = a' - b') (hv : c - d = c' - d') :
    ∃ t : ℤ, a' = a + t ∧ b' = b + t ∧ c' = c + t ∧ d' = d + t := by
  unfold linearDefect at hh
  refine ⟨d' - d, ?_, ?_, ?_, ?_⟩ <;> omega

/-- Three cross differences already determine the shape up to translation.
The fourth cross difference supplies the remaining factor in the resultant. -/
theorem commonTranslation_of_crossDifferences_eq
    (a b c d a' b' c' d' : ℤ)
    (hac : a - c = a' - c')
    (had : a - d = a' - d')
    (hbc : b - c = b' - c') :
    ∃ t : ℤ, a' = a + t ∧ b' = b + t ∧ c' = c + t ∧ d' = d + t := by
  refine ⟨c' - c, ?_, ?_, ?_, ?_⟩ <;> omega

/-- For the signed coordinates `(a,b,-c,-d)`, pairing and taking
sums/differences turns a cubic level into a quadratic equation in the
pair differences once the pair sums are fixed. -/
theorem signedCubic_pairSumDifference (x y z w : ℤ) :
    4 * (x ^ 3 + y ^ 3 + z ^ 3 + w ^ 3) =
      (x + y) ^ 3 + (z + w) ^ 3 +
        3 * (x + y) * (x - y) ^ 2 + 3 * (z + w) * (z - w) ^ 2 := by
  ring

/-- An affine direction preserving both the linear and cubic levels must
have a zero pair sum (and therefore a zero sum in the complementary pair).
This is the direction condition used to identify resonant lines. -/
theorem signedCubic_zeroDirection_pairSum_eq_zero
    (x y z w : ℤ) (hsum : x + y + z + w = 0)
    (hcube : x ^ 3 + y ^ 3 + z ^ 3 + w ^ 3 = 0) :
    x + y = 0 ∨ x + z = 0 ∨ y + z = 0 := by
  have hw : w = -(x + y + z) := by omega
  have hid : x ^ 3 + y ^ 3 + z ^ 3 + w ^ 3 =
      (-3 : ℤ) * ((x + y) * (x + z) * (y + z)) := by
    rw [hw]
    ring
  rw [hcube] at hid
  rcases mul_eq_zero.mp hid.symm with hthree | hprod
  · norm_num at hthree
  rcases mul_eq_zero.mp hprod with hfirst | hyz
  · rcases mul_eq_zero.mp hfirst with hxy | hxz
    · exact Or.inl hxy
    · exact Or.inr (Or.inl hxz)
  · exact Or.inr (Or.inr hyz)

/-- An exact family with constant linear and cubic defects as `t` varies,
but changing quadratic defect and cross resultant. Nondegeneracy and bounds
on the endpoints are separate from these identities. -/
theorem fixedLinearCubicDefect_family (t k : ℤ) :
    let a := t + 4 * k
    let b := 2 * t - k
    let c := t - 4 * k
    let d := 2 * t + k
    linearDefect a b c d = 6 * k ∧
      cubicDefect a b c d = 126 * k ^ 3 ∧
      quadraticDefect a b c d = 8 * k * t ∧
      crossResultant a b c d = 16 * k ^ 2 * (t ^ 2 - 9 * k ^ 2) := by
  dsimp [linearDefect, cubicDefect, quadraticDefect, crossResultant]
  exact ⟨by ring, by ring, by ring, by ring⟩

/-- At fixed linear and cubic defects, the three complementary signed
linear coordinates satisfy an equation quadratic in any one coordinate. -/
theorem cubicDefect_hadamard (a b c d : ℤ) :
    let h := linearDefect a b c d
    let X := a + b + c + d
    let Y := a - b + c - d
    let Z := a - b - c + d
    16 * cubicDefect a b c d =
      h ^ 3 + 3 * h * (X ^ 2 + Y ^ 2 + Z ^ 2) + 6 * X * Y * Z := by
  dsimp [linearDefect, cubicDefect]
  ring

/-- The cubic level becomes divisible by the linear defect after imposing a
homogeneous linear relation between the first two defects. -/
theorem cubicDefect_quadraticProjection (a b c d : ℤ) :
    let h := linearDefect a b c d
    let q := quadraticDefect a b c d
    let T := c + d
    4 * cubicDefect a b c d = h ^ 3 + 3 * h * ((a - b) ^ 2 - T ^ 2) + 6 * q * T := by
  dsimp [linearDefect, quadraticDefect, cubicDefect]
  ring

/-- A denominator-free depressed-cubic factorization for two sums of the
same integral cubic. -/
theorem cubic_twoSum_depressedFactorization (α β γ δ x y : ℤ) :
    let P (z : ℤ) := α * z ^ 3 + β * z ^ 2 + γ * z + δ
    let U := 3 * α * x + β
    let V := 3 * α * y + β
    let K := 9 * α * γ - 3 * β ^ 2
    let J := 2 * β ^ 3 - 9 * α * β * γ + 27 * α ^ 2 * δ
    27 * α ^ 2 * (P x + P y) - 2 * J =
      (U + V) * (U ^ 2 - U * V + V ^ 2 + K) := by
  dsimp
  ring

/-- The nonlinear family obtained by exchanging the two roots in one
Hadamard coordinate and clearing denominators. The inequalities restricting
its parameter and proving nonresonance are addressed in the research note. -/
theorem fixedLinearCubicDefect_nonlinearFamily (j s : ℤ) :
    let a := j ^ 2 - s ^ 2 + s * j
    let b := j ^ 2 - s ^ 2 - s * j
    let c := j ^ 2 - 4 * s ^ 2 - 2 * s * j
    let d := j ^ 2 - 4 * s ^ 2 + 2 * s * j
    linearDefect a b c d = 6 * s ^ 2 ∧
      cubicDefect a b c d = 126 * s ^ 6 ∧
      quadraticDefect a b c d = 6 * s ^ 2 * (j ^ 2 - 5 * s ^ 2) ∧
      crossResultant a b c d = 9 * s ^ 4 * (j ^ 2 - s ^ 2) * (j ^ 2 - 9 * s ^ 2) := by
  dsimp [linearDefect, cubicDefect, quadraticDefect, crossResultant]
  exact ⟨by ring, by ring, by ring, by ring⟩

end GoldbachResearch
