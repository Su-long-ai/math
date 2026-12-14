module

public import Mathlib

/-!
Algebra in the transverse four-dimensional charts of the cubic family.
These are polynomial identities, not a claim that blow-ups, discrepancy,
resolution, or adjunction have been formalized here.
-/

@[expose] public section

namespace GoldbachResearch.Lang

section Charts
variable {R : Type*} [CommRing R]

/-- Homogenize f(x)+f(y)+f(z)-N in a variable r. -/
def cubicHom (a b c e N x y z r : R) : R :=
  a*(x^3+y^3+z^3) + r*b*(x^2+y^2+z^2) +
    r^2*c*(x+y+z) + r^3*(3*e-N)

theorem cubicHom_scale (a b c e N x y z r t : R) :
    cubicHom a b c e N (t*x) (t*y) (t*z) (t*r) =
      t^3 * cubicHom a b c e N x y z r := by
  unfold cubicHom
  ring

/-- One blow-up in the w-chart lowers the weight by precisely one. -/
theorem cubicHom_w_chart (a b c e N x y z w : R) (j : ℕ) :
    cubicHom a b c e N (w*x) (w*y) (w*z) (w^(j+1)) =
      w^3 * cubicHom a b c e N x y z (w^j) := by
  rw [pow_succ', cubicHom_scale]

/-- In the other charts set one of x,y,z to 1. -/
theorem cubicHom_coordinate_chart (a b c e N x y z t v : R) (j : ℕ) :
    cubicHom a b c e N (t*x) (t*y) (t*z) ((t*v)^(j+1)) =
      t^3 * cubicHom a b c e N x y z (t^j * v^(j+1)) := by
  rw [mul_pow, pow_succ' t, mul_assoc, cubicHom_scale]

theorem cubicHom_last_w_chart (a b c e N x y z w : R) :
    cubicHom a b c e N x y z (w^0) =
      (a*x^3+b*x^2+c*x+e) + (a*y^3+b*y^2+c*y+e) +
        (a*z^3+b*z^2+c*z+e) - N := by
  unfold cubicHom
  ring

theorem cubicHom_exceptional (a b c e N x y z v : R) (j : ℕ) :
    cubicHom a b c e N x y z ((0 : R)^(j+1) * v^(j+2)) = a*(x^3+y^3+z^3) := by
  simp [cubicHom]

theorem cubicHom_last_exceptional_zero (a b c e N x y z : R) :
    cubicHom a b c e N x y z ((0 : R)^0 * (0 : R)^1) = a*(x^3+y^3+z^3) := by
  simp [cubicHom]

end Charts

section Derivatives
variable {K : Type*} [Field K] [CharZero K]

theorem fermat_chart_derivative (a y z : K) (ha : a ≠ 0)
    (h : a * ((1 : K)^3 + y^3 + z^3) = 0) :
    3*a*y^2 ≠ 0 ∨ 3*a*z^2 ≠ 0 := by
  by_contra! hz
  have h3 : (3 : K) ≠ 0 := by norm_num
  have hy : y = 0 := by
    by_contra hny
    exact (mul_ne_zero (mul_ne_zero h3 ha) (pow_ne_zero 2 hny)) hz.1
  have hzz : z = 0 := by
    by_contra hnz
    exact (mul_ne_zero (mul_ne_zero h3 ha) (pow_ne_zero 2 hnz)) hz.2
  simp [hy, hzz, ha] at h

/-- A finite set of levels suffices to catch simultaneous vanishing of all
three derivatives, also over an algebraic closure of the ground field. -/
theorem finite_bad_cubic_levels (f : Polynomial K) (hf : f.natDegree = 3) :
    ∃ bad : Finset K, ∀ (x y z : K), f.derivative.eval x = 0 →
      f.derivative.eval y = 0 → f.derivative.eval z = 0 →
      (f.eval x + f.eval y + f.eval z) ∈ bad := by
  classical
  have hd : f.derivative ≠ 0 := by
    intro h
    have he := Polynomial.natDegree_derivative f
    rw [hf, h] at he
    norm_num at he
  let S := f.derivative.roots.toFinset
  have mem (x : K) (hx : f.derivative.eval x = 0) : x ∈ S :=
    Multiset.mem_toFinset.mpr ((Polynomial.mem_roots hd).mpr hx)
  refine ⟨((S ×ˢ S) ×ˢ S).image (fun p => f.eval p.1.1 + f.eval p.1.2 + f.eval p.2), ?_⟩
  intro x y z hx hy hz
  exact Finset.mem_image.mpr ⟨((x,y),z), Finset.mem_product.mpr
    ⟨Finset.mem_product.mpr ⟨mem x hx, mem y hy⟩, mem z hz⟩, rfl⟩

end Derivatives

end GoldbachResearch.Lang
