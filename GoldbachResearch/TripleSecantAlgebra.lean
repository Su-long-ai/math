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

/-- Discriminant identity for the true fixed-degree quartic chart. -/
theorem quadratic_chart_discriminant {R : Type*} [CommRing R]
    (a b c z : R) (h : a*z^2 + b*z+c=0) :
    (2*a*z+b)^2 = b^2-4*a*c := by
  calc
    _ = b^2-4*a*c+4*a*(a*z^2+b*z+c) := by ring
    _ = _ := by rw [h]; ring

/-- The exact scalar on the actual rational flex plane. -/
theorem flex_pair_sum {R : Type*} [CommRing R] (k s x : R) :
    cubic k x + cubic k (s-x) = 3*s*x^2-3*s^2*x+s^3+k*s := by
  unfold cubic
  ring

/-- A pure quadratic graph discriminant after the two native variables
have been changed, with all coefficients independent. -/
theorem pure_quadratic_graph_discriminant {R : Type*} [CommRing R]
    (b₀ b₁ b₂ z : R) :
    ((3*z^2+3*z+1)*b₁-1)^2
      - 4*((3*z^2+3*z+1)*b₂)*((3*z^2+3*z+1)*b₀-3*z-1)
    = (b₁^2-4*b₂*b₀)*(3*z^2+3*z+1)^2
      +(4*b₂*(3*z+1)-2*b₁)*(3*z^2+3*z+1)+1 := by
  ring

/-- Difference-coordinate quadratic form obtained by subtracting the
square of the remaining weighted linear moment. -/
theorem weighted_three_center_norm {R : Type*} [CommRing R]
    (a b c x y z : R) :
    (a+b+c)*(a*x^2+b*y^2+c*z^2) - (a*x+b*y+c*z)^2
      = a*b*(x-y)^2 + a*c*(x-z)^2 + b*c*(y-z)^2 := by
  ring

/-- Its binary determinant is nonzero on the genuine nonresonant
weight combinations because it is this exact product. -/
theorem weighted_center_binary_determinant {R : Type*} [CommRing R]
    (a b c : R) :
    (a*(b+c))*(b*(a+c)) - (a*b)^2 = a*b*c*(a+b+c) := by
  ring

end GoldbachResearch.TripleSecant
