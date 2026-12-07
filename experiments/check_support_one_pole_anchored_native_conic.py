"""Exact pole-resonance algebra for physical G-dependent moment conics."""
import sympy as S
from itertools import product
for m,e,r in product(range(1,80),range(1,80),range(80)):
    if not (r<e<m and 3*e==2*m+r): continue
    for M,weights in (
       (3*e,[0,e,3*e-m,2*e,4*e-m,5*e-m]),
       (3*m,[0,e,2*m,2*e,e+2*m,4*m])):
        assert len({w%M for w in weights})==6
    W=[0,e,3*e-m,2*e,3*e,4*e]
    assert (len({w%(3*m) for w in W})<6)==(4*e==3*m)

rho,t=S.symbols('rho t',nonzero=True)
c1,c2,d1,d2=S.symbols('c1 c2 d1 d2')
C=3*rho**3+c1*t+c2*t*t
D=3*rho**2+d1*t+d2*t*t
R=S.Poly(S.expand(D**3-3*C*C),t)
Q=S.Poly(S.expand((-D*D+2*C*t)**2-3*C**3/rho),t)
sol=S.solve([R.nth(1),Q.nth(1),R.nth(2),Q.nth(2)],(c1,d1,c2,d2),dict=True)
assert sol==[{c1:-12*rho**2,d1:-8*rho,c2:4*rho,d2:-S.Rational(8,3)}]

w,J,k,C1,C0,D0=S.symbols('w J k C1 C0 D0')
d=3*rho**2*w**3-8*rho*w*w-S.Rational(8,3)*w+D0
c=3*rho**3*w**4-12*rho**2*w**3+4*rho*w*w+C1*w+C0
E=S.Poly(3*c*c*w+3*c*w*w+w**3+k*w-d**3-k*d-J,w)
sol=S.solve([E.nth(6),E.nth(5),E.nth(4)],(C1,C0,D0),dict=True)
assert sol==[{C0:-8/(3*rho), C1:S.Rational(295,18), D0:16/(3*rho)}]
assert S.factor(E.nth(3).subs(sol[0])+(12*k*rho**2+511)/4)==0
assert S.factor(E.nth(2).subs(sol[0])-8*(3*k*rho**2+112)/(3*rho))==0
assert S.Rational(511,12)!=S.Rational(112,3)
print('all pole residue layouts and the physical quartic/cubic resonance verified')
