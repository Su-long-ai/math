"""Exact algebra for the four real chord-score orientations of one row."""
import sympy as S
from itertools import permutations
A,s,h,c,k,b,z=S.symbols('A s h c k b z')
q=s*h
Delta=(4*s*(c-k*s)-3*q*q-s**4)/(3*s*s)
N=(h-s)*A/2+s*s/3-(c-k*s)/(3*s)
P=N+s*A-(s*s+q)/2
X=S.expand(((A-h-s)**2+Delta)*(A*A-P+k)**2)
Y=S.expand(((A-h)**2+Delta)*((A-s)**2-N+k)**2)
for a0,degree,aX,aY in [
    (b,3,(s-b)**3/2,-b**3/2),
    (2*h+b,5,18*(b-s),18*b),
    (h/2+b,4,-3*(b/2+s/4)**2/4,-3*(b/2-3*s/4)**2/4),
]:
    for F,expected in ((X,aX),(Y,aY)):
        poly=S.Poly(S.expand(F.subs(A,a0)),h)
        assert poly.degree()==degree
        assert S.factor(poly.LC()-expected)==0
for F in (X,Y):
    poly=S.Poly(S.expand(F.subs(A,z*h)),h)
    assert S.factor(poly.nth(6)-z**3*(z-2)*(z-S.Rational(1,2))**2)==0
r=S.sqrt(-3)
for v in (s*(3+r)/6,s*(3-r)/6):
    assert S.expand((s-v)**3+v**3)==0
    assert S.simplify((v**3)**2+s**6/27)==0

rows=distinct=0
for kap in (0,-2,3):
    f=lambda n:n**3+kap*n
    for a,b,c,d in permutations(range(1,12),4):
        C=f(a)+f(b)-f(c)-f(d)
        T=a+b-c-d
        Q=a*a+b*b-c*c-d*d
        if C==0 or T==0: continue
        rows+=1
        U=f(a)-f(b); V=f(c)-f(d)
        Gs=[f(a)-f(c),f(b)-f(d),f(a)-f(d),f(b)-f(c)]
        M1=Gs[0]*Gs[1]; M2=Gs[2]*Gs[3]
        assert 2*(M1+M2)==C*C-U*U-V*V
        assert M1-M2==U*V
        assert 16*M1*M2==(U*U-V*V)**2-2*C*C*(U*U+V*V)+C**4
        distinct+=int(len(set(Gs))==4)
print(f"{rows} true rows, {distinct} distinct chord-score orbits; "
      "all q-infinity cancellation cases checked")
