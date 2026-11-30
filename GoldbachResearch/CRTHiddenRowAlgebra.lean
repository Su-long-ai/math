import GoldbachResearch.Resultant

namespace GoldbachResearch

/-- The gradient-looking lift is already a polynomial Newton identity. -/
theorem cubic_gradient_is_newton {R : Type*} [CommRing R] (a b c d : R) :
    let H := a + b - c - d
    let Q := a ^ 2 + b ^ 2 - c ^ 2 - d ^ 2
    let T := a ^ 3 + b ^ 3 - c ^ 3 - d ^ 3
    2 * T - 3 * (a + b) * Q + 6 * (a * b) * H =
      H * (3 * (a + b) * H - 3 * Q - H ^ 2) := by
  dsimp
  ring

/-- The mixed cubic gradient difference has the square of the actual gap. -/
theorem cubic_gradient_difference {R : Type*} [CommRing R] (a b x : R) :
    (2 * x ^ 3 - 3 * (a + b) * x ^ 2 + 6 * a * b * x) -
      (2 * a ^ 3 - 3 * (a + b) * a ^ 2 + 6 * a * b * a) =
      (x - a) ^ 2 * (2 * x + a - 3 * b) := by
  ring

/-- The hidden row is recovered from the secant of three power labels. -/
theorem crt_hidden_row_secant {F : Type*} [Field F]
    (r s u v h q t : F)
    (hrs : r ≠ s) (hu : u ≠ 0)
    (hh : h = u + v) (hq : q = r * u + s * v)
    (ht : t = r ^ 2 * u + s ^ 2 * v) :
    (t - s ^ 2 * h) / (q - s * h) - s = r := by
  have hd : q - s * h = (r - s) * u := by rw [hh, hq]; ring
  have hn : t - s ^ 2 * h = (r + s) * ((r - s) * u) := by rw [hh, ht]; ring
  have hne : (r - s) * u ≠ 0 := mul_ne_zero (sub_ne_zero.mpr hrs) hu
  rw [hd, hn, mul_div_cancel_right₀ _ hne]
  ring

/-- With an active hidden stride, the first three labels determine its row
and the two signed strides, without assuming the other row is a unit. -/
theorem crt_hidden_row_unique {F : Type*} [Field F]
    (r r' s u u' v v' h q t : F)
    (hrs : r ≠ s) (hr's : r' ≠ s) (hu : u ≠ 0) (hu' : u' ≠ 0)
    (hh : h = u + v) (hq : q = r * u + s * v)
    (ht : t = r ^ 2 * u + s ^ 2 * v)
    (hh' : h = u' + v') (hq' : q = r' * u' + s * v')
    (ht' : t = r' ^ 2 * u' + s ^ 2 * v') :
    r = r' ∧ u = u' ∧ v = v' := by
  have hrr' : r = r' :=
    (crt_hidden_row_secant r s u v h q t hrs hu hh hq ht).symm.trans
      (crt_hidden_row_secant r' s u' v' h q t hr's hu' hh' hq' ht')
  subst r'
  have hdiff : (r - s) * u = (r - s) * u' := by
    calc
      _ = q - s * h := by rw [hq, hh]; ring
      _ = _ := by rw [hq', hh']; ring
  have huu' : u = u' := mul_left_cancel₀ (sub_ne_zero.mpr hrs) hdiff
  refine ⟨rfl, huu', ?_⟩
  rw [huu'] at hh
  exact add_left_cancel (hh.symm.trans hh')

end GoldbachResearch
