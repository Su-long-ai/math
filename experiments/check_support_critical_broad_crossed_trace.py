#!/usr/bin/env python3
"""Exact finite witness for broad, character-aligned crossed OT flags."""
from collections import Counter
from itertools import combinations
from math import isqrt
from random import Random

V = (289, 78, 2809, 2808)
B = (5661696, 10893168, 54336, 2808)
T0 = -1111111014653925143040
P = 10007
CUBE = lambda w: w**3

def profile(p,r):
    return tuple(p*b+r*v for b,v in zip(B,V))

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
    return (T0%q and score(a)%q == score(c)%q and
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

def coeffs(i,j):
    a,b=V[i],B[i]; c,d=V[j],B[j]
    return (a**3-c**3,3*(a*a*b-c*c*d),3*(a*b*b-c*d*d),b**3-d**3)

def discr(a,b,c,d,w):
    v=d-w
    return (b*b*c*c - 4*a*c*c*c - 4*b*b*b*v - 27*a*a*v*v + 18*a*b*c*v) % 101

# Nonzero critical-value resultant certificate; evaluate all x to check
# the displayed critical polynomials, and give Euclidean remainder chain.
FA,FC=coeffs(0,1),coeffs(3,1)
for poly,abc in ((FA,(-18,-44,44)),(FC,(-47,-20,-45))):
    for w in range(101):
        assert (-poly[0]*discr(*poly,w))%101==(abc[0]*w*w+abc[1]*w+abc[2])%101
def poly_rem(a,b):
    a=list(a)
    while len(a)>=len(b):
        m=a[-1]*pow(b[-1],-1,101)%101
        shift=len(a)-len(b)
        for k,v in enumerate(b):
            a[k+shift]=(a[k+shift]-m*v)%101
        while a and not a[-1]: a.pop()
    return a
pa,pc=[44,(-44)%101,(-18)%101],[(-45)%101,(-20)%101,(-47)%101]
while pc: pa,pc=pc,poly_rem(pa,pc)
assert len(pa)==1 and pa[0]

rng=Random(9142091)
L,H=32400,64800
r0=49807
top=profile(P,r0)
assert L<=r0<=H and inert(P) and r0%P
for r in (0,1,2,99):
    a,b,c,d=chords(top,profile(P,r))
    assert score(a)-score(b)==score(c)-score(d)==P**3*T0
options=[]
for q in [m for m in range(5231,9150) if inert(m)]:
    target=score(top[:2])%q
    for sr in range(q):
        m=profile(P,sr)
        if score((m[3],m[1]))%q!=target or not good_at_q(top,m,q):
            continue
        for r in range(sr+((L-sr+q-1)//q)*q,H+1,q):
            bot=profile(P,r)
            a,b,c,d=chords(top,bot)
            if not injective_signs(top+bot,P) or (score(a)-score(c))%P==0: continue
            if not all(generic_pair(f,g,P) for f,g in ((a,b),(c,d),(a,c),(d,b))): continue
            ph=flag(a,c,P)+flag(d,b,P)
            if not all(ph) or not frozen(top,bot): continue
            options.append((q,bot,ph))
assert len(options)>100
raw=rng.sample(options,70)

A=tuple(set(top+tuple(w for _, bot,_ in raw for w in bot)))
clean=[]
for q,bot,ph in raw:
    a,b,c,d=chords(top,bot)
    assert ((score(a)-score(b))%P==0 and (score(a)-score(b))%q and
            (score(a)-score(c))%q==0 and (score(a)-score(c))%P)
    good=True
    for ell in (P,q):
        C=Counter(x*x%ell for x in A)
        if not all(C[w*w%ell]==1 for w in top+bot):
            good=False
    if good: clean.append((q,bot,ph))
sign=lambda v:pow(v,(P-1)//2,P)
signs=Counter(tuple(map(sign,ph)) for _,_,ph in clean)
fixed=signs.most_common(1)[0][0]
seen=[set() for _ in range(4)]
chosen=[]
seen_q=set()
for q,bot,ph in clean:
    if q in seen_q or tuple(map(sign,ph))!=fixed or any(x in s for x,s in zip(ph,seen)):
        continue
    for x,s in zip(ph,seen): s.add(x)
    chosen.append((q,bot,ph)); seen_q.add(q)
assert len(chosen)>=4 and all(len(s)==len(chosen) for s in seen)
for q,bot,_ in chosen:
    a,b,c,d=chords(top,bot)
    for ell,values in ((P,(score(a),score(c))),(q,(score(a),score(b)))):
        counts=Counter((u**3-v**3)%ell for u in A for v in A if u!=v)
        pad=(len(A)**2+ell-1)//ell
        assert all(counts[s%ell]<=8*pad for s in values)
print(f"PASS: {len(A)} roots, {len(raw)} two-axis pairs, {len(clean)} globally clean, "
      f"{len(chosen)} distinct in all four flags and one actual character vector {fixed}")
print(f"short parameter range [{L},{H}], {len(options)} actual marked candidates")
print(f"common p={P}, t={P**3*T0}, separated q's={[q for q,_,_ in chosen]}")
