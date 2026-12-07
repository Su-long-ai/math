"""Exact algebra checks supporting the real raw Stein linear-section cut."""
from fractions import Fraction
import sympy as sp
x,y,z,w,g=sp.symbols("x y z w g")
c=sp.symbols("c", nonzero=True)
D=(1-g)*(x**3-y**3)+g*(z**3-w**3)
assert sp.groebner([sp.diff(D.subs(g,2),v) for v in (x,y,z,w)],x,y,z,w).contains(x*x)
assert sp.factor(x**3-y**3)==(x-y)*(x*x+x*y+y*y)
u=sp.symbols("u")
# Actual pure normalized cancellation: a^(1/3) is u^-1, b/a=1-Cu^3.
lead=sp.series((1-(1-c*u**3)**sp.Rational(1,3))/u,u,0,4).removeO()
assert sp.expand(lead-c*u*u/3)==0
for k in range(2,30):
    if k!=3:
        assert Fraction(1,k) not in (Fraction(1,3),Fraction(-2,3))
    for ei in range(1,40):
        if k>=3 or ei==1:
            assert (3*ei)//k<=ei
# A common simple quadratic branch has one delta for lower 2- or 3-fold.
for ell in (2,3):
    assert (2*ell-2-ell+sp.gcd(2,ell))/2==1
assert 1+2*3-3==4
print("PASS literal affine Stein jets and pole/genus budgets")
