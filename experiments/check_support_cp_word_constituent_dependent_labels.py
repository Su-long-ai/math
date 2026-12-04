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

added=0
proper=False
for e,f in product(words,repeat=2):
    if (S[e[1]]-S[e[0]]-S[f[1]]+S[f[0]])%q:continue
    # A genuinely different constituent per role, using old true shapes on the
    # same physical leaves, not aliasing the two actual left/right pairs.
    def J(x,side):
        return label(rows[e[0] if side==0 else f[1]],rows[x],1-side)
    def side_table(side):
        table=defaultdict(Counter)
        for s,L in marg[e,side].items():
            for sp,Lp in marg[f,side].items():
                A,B=J(s,side),J(sp,side)
                if A is not None and B is not None:
                    table[div(L,Lp)][div(B,A)]+=1
        return table
    mL,mR=side_table(0),side_table(1)
    W=defaultdict(Counter)
    for w in words[e].keys() & words[f].keys():
        for (s,u,L,R,wt),(sp,up,Lp,Rp,wtp) in product(words[e][w],words[f][w]):
            if (s+2*u+3*sp+5*up+e[0]+f[1])%7>=3:continue
            A,B,C,D=J(s,0),J(sp,0),J(u,1),J(up,1)
            if any(x is None for x in (A,B,C,D)):continue
            su,sv=div(B,A),div(D,C)
            tag=div(L,Lp)
            assert div(R,Rp)==inverse(tag)
            W[tag][su,sv]+=wt*wtp
            added+=1
            proper|=(su!=(0,1) or sv!=(0,1))
    for A,B in W.items():
        assert all(wt<=3**16*mL[A][u]*mR[inverse(A)][v] for (u,v),wt in B.items())
assert added>0 and proper
for i in range(K):
    shifts=[(S[j]-S[i])%q for j in range(K) if i!=j]
    assert len(set(shifts))==len(shifts)
print(f"13 original fixed-level records; {added} actual weight products with genuine constituent-dependent labels")
