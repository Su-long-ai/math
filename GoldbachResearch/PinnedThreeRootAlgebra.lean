import Mathlib.Tactic.Ring

namespace GoldbachResearch.PinnedThreeRoot

def f {R : Type*} [CommRing R] (k x : R) : R := x ^ 3 + k * x

/-- The exact two-gap factor in a true 1-versus-2 triple. -/
theorem virtual_pair_score {R : Type*} [CommRing R] (k c y z : R) :
    f k (y+z-c) + f k c - f k y - f k z =
      3 * (y+z) * (c-y) * (c-z) := by
  unfold f
  ring

/-- At a real sextuple the projected squared boundary recovers two true gaps. -/
theorem square_specialization {R : Type*} [CommRing R] (a b c d y z : R) :
    let h := a+b+c-d-y-z
    let K := a^2+b^2+c^2-d^2-y^2-z^2
    K+2*d^2-2*d*(a+b-h)+(a+b-h)^2-a^2-b^2 = 2*(c-y)*(c-z) := by
  dsimp
  ring

/-- The zero locus of the virtual two-root boundary is not a genuine
three-disjoint-opposite-gap component: the boundary is their product. -/
theorem virtual_boundary {R : Type*} [CommRing R] (k c d y z : R) :
    let s := d+y+z-c
    let q := d^2+y^2+z^2-c^2
    let C := f k d+f k y+f k z-f k c
    3*s*q - s^3 + 2*k*s - 2*C = 6*(c-d)*(c-y)*(c-z) := by
  dsimp [f]
  ring

/-- At fixed square/cubic defects, the pinned integer Q divides a monic
cubic T(h) independent of d. This formalizes the ring identity, not the
subsequent sparse counting, integer divisor bound or irreducible-cubic test. -/
theorem pinned_defect_monic {R : Type*} [CommRing R] (k a b c d y z : R) :
    let h := a+b+c-d-y-z
    let K := a^2+b^2+c^2-d^2-y^2-z^2
    let L := f k a+f k b+f k c-f k d-f k y-f k z
    let Q := K+2*d^2-2*d*(a+b-h)+(a+b-h)^2-a^2-b^2
    3*(c-d)*Q = h*(h^2-3*(a+b)*h+6*a*b)-3*K*(a+b-h)+2*L-2*k*h := by
  dsimp [f]
  ring

end GoldbachResearch.PinnedThreeRoot
