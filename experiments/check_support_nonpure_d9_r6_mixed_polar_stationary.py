"""Exact diagnostic only, not a lifted mixed curve."""
import sympy as s

t, y, k = s.symbols("t y k", nonzero=True)
x2 = k**2 / (4*y**2)
y2 = -y - k*x2/(2*y)
slope = (y2-y)/x2
x3 = s.factor(slope**2-x2)
y3 = s.factor(-y-slope*x3)
assert s.factor(x3-8*y**2*(k**3+8*y**4)/k**4) == 0
assert s.factor(y3-y*(3*k**6+96*k**3*y**4+512*y**8)/k**6) == 0
assert s.factor(y3**2-x3**3-k*x3-y**2) == 0
assert s.degree(x3, y) == 6
assert s.degree(y3, y) == 9
r, z, w = (t**2-1)**3, -3*(t**2-1)*t**6, 6*t**9
assert s.expand(4*z**3+3*r*w**2) == 0
assert s.expand(w**2-(36*r**3+36*z**2+216*r*z+108*r**2-108*z+108*r+36)) == 0
assert s.rem(s.diff(r,t), t, t) == 0
assert s.rem(s.diff(r,t,2), t, t) != 0
print("PASS: actual quadratic stationary model and (3,3) outer section permit sextuple exterior shape")
