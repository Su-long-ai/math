"""Actual pure anchors and local full-order tests for the virtual Newton cut."""
from fractions import Fraction
from itertools import count
from sympy import Poly, QQ, cancel, diff, factor, nextprime, resultant, symbols

V, R = symbols("V R")
P=(-12,20,22); Q=(-19,16,27)
u,v,w=tuple(b-a for a,b in zip(P,Q))
A=u**3+V**3
B=3*(P[0]*u*u+P[1]*V*V)
C=3*(P[0]**2*u+P[1]**2*V)
G=A+B+C
assert Poly(G,V,domain=QQ).is_irreducible
Rt=-1-B/A
num=cancel(diff(Rt,V)).as_numer_denom()[0]
M=Poly(resultant(G,C-R*A,V),R,domain=QQ).monic()
assert M.degree()==3 and M.is_irreducible
assert Poly(cancel(M.as_expr().subs(R,C/A)).as_numer_denom()[0],V).rem(Poly(G,V)).is_zero
checks=(
    resultant(A,G,V),resultant(num,G,V),resultant(G,diff(G,V),V),
    resultant(M.as_expr(),diff(M.as_expr(),R),R),
    resultant(M.as_expr(),R*R-R+1,R),
)
assert all(c!=0 for c in checks)

def vv(x,p):
    x=Fraction(x); n=abs(x.numerator); d=x.denominator
    assert n
    k=0
    while n%p==0: n//=p;k+=1
    while d%p==0: d//=p;k-=1
    return k

rr=Fraction(-1-(B.subs(V,v)+3*P[2]*w*w)/(A.subs(V,v)+w**3))
K=Fraction(w* (3*P[2]+(1+rr)*w),3*P[2]**2+3*P[2]*w+w*w)
lam=Fraction(K**3,M.eval(rr))
assert (rr,K)==(2,Fraction(405,1807)) and K**3==lam*M.eval(rr)

def val(Pn,x):
    return int(Pn.subs(V,x))
p=5
while True:
    p=int(nextprime(p))
    if all(vv(c,p)==0 for c in checks):
        roots=[x for x in range(p) if val(G,x)%p==0]
        if roots:break

for e,b,expected in ((5,2,9),(2,1,4)):
    # These are local lifts, not claimed additional exact integer collisions.
    wt=p**e; xp=p**b; D=3*xp*xp+3*xp*wt+wt*wt
    target=-wt*D
    vt=roots[0]; mod=p
    for _ in range(12):
        cand=[vt+t*mod for t in range(p) if (val(G,vt+t*mod)-target)%(p*mod)==0]
        assert len(cand)==1
        vt=cand[0];mod*=p
    rt=Fraction(-1)-Fraction(val(B,vt)+3*xp*wt*wt,val(A,vt)+wt**3)
    kt=Fraction(wt,D)*(3*xp+(1+rt)*wt)
    assert vv(G.subs(V,vt),p)==expected==vv(M.eval(rt),p)
    assert vv(kt,p)==e-b
assert 9%3==0 and 4%3!=0
print("actual virtual cubic minimal polynomial and full p-adic Newton valuation tests pass")
