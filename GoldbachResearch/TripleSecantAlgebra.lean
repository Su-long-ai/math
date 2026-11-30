import Mathlib.Tactic.Ring

namespace GoldbachResearch.TripleSecant

def cubic {R : Type*} [CommRing R] (k x : R) : R := x^3 + k*x

/-- The full degree-three expansion along one true affine secant.
Every coordinate may be signed and the two score points need not
have zero ordinary defect. -/
theorem score_expansion {R : Type*} [CommRing R]
    (k t p₁ p₂ p₃ v₁ v₂ v₃ : R) :
    cubic k (p₁+t*v₁) + cubic k (p₂+t*v₂) + cubic k (p₃+t*v₃)
      - (cubic k p₁ + cubic k p₂ + cubic k p₃)
      = t * ((v₁^3+v₂^3+v₃^3)*t^2
        + 3*(p₁*v₁^2+p₂*v₂^2+p₃*v₃^2)*t
        + ((3*p₁^2+k)*v₁+(3*p₂^2+k)*v₂+(3*p₃^2+k)*v₃)) := by
  unfold cubic
  ring

/-- The exact product relation preserves all common divisors of the
leading and quadratic coefficients when a genuine integer point is
known. -/
theorem third_product_rewrite {R : Type*} [CommRing R]
    (A B g : R) :
    -(A*g^2+B*g) = g * (-(B+A*g)) := by
  ring

/-- Clearing the two exact secant-coefficient equations produces
the eliminated polynomial, with no assumption about the signs of the roots. -/
theorem adaptive_ratio_elimination {R : Type*} [CommRing R]
    (a b k x w E D : R)
    (hE : E = -3*b*x*w^2-(a+b)*w^3)
    (hD : D = b*(3*x^2+k)*w-a*w^3) :
    (E+(a+b)*w^3)^2 - 3*b*w^3*D - 3*a*b*w^6 + 3*b^2*k*w^4 = 0 := by
  rw [hE, hD]
  ring

/-- The exact weighted cofactors sum to zero at the true common
secant. This is the denominator-free numerator identity and does
not assert that the three cofactors are equal. -/
theorem cofactor_balance_numerator {R : Type*} [CommRing R]
    (p₁ p₂ p₃ u v w r : R)
    (h : 3*(p₁*u^2+p₂*v^2+p₃*w^2) = -(1+r)*(u^3+v^3+w^3)) :
    u^2*(3*p₁+(1+r)*u) + v^2*(3*p₂+(1+r)*v) + w^2*(3*p₃+(1+r)*w) = 0 := by
  calc
    _ = 3*(p₁*u^2+p₂*v^2+p₃*w^2) + (1+r)*(u^3+v^3+w^3) := by ring
    _ = 0 := by rw [h]; ring

/-- The simultaneous numerator / denominator zero at a pure last
chord implies the displayed fixed quadratic in the true ratio. -/
theorem pure_last_pole_obstruction {R : Type*} [CommRing R] (z r : R)
    (h : r = -1-3*z) :
    r^2-r+1 = 3*(3*z^2+3*z+1) := by
  rw [h]
  ring

end GoldbachResearch.TripleSecant
