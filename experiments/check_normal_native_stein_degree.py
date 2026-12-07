#!/usr/bin/env python3
"""Exact regression for the normal native Stein classifier."""
import sympy as S
from itertools import combinations

z=S.symbols("z1:5")
c,d=S.symbols("c d")
v=[1-c-d,-c-d,1-d,-d]
zeros=[]
for i,j in combinations(range(4),2):
    for sol in S.solve((v[i],v[j]),(c,d),dict=True):
        if sol.get(c)==0:
            continue
        zeros.append((i+1,j+1,sol[c],sol[d]))
assert set(zeros)=={(1,4,1,0),(2,3,-1,1)}
D=sum(q*x**3 for q,x in zip(v,z))
assert (S.hessian(D,z)-S.diag(*[6*q*x for q,x in zip(v,z)])).applyfunc(S.expand).is_zero_matrix
X,Y,Z=S.symbols("X Y Z")
assert S.hessian(X**3+Y*Z*Z,(X,Y,Z)).det()!=0
assert S.factor(S.hessian(X**3+Y**3,(X,Y)).det())==36*X*Y
assert S.factor(S.discriminant(Z**3-1,Z))!=0

# Normal quartic fixture, two native e=2 score bases, true four disjoint roots.
y,u,t,x,w,v=S.symbols("y u t x w v")
Q=y*y+y*u+u*u
j=y-u
T1=(Q-j)/2
T2=(Q+j)/2
assert S.factor(T2*T2-T1*T1)==(y-u)*(u*u+u*y+y*y)
assert S.factor(T2*T2-T1*T1-(y**3-u**3))==0
a0=x**3-y**3
C=637
actual={x:9,y:1,u:6,v:5}
assert (x**3-y**3-u**3+v**3).subs(actual)==C
assert (a0-152-T1**2).subs(actual)==0
assert (x**3-u**3-152-T2**2).subs(actual)==0
assert (T1.subs(actual),T2.subs(actual))==(24,19)
F=S.expand(4*(y**3+152+T1*T1))
G=S.expand(4*(u**3+485-T1*T1))
assert S.Poly(F,u).LC()==1 and S.Poly(G,u).LC()==-1
df=S.discriminant(F.subs(y,0),u)
dg=S.discriminant(G.subs(y,0),u)
rr=S.resultant(F.subs(y,0),G.subs(y,0),u)
assert (df,dg,rr)==(57543376896,-1869094086400,42282036555776)

conic=Q-j-2*t
Dx=S.discriminant(conic,u)
Dv=S.discriminant(conic,y)
assert S.resultant(Dx,y**3+t*t+152,y)!=0
assert S.resultant(Dv,u**3-t*t+485,u)!=0
assert S.discriminant(Dx,y)!=0
# At infinity Q=0, quartic d/dw is x^3-y^3.
Th=(Q-j*w)/2
quartic=w*(x**3-y**3)-152*w**4-Th**2
assert S.rem(S.diff(quartic,w).subs(w,0)-(x**3-y**3),Q,u)==0
# Common leading Kummer zero at tau-infinity would force lambda^3=-1
# and lambda^2+lambda+1=0, a contradiction.
assert S.resultant(Z**3+1,Z**2+Z+1,Z)!=0

# All 9 line choices per pairing are disjoint as linear subspaces of D∞.
zi=S.symbols("a b c d")
om=(-1+S.sqrt(-3))/2
matchings=[((0,1),(2,3)),((0,2),(1,3)),((0,3),(1,2))]
lines=set()
for pairing in matchings:
    for r in range(3):
        for s in range(3):
            eq=[zi[i]+S.expand(om**e)*zi[j] for (i,j),e in zip(pairing,(r,s))]
            form=S.linear_eq_to_matrix(eq,zi)[0].rref()[0]
            rep=tuple(map(S.simplify, list(form)))
            assert rep not in lines
            lines.add(rep)
assert len(lines)==27
print(f"PASS: {len(lines)} distinct base lines; real normal quartic; private Kummer, Hessian and branch gates")
