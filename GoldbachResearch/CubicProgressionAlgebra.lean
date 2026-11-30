import Mathlib.Data.Int.Basic
import Mathlib.Algebra.GCDMonoid.Nat
import Mathlib.Tactic.Ring

/-!
Small algebraic kernels of the cubic progression cuts. The congruence counting,
local coefficient bounds, and global eighth-moment estimates are not formalized here.
-/

namespace GoldbachResearch.CubicProgression

def cubic (a b c d x : ℤ) : ℤ := a * x^3 + b * x^2 + c * x + d

def pairFactor (a b c x y : ℤ) : ℤ :=
  a * (x^2 + x*y + y^2) + b*(x+y) + c

theorem cubicDifference (a b c d x y : ℤ) :
    cubic a b c d x - cubic a b c d y = (x-y)*pairFactor a b c x y := by
  unfold cubic pairFactor
  ring

theorem eisensteinNormTransform (a b c x y : ℤ) :
    (3*a*x+b)^2 + (3*a*x+b)*(3*a*y+b) + (3*a*y+b)^2 =
      9*a*pairFactor a b c x y + 3*b^2 - 9*a*c := by
  unfold pairFactor
  ring

theorem squareTransform (a b c x y : ℤ) :
    (3*a*(x+y)+2*b)^2 =
      12*a*pairFactor a b c x y - 3*a^2*(x-y)^2 - 12*a*c + 4*b^2 := by
  unfold pairFactor
  ring

theorem signedTriplePairProduct (x y z : ℤ) :
    x^3+y^3+z^3 = (x+y+z)^3 - 3*(x+y)*(y+z)*(z+x) := by
  ring

def movingCubic (a b c d e f g t k : ℤ) : ℤ :=
  a*t^3 + b*t^2 + c*t*k + d*k^2 + e*t + f*k + g

def liftedQuintic (a b c d e f g w k : ℤ) : ℤ :=
  a*w^3 + b*w^2*k + c*w*k^3 + d*k^5 + e*w*k^2 + f*k^4 + g*k^3

theorem quinticLift (a b c d e f g t k : ℤ) :
    liftedQuintic a b c d e f g (t*k) k = k^3 * movingCubic a b c d e f g t k := by
  unfold liftedQuintic movingCubic
  ring

theorem liftedGraphClearing (a b c e r d x : ℤ) (hr : r = d*x) :
    a*r^3 + b*r^2*d + c*r*d^2 + e*d^3 = d^3 * cubic a b c e x := by
  subst r
  unfold cubic
  ring

theorem splitCubicDivisor (a b c d x y : ℤ) (q : ℕ)
    (hq : q ∣ (cubic a b c d x - cubic a b c d y).natAbs) :
    ∃ q₁ q₂ : ℕ, q₁ ∣ (x-y).natAbs ∧ q₂ ∣ (pairFactor a b c x y).natAbs ∧
      q = q₁*q₂ := by
  rw [cubicDifference, Int.natAbs_mul] at hq
  exact exists_dvd_and_dvd_of_dvd_mul hq

theorem combineTwoBounds (u v k : ℕ) (h₁ : k ≤ v) (h₂ : k^2 ≤ u^2*v) :
    k^3 ≤ (u*v)^2 := by
  calc
    k^3 = k*k^2 := by ring
    _ ≤ v*(u^2*v) := Nat.mul_le_mul h₁ h₂
    _ = (u*v)^2 := by ring

end GoldbachResearch.CubicProgression
