#!/usr/bin/env python3
"""True moving-slope triangle, native collinearity, and simple path ledger."""
from collections import Counter
from itertools import combinations, product
from sympy import symbols, expand

x,y,r,b,c=symbols("x y r b c")
F=lambda s:s**3+c*s
z=(1-r)*x+r*y-b
assert expand((F(x)-F(z)).expand().coeff(x,2).coeff(y,1)+3*(1-r)**2*r)==0
assert expand((F(x)-F(y)).expand().coeff(x,2).coeff(y,1))==0

# Three actual same-h records, global native q privacy and real \Delta S
# divisors. The C6 proof intentionally does NOT require these actual native
# contacts to pass every independent first-prime cell mask.
q,h=41,1476
R=[(110,381,276,329),(129,305,231,263),(203,292,79,320)]
P=lambda x:x**3
S=lambda v:P(v[0])+P(v[1])
assert all(P(x)+P(w)-P(y)-P(z)==h for x,w,y,z in R)
roots=sum((r for r in R),())
assert len(set(roots))==12 and all(t%q for t in roots)
assert len({min(t%q,-t%q) for t in roots})==12 and len({P(t)%q for t in roots})==12
assert h%q==0 and len({S(r)%q for r in R})==3
X=[((x-y)%q,(x-z)%q) for x,w,y,z in R]
Y=[((P(x)-P(y))%q,(P(x)-P(z))%q) for x,w,y,z in R]
assert len({u[0] for u in X})==3
edges=[]
for (i,j),p in zip(combinations(range(3),2),(31,67,19)):
    assert (S(R[i])-S(R[j]))!=0 and (S(R[i])-S(R[j]))%p==0 and h%p
    aa=(Y[j][0]-Y[i][0])*pow((X[j][0]-X[i][0])%q,-1,q)%q
    beta1,beta2=((Y[i][s]-aa*X[i][s])%q for s in (0,1))
    group={k for k in range(len(R)) if (Y[k][0]-aa*X[k][0])%q==beta1 and
           (Y[k][1]-aa*X[k][1])%q==beta2}
    assert group=={i,j}
    edges.append((aa,beta1,beta2,group))
assert [aa for aa,b1,b2,g in edges]==[28,8,31]
assert len(set(j for j,g in X))==3 and {q1 for j,q1 in X}!=set()
assert {(j2-34*j1)%q for j1,j2 in X}=={13}
assert {(g2-34*g1)%q for g1,g2 in Y}=={22}

# Verify bounded geometric line test on the *native* actual feature line,
# without replacing any observed exact level by a congruence in the charge.
for aa,b1,b2,_ in edges:
    f=lambda t:(P(t)-aa*t)%q
    good=[]
    for x,y in product(range(q),repeat=2):
        z=((1-34)*x+34*y-13)%q
        if len({x,y,z})<3:continue
        if (f(x)-f(y))%q==b1 and (f(x)-f(z))%q==b2:
            good.append((x,y,z))
    assert len(good)<=9

inc=[{j for j,(_,_,_,g) in enumerate(edges) if v in g} for v in range(3)]
Pth=Counter()
for v0 in range(3):
    for p0 in inc[v0]:
        for v1 in edges[p0][3]-{v0}:
            for p1 in inc[v1]-{p0}:
                Pth[v0,p1]+=1
assert sum(Pth.values())==sum(len(g)-1 for _,_,_,g in edges for v in g for _ in range(len(inc[v])-1))
assert sum(a*(a-1) for a in Pth.values())==6
print("actual q41 h1476 three distinct slope contacts, collinearity and C6 path ledger pass")
