#!/usr/bin/env python3
"""Audit true old word weights and their exact (U,V) cell compression."""
from collections import Counter, defaultdict
from itertools import product

q, old_t = 503, 4024
seed = [(10,32,14,30),(45,105,27,107),(91,194,86,195),(52,209,17,210),
        (19,21,16,20),(34,182,69,179),(46,54,9,63),(78,180,116,168)]

def p(x): return x*x*x
def score(R): return p(R[0])+p(R[1])
assert len({score(s)%q for s in seed}) == len(seed)
used = set(sum(seed, ()))
seen = {score(s)%q for s in seed}
rows = list(seed)
by = defaultdict(list)
for a in range(1,221):
    for b in range(a+1,221):
        by[p(a)+p(b)].append((a,b))
for S, pairs in by.items():
    if S%q in seen or S-old_t not in by: continue
    done = False
    for (a,b), (c,d) in product(pairs,by[S-old_t]):
        if len({a,b,c,d})!=4 or {a,b,c,d}&used: continue
        rows.append((a,b,c,d))
        used.update((a,b,c,d)); seen.add(S%q); done=True
        break
    if done and len(rows)>=13: break
assert len(rows)>=10
assert all(score(s)-p(s[2])-p(s[3])==old_t for s in rows)
assert len({p(x)%q for x in used})==len(used)
S = [score(R) for R in rows]
K = len(rows)


from sympy import symbols, expand, cancel, Poly
a,r,j0,j1,x0,x1,G0,G1,z,k=symbols('a r j0 j1 x0 x1 G0 G1 z k')
g=r*(3*a*a-3*a*r+r*r+k)
d=j1-j0;e=x1-x0;c0=x1*j0-x0*j1
expr=(d*a+c0-e*r)*g+(a-x1)*G1*(j0-r)-(a-x0)*G0*(j1-r)-z*(j1-r)*(j0-r)
raw=(a-x1)*(G1-g)/(j1-r)-(a-x0)*(G0-g)/(j0-r)
assert cancel((raw-z)*(j1-r)*(j0-r)-expr)==0
W=a-e*r/d+c0/d
assert cancel(raw-(W*((G1-g)/(j1-r)-(G0-g)/(j0-r))-e*(G1-G0)/d))==0
L=Poly(expr,a)
assert cancel(-L.nth(2)/L.nth(3)-((1+e/d)*r-c0/d))==0
λ,β,δ,α1,α2=symbols('la be de al1 al2')
# Original literal graph-phase same-head slopes if y,z affine.
G=lambda x,y: x**3-y**3+k*(x-y)
B=expand(G(a,λ*a+β)/(1-λ)-G(a,δ*a+α1)/(1-δ))
assert cancel(B.coeff(a,3)-(λ-δ)*(λ+δ+1))==0
def ζ(E,F,i):
    x,y=E[0],E[i+2]
    a,c=F[0],F[i+2]
    return (a-x)*(x**3-y**3-a**3+c**3)*pow((x-y-a+c)%q,-1,q)%q
checked=0
for E0,E1,s,u in product(rows,repeat=4):
    if len({E0,E1,s,u})<4:continue
    for i,F0 in enumerate((s,u)):
        X,Y=E0[0],E0[i+2]
        W,Z=E1[0],E1[i+2]
        a,c=F0[0],F0[i+2]
        j0,j1,r=X-Y,W-Z,a-c
        if (j0-r)%q==0 or (j1-r)%q==0:break
        b=(ζ(E1,F0,i)-ζ(E0,F0,i))%q
        # B04 edge r_edge=C-D = a-W, unlike target chord r=a-c.
        g=a**3-c**3;G0=X**3-Y**3;G1=W**3-Z**3
        expr=((j1-j0)*a+W*j0-X*j1-(W-X)*r)*g+(a-W)*G1*(j0-r)-(a-X)*G0*(j1-r)-b*(j1-r)*(j0-r)
        assert expr%q==0
    else:
        checked+=1
    if checked==120:break
assert checked==120
print("actual B04 crossed-head numerator, factorization and native trace; 120 original two-port checks passed")
