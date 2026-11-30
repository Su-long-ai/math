import Mathlib.Tactic.Ring

namespace GoldbachResearch.AnchoredDeepRow

def cubic {R : Type*} [CommRing R] (k x : R) : R := x^3 + k*x

/-- Difference of two native depth-two contacts; the real third row
makes its first formal coefficient linear in the three short digits. -/
theorem contact_expansion {R : Type*} [CommRing R]
    (k x r u C L E : R) :
    cubic k (x+u*C) - cubic k x
      - cubic k (r+u*(E+L)) + cubic k (r+u*E)
    = u * ((3*x^2+k)*C - (3*r^2+k)*L
      + u*(3*x*C^2 - 3*r*((E+L)^2-E^2))
      + u^2*(C^3-(E+L)^3+E^3)) := by
  unfold cubic
  ring

/-- Top degree after using both actual own-row constraints:
the pure L³ cancels, the mixed U·L² coefficient is 3p. -/
theorem own_prime_top_form {R : Type*} [CommRing R]
    (p U V L : R) :
    (L+p*U)^3 - (L+p*V)^3+(p*V)^3
      = 3*p*L^2*(U-V)+3*p^2*L*(U^2-V^2)+p^3*U^3 := by
  ring

end GoldbachResearch.AnchoredDeepRow
