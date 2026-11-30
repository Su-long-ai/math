import Mathlib.Tactic.Ring

namespace GoldbachResearch.FiveAnchorConic

/-- The algebraic step behind the five-anchor conic and its weighted shear.
The parameter L₁ is 4*c + B; the coefficient of H² vanishes when
t = μ*L₁ - 3*c*μ², and equals 4*g₃ in the cubic extension. -/
theorem shear_elimination_identity {R : Type*} [CommRing R]
    (H V μ t L₁ C c k d₀ : R) :
    (μ^2 * H + t) * (V + 2*H)^2
      - 2*μ * (2*μ*H^2 + L₁*H + C) * (V + 2*H)
      - 4*μ^2 * (-H^3 - 3*c*H^2 - (3*c^2 + k)*H + d₀) =
    4*(t - μ*L₁ + 3*c*μ^2)*H^2
      + H * (μ^2*V^2 + (4*t - 2*μ*L₁)*V + 4*μ*(μ*(3*c^2 + k) - C))
      + t*V^2 - 2*μ*C*V - 4*μ^2*d₀ := by
  ring

end GoldbachResearch.FiveAnchorConic
