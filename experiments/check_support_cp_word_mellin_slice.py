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

def inv(x): return pow(x%q,-1,q)
def Q(x,y): return x*x+x*y+y*y
def label(E,F,side):
    x,y = E[0],E[side+2]
    a,c = F[0],F[side+2]
    j,r = x-y,a-c
    G,g = p(x)-p(y),p(a)-p(c)
    U = p(a)-p(x)
    N = j*Q(a,c)-r*Q(x,y)
    B = (a-x)*Q(c,y)-(c-y)*Q(a,x)
    if any(value%q==0 for value in (j,r,j-r,G,U,N,B)): return None
    return ((G-g)*r*inv(j-r)%q, U*N*inv(B*G)%q)

def div(A,B): return ((A[0]-B[0])%q,A[1]*inv(B[1])%q)
def mul(A,B): return ((A[0]+B[0])%q,A[1]*B[1]%q)
def inverse(A): return (-A[0]%q,inv(A[1]))

marg = {}
words = {}
for i,j in product(range(K),repeat=2):
    if i==j: continue
    e=(i,j)
    for side in (0,1):
        out={}
        for s in range(K):
            if s in e: continue
            l,r=label(rows[i],rows[s],side),label(rows[j],rows[s],side)
            if l is not None and r is not None: out[s]=div(l,r)
        marg[e,side]=out
    W=defaultdict(list)
    for (s,L),(u,R) in product(marg[e,0].items(),marg[e,1].items()):
        if s==u: continue
        # Integer reciprocal-row numerators; a common fixed denominator is suppressed.
        wi=((1+i%3)*(1+j%3)*(1+s%3)*(1+u%3))**2
        W[mul(L,R)].append((s,u,L,R,wi))
    words[e]=W

def diffs(e,f,side):
    out=defaultdict(Counter)
    for (s,L),(t,R) in product(marg[e,side].items(),marg[f,side].items()):
        out[div(L,R)][S[t]-S[s]]+=1
    return out

def energy(H):return sum(v*v for b in H.values() for v in b.values())
selfe={(e,side):energy(diffs(e,e,side)) for e in words for side in (0,1)}
actual=0
nontrivial=0
crossslices=0
for e,f in product(words,repeat=2):
    if (S[e[1]]-S[e[0]]-S[f[1]]+S[f[0]])%q:continue
    mL,mR = diffs(e,f,0),diffs(e,f,1)
    for i,m in enumerate((mL,mR)):
        assert energy(m)**2 <= selfe[e,i]*selfe[f,i]
    W=defaultdict(Counter)
    for w in words[e].keys() & words[f].keys():
        for (s,u,L,R,wt),(sp,up,Lp,Rp,wtp) in product(words[e][w],words[f][w]):
            # Correlated mask on the two leaves: not a Cartesian replacement.
            if (s+2*u+3*sp+5*up+e[0]+f[1])%7>=3:continue
            A=div(L,Lp)
            assert div(R,Rp)==inverse(A)
            W[A][S[sp]-S[s],S[up]-S[u]]+=wt*wtp
            actual+=1
            nontrivial += int(s!=sp or u!=up)
    for A,C in W.items():
        left,right=mL[A],mR[inverse(A)]
        L2=lambda H: sum(i*i for i in H.values())
        wtcap=3**16
        assert all(v<=wtcap*left[X]*right[Y] for (X,Y),v in C.items())
        assert L2(C)<=wtcap**2*L2(left)*L2(right)
        M=Counter()
        for (X,Y),v in C.items():M[X]+=v
        assert L2(M)<=wtcap**2*sum(right.values())**2*L2(left)
        crossslices+=1
assert actual>0 and crossslices>0

import cmath
from math import pi
from sympy import symbols, cancel
x,y,a,c,kap=symbols('x y a c kap')
P=lambda k:k**3+kap*k
Q0=lambda k,l:k*k+k*l+l*l+kap
U=P(a)-P(x); NN=(x-y)*Q0(a,c)-(a-c)*Q0(x,y)
BB=(a-x)*Q0(c,y)-(c-y)*Q0(a,x)
swap={x:a,y:c,a:x,c:y}
assert cancel((U*NN/BB).subs(swap,simultaneous=True)+U*NN/BB)==0
assert cancel(BB.subs(a,x)+(c-y)*(3*x*x+kap))==0
# Sum true masked per-word masses by old (tau,H,V), as in C02.
Sigma=defaultdict(Counter)
for e,W in words.items():
    tau=(S[e[1]]-S[e[0]])%q
    for label,M in W.items():
        for s,u,L,R,w in M:
            if (s+2*u+e[0]+e[1])%7 < 3:
                Sigma[tau][label]+=w
# Native discrete logs for the multiplicative character group.
def primitive(x):
    return all(pow(x,(q-1)//l,q)!=1 for l in (2,251))
g=next(x for x in range(2,q) if primitive(x))
log={pow(g,i,q):i for i in range(q-1)}
def relax(giv, xi):
    Sg=defaultdict(complex)
    for (H,V),w in giv.items():Sg[log[V]]+=w*cmath.exp(2j*pi*xi*H/q)
    # compared against exact original q^{-1} projected marginal scale
    vals=[abs(sum(v*cmath.exp(2j*pi*kk*i/(q-1)) for i,v in Sg.items()))**2
          for kk in range(q-1)]
    return sum(vals)/(q-1),sum(abs(v)**2 for v in Sg.values())
tau=max(Sigma,key=lambda t:sum(Sigma[t].values()))
C=Counter()
for (H,V),wt in Sigma[tau].items():C[V]+=wt
principal=sum(v*v for v in C.values())
lhs,rhs=relax(Sigma[tau],0)
assert abs(lhs-principal)<max(1,principal)*1e-9 and rhs==principal
lhs,rhs=relax(Sigma[tau],1)
assert abs(lhs-rhs)<max(1,rhs)*1e-9 and rhs<=principal+1e-6
print("exact antisymmetry, one native zero-additive Haar identity and the nonzero frequency upper verified")
