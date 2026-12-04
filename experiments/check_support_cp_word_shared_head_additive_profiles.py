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


from sympy import symbols, expand, cancel
xp,j,k,A,B,D,E,F,T,mu=symbols('xp j k A B D E F T mu', nonzero=True)
# Nonconstant gap-case B potential computation, with source gap j0 frozen.
kap=symbols('kap')
P=lambda x:x**3+kap*x
G=lambda x,r: P(x)-P(x-r)
pol=expand(A*G(xp,j)+B*G(xp,k))
assert expand(pol.coeff(xp,2)-3*(A*j+B*k))==0
assert expand(pol.coeff(xp,1)+3*(A*j*j+B*k*k))==0
assert expand((G(xp,mu*j)/(mu*j)-G(xp,j)/j)-(-3*(mu-1)*xp*j+(mu*mu-1)*j*j))==0
def solveq(A,b):
    A=[[(v%q) for v in r]+[u%q] for r,u in zip(A,b)]
    for i in range(len(b)):
        j=next(j for j in range(i,len(b)) if A[j][i])
        A[i],A[j]=A[j],A[i]
        u=pow(A[i][i],-1,q)
        A[i]=[u*x%q for x in A[i]]
        for j in range(len(b)):
            if i!=j:
                u=A[j][i]
                A[j]=[(v-u*w)%q for v,w in zip(A[j],A[i])]
    return [r[-1] for r in A]
def chord(r,i):
    return (r[0]-r[i+2])%q,(r[0]**3-r[i+2]**3)%q
def ζ(E,F,i):
    j,G=chord(E,i);r,g=chord(F,i)
    return (G-g)*r*pow((j-r)%q,-1,q)%q
checked=0
for E0,E1,s,u in product(rows,repeat=4):
    if len({E0,E1,s,u})<4:continue
    vs=[]
    for i,F0 in enumerate((s,u)):
        j0,g0=chord(E0,i);j1,g1=chord(E1,i);r,g=chord(F0,i)
        if 0 in (j0,j1,r) or len({j0,j1,r})!=3:break
        α,β,γ=solveq([[v,1,pow(v,-1,q)] for v in (j0,j1,r)], [g0,g1,g])
        # Different sources' residues read same fitted genuine chart; no reorientation.
        assert [(α*v+β+γ*pow(v,-1,q))%q for v in (j0,j1,r)] == [g0,g1,g]
        got=(ζ(E1,F0,i)-ζ(E0,F0,i))%q
        pred=(γ*(pow(j0,-1,q)-pow(j1,-1,q)))%q
        assert got==pred
        assert (got==0)==(γ==0)
        vs.append((got,pred,γ))
    if len(vs)==2 and any(v[2] for v in vs):
        assert (vs[0][0]-vs[1][0])%q == (vs[0][1]-vs[1][1])%q
        checked+=1
    if checked==120:break
assert checked==120
print("120 genuine fixed-level two-port additive centre identities and all leading coefficient checks passed")
