"""Exact four raw heads + cubic-level differential obstruction."""
import sympy as sp
from fractions import Fraction as F
u,v=sp.symbols("u v")
dirs=((1,0),(0,1),(2,3),(4,5))
coeffs=sp.symbols("c0:20")
terms=[]
for i,(a,b) in enumerate(dirs):
    terms.append(sum(coeffs[5*i+j]*(a*u+b*v)**j for j in range(5)))
full=sum(terms)
diff=lambda h,j: dirs[j][1]*sp.diff(h,u)-dirs[j][0]*sp.diff(h,v)
for i in range(4):
    got=full
    for j in range(4):
        if j!=i:
            got=diff(got,j)
    exp=terms[i]
    mult=1
    for j in range(4):
        if j!=i:
            mult*=dirs[j][1]*dirs[i][0]-dirs[j][0]*dirs[i][1]
    tau=sp.symbols("tau")
    raw=sum(coeffs[5*i+q]*tau**q for q in range(5))
    assert sp.expand(got-mult*sp.diff(raw,tau,3).subs(tau,dirs[i][0]*u+dirs[i][1]*v))==0
for m in (0,1):
    s=5-m
    for k in range(1,s+1):
        if s%k:continue
        E=min(F(1),F(2,k))+F(2*k,3*s)
        if E>1+F(2,9): assert (m,k)==(1,2)
for e in range(1,50):
    own=1 if e==1 else 2*(e-1)
    assert own+2*e-1>=2*e
    assert 2*e+2*e-1-2*e>=1
print("PASS four actual directions, canonical vanishing, and d5 head exponent")
