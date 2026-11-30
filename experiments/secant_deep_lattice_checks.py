"""Exact symbolic secant, original fixtures, and lattice index checks."""
from fractions import Fraction
from math import gcd
from sympy import symbols, expand, Matrix

p = symbols('p1:4')
v = symbols('v1:4')
t,k = symbols('t k')
f=lambda x:x**3+k*x
A=sum(w**3 for w in v)
B=3*sum(x*w*w for x,w in zip(p,v))
C=sum((3*x*x+k)*w for x,w in zip(p,v))
assert expand(sum(f(x+t*w)-f(x) for x,w in zip(p,v)) - t*(A*t*t+B*t+C)) == 0
for q,R in ((103,7),(107,131)):
    w=q*q*R
    T=next(t for t in range(2000*w,2100*w+1) if (t-4*w)%5==0 and t%q)
    P=(4*T-680*w,29*T-29*w,13*T+260*w)
    Q=(4*T-654*w,29*T+75*w,13*T-260*w)
    g=26*w
    v=(1,4,-20)
    assert all(b-a==g*c for a,b,c in zip(P,Q,v))
    assert sum(a**3 for a in P)==sum(b**3 for b in Q)
    assert gcd(*v)==1
    A=sum(a**3 for a in v)
    B=3*sum(p*a*a for p,a in zip(P,v))
    C=3*sum(p*p*a for p,a in zip(P,v))
    s=-Fraction(B,A)-g
    assert C==A*g*s
    assert abs(A)//s.denominator==gcd(A,B,C)
    assert g%(q*q)==0 and s.denominator%q and s.numerator%q
    assert len({3*x*x%q for x in P})==3

# Model of a true linear submodule and its extra q²-index: fix
# line (1,2,3) modulo q², C(v)=3*v1-3*v2+v3.
# v=(a,2a+q²b,3a+q²c), C=q²(-3b+c).
q=7
basis=Matrix([[1,0,0],[2,q*q,0],[3,3*q*q,q**4]])
assert abs(basis.det())==q**6
assert all((3*basis[0,j]-3*basis[1,j]+basis[2,j])%q**4==0 for j in range(3))
print("exact secant identity, two genuine nondeep third points, and q^6 lattice pass")
