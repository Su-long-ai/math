"""Exact elimination in the integral saturated amplitude contradiction."""
import sympy as s
X,l,K=s.symbols("X l K")
eq0=(X-l)**3-X**3-K
eq1=l*X**2+K
lin=3*l*l*X-l**3+2*K
assert s.expand(eq0+3*eq1-lin)==0
assert s.factor(s.resultant(lin,eq1,X))==l*(K+l**3)*(4*K+l**3)
assert s.cancel((-s.Rational(4,3)*(l**3+K)-4*K)/(l**3+4*K))==-s.Rational(4,3)
print("Saturated ramified native elimination passed")
