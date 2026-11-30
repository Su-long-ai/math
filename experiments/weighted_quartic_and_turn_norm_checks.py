"""Exact actual weighted quartic and both-column two-hole norm."""
from itertools import product
from sympy import Poly, Rational, discriminant, diff, expand, factor, symbols

V,H=symbols("V H")
a,b,c,e=1,2,3,4
score=a**3+b**3-c**3-e**3
hv=a+b-c-e; vv=3*(a+b)-2*hv
assert len({a,b,c,e})==4 and (score,hv,vv)==(-82,-4,17)
D=-(H+c)**3+c**3+score
assert Poly(D,H).is_irreducible

A,B,C=-22,Rational(55,6),Rational(230,3)
g3=Rational(A,4); t=c+B+g3
P=V*V+(4*t-2*(4*c+B))*V+4*(3*c*c-C)
J=t*V*V-2*C*V-4*score
F=A*H*H+P*H+J
assert all(z.subs({V:vv,H:hv})==0 for z in (F,diff(F,H),diff(F,V)))
Delta=P*P-4*A*J
squarefree=9*V*V+24*V+2128
assert expand(Delta-(V-17)**2*squarefree/9)==0 and discriminant(squarefree,V)!=0
smooth=(9*V**4-592*V**3+10008*V**2-63936*V+351632)/9
assert discriminant(smooth,V)!=0

# Every six-cycle list with distinct lengths supplies two non-adjacent
# holes among positions 1,3,5 whose four signed weights do not sum to 0.
for hs in ((11,16,24,37,45,59), (2,-1,11,-8,6,7), tuple(range(1,8))):
    ds=[hs[(j-1)%len(hs)]-hs[j] for j in (0,2,4)]
    assert all(ds) and any(ds[i]+ds[j]!=0 for i,j in ((0,1),(0,2),(1,2)))

# Two B column balances give a quartic chart in four actual centers:
# three chosen weights produce a binary norm; the fourth zero RHS is quadratic.
w=(11,-16,24,-37)
centers=(103,122,140,180)
aa,bb,cc,dd=w
B0=aa+bb+cc; At=sum(w)
L2=sum(h*s for h,s in zip(w,centers)); L3=sum(h*s*s for h,s in zip(w,centers))
x,y,z,u=centers
assert At and B0 and aa*bb*cc
rhs=B0*L3-L2**2+2*L2*dd*u-dd*At*u*u
U=x-z; W=y-z
assert rhs==aa*(bb+cc)*U*U+bb*(aa+cc)*W*W-2*aa*bb*U*W
assert aa*(bb+cc)*bb*(aa+cc)-(aa*bb)**2==aa*bb*cc*B0
print("actual singular/smooth weighted quartics and exact nonresonant two-hole center norm pass")
