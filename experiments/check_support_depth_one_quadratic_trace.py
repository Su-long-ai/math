#!/usr/bin/env python3
"""Actual depth-one OT quadratic profiles and an affine negative control."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import isqrt
from random import Random

P=2887
V=(289,78,2809,2808)
B=(5661696,10893168,54336,2808)
H=(-1388979920,2671507878,-17675048,-913419)
SIG=(1,-1,-1,1)
F=lambda a,b,c:sum(d*x*y*z for d,x,y,z in zip(SIG,a,b,c))
U=3*F(B,B,H); W=3*F(B,H,H); C=F(H,H,H); S=-6*F(V,B,H)
D=4854489003
assert F(V,V,V)==F(V,V,B)==F(V,B,B)==F(V,V,H)==F(V,H,H)==0
T=-S**3*F(B,B,B)//D**3
COEF=[tuple(h//D for h in (-S*b-v*U,-S*h-v*W,-v*C)) for v,b,h in zip(V,B,H)]
assert all(k%D==0 for v,b,h in zip(V,B,H) for k in (-S*b-v*U,-S*h-v*W,-v*C))
assert -S**3*F(B,B,B)==T*D**3
assert P%3==1 and all(P%k for k in range(2,isqrt(P)+1)) and T%P==0 and T%P**2
CUBE=lambda x:x**3
def profile(p,r):
    return tuple(a+b*r+c*r*r for a,b,c in COEF)

def score(ab):
    return ab[0]**3-ab[1]**3

def chords(top,bot):
    return top[:2],top[2:],(bot[3],bot[1]),(bot[2],bot[0])

def generic_pair(left,right,ell):
    x,y,z,w = (*left,*right)
    return all(v%ell for v in (x-y-z+w,x-y+z-w,x+y-z-w,x*x-y*y-z*z+w*w))

def injective_signs(z,ell):
    signed = [sign*x%ell for x in z for sign in (-1,1)]
    return len(set(signed)) == len(signed)

def good_at_q(top,bot,q):
    a,b,c,d = chords(top,bot)
    return (T%q and score(a)%q == score(c)%q and
            injective_signs(top+bot,q) and
            generic_pair(a,c,q) and generic_pair(b,d,q))

def flag(a,c,p):
    x,y,u,v=(*a,*c)
    q=lambda a,b:(a*a+a*b+b*b)%p
    num=q(u,v); den=q(x,y)
    lam=(num*pow(den,-1,p)-(u-v)*pow((x-y)%p,-1,p))%p
    mu=(q(v,y)*pow(q(u,x),-1,p)-(v-y)*pow((u-x)%p,-1,p))%p
    return lam,mu

def a_cube(n):
    lo,hi=0,1
    while hi**3<n: hi*=2
    while hi-lo>1:
        m=(hi+lo)//2
        if m**3<n: lo=m
        else: hi=m
    return hi**3==n

def frozen(top,bot):
    pos=(top[0],top[3],bot[1],bot[2])
    neg=(top[1],top[2],bot[0],bot[3])
    if len(set(pos+neg))!=8 or sum(pos)==sum(neg): return False
    if sum(map(CUBE,pos))!=sum(map(CUBE,neg)): return False
    for exponent in (1,2,3):
        v={u**exponent+w**exponent for u,w in combinations(pos,2)}
        if any(u**exponent+w**exponent in v for u,w in combinations(neg,2)): return False
    return not any(a_cube(sum(x**3 for x in tri)) for tri in combinations(pos,3))

def inert(q):
    return q%3==2 and all(q%k for k in range(2,isqrt(q)+1))


# Verify the actual degree-six identity coefficientwise (not point sampling).
cx=[0]*7
for s,coef in zip(SIG,COEF):
    for i,j,k in product(range(3),repeat=3):
        cx[i+j+k]+=s*coef[i]*coef[j]*coef[k]
assert cx==[T]+[0]*6

# P is split, so raw residue cleaning alone would not suffice.
def clean_residues(Z,p):
    return injective_signs(Z,p) and len({s*x**3%p for x in Z for s in (-1,1)})==2*len(Z)
assert all(not clean_residues(tuple(B[i]+V[i]*r for i in range(4)),P) for r in range(P))
r0=4
top=profile(P,r0)
assert clean_residues(top,P)
a,b=top[:2],top[2:]
assert score(a)-score(b)==T
rng=Random(40473117)
options=[]
for q in [h for h in range(1301,2400) if inert(h)]:
    a,b=top[:2],top[2:]
    target=score(a)%q
    for r_q in range(q):
        bot=profile(P,r_q)
        if score((bot[3],bot[1]))%q!=target or not good_at_q(top,bot,q):
            continue
        for r in range(r_q+((200-r_q+q-1)//q)*q,17000,q):
            bot=profile(P,r)
            a,b,c,d=chords(top,bot)
            if not clean_residues(top+bot,P) or (score(a)-score(c))%P==0: continue
            if not all(generic_pair(f,g,P) for f,g in ((a,b),(c,d),(a,c),(d,b))): continue
            ph=flag(a,c,P)+flag(d,b,P)
            if not all(ph) or not frozen(top,bot): continue
            options.append((q,bot,ph))
assert len(options)>100

sign=lambda v:pow(v,(P-1)//2,P)
groups=defaultdict(list)
for q,bot,ph in options:
    groups[tuple(map(sign,ph))].append((q,bot,ph))

def globally_clean(rows):
    roots=top+tuple(w for _,b,_ in rows for w in b)
    if len(set(roots))!=len(roots) or not clean_residues(roots,P):
        return False
    for q,b,_ in rows:
        t2=Counter(x*x%q for x in roots)
        t3=Counter(s*x**3%q for x in roots for s in (-1,1))
        if not all(t2[w*w%q]==1 and t3[w**3%q]==1 for w in top+b):
            return False
    return True

chosen=[]
for vec,available in groups.items():
    rng.shuffle(available)
    row=[]; seen=[set() for _ in range(4)]; qs0=set()
    for q,bot,ph in available:
        if q in qs0 or any(x in s for x,s in zip(ph,seen)):
            continue
        if not globally_clean(row+[(q,bot,ph)]):
            continue
        for x,s in zip(ph,seen): s.add(x)
        row.append((q,bot,ph));qs0.add(q)
    if len(row)>len(chosen):
        chosen,fixed,qs=row,vec,qs0
assert len(chosen)>=5 and globally_clean(chosen)
A=top+tuple(w for _,bot,_ in chosen for w in bot)
assert all(w>0 for w in A)
print(len(options),len(A),fixed)
for q,bot,_ in chosen:
    a,b,c,d=chords(top,bot)
    for ell,values in ((P,(score(a),score(c))),(q,(score(a),score(b)))):
        counts=Counter((u**3-v**3)%ell for u in A for v in A if u!=v)
        pad=(len(A)**2+ell-1)//ell
        assert all(counts[s%ell]<=8*pad for s in values)
print(f"PASS: depth 1 at common p={P}, {len(chosen)} separate q and all four coherent characters")
print(f"chosen q={sorted(qs)}, exact t={T}, top={top}")
