#!/usr/bin/env python3
"""Three genuine marked noncube ternary star edges; no bounded-height claim."""
from fractions import Fraction as Q
from itertools import combinations
from math import gcd, lcm
from sympy import integer_nthroot, primerange

k = 12
A, D, hub = (2, k), (4, 5), 6
a, d = (sum(x**3 for x in pair) for pair in (A,D))
L = k**3 - 19
assert a+d == L+hub**3

def point(t):
    s = (4-9*t)/k**2
    lam = -3*(2+k*s*s-3*t*t)/(-1+s**3+t**3)
    return (2-lam,k+lam*s,-3+t*lam)

def pmod(t,P):
    # Polynomially cleared lambda, exact over any allowed modulus.
    s0 = (4-9*t) % P
    den = (k**6*(t**3-1)+s0**3) % P
    if gcd(den*k,P)!=1:
        return None
    lam = -3*(k**6*(2-3*t*t)+k**3*s0*s0)*pow(den,-1,P)%P
    return ((2-lam)%P, (k+lam*s0*pow(k*k,-1,P))%P,(-3+lam*t)%P)

def row_sets(rs, prime):
    ans = [set(),set()]
    for i,j in combinations(range(len(rs)),2):
        s = (rs[i]**3+rs[j]**3)%prime
        if s == a%prime: ans[0].add((i,j))
        if s == d%prime: ans[1].add((i,j))
    return tuple(ans)

anchors=(*A,*D,hub)
allowed=({(0,1),(4,7)},{(2,3),(5,6)})
allowed_q=({(0,1),(5,6)},{(2,3),(4,7)})
marks=[]
used=set()

for slot in range(3):
    for is_p in (True,False):
        found=False
        for prime in primerange(500,1000):
            if prime in used or (a-d)%prime==0: continue
            for t in range(prime) if is_p else (0,):
                rr=pmod(t,prime)
                if rr is None: continue
                rs=tuple(w%prime for w in anchors)+rr
                if len(set(rs))!=len(rs): continue
                if row_sets(rs,prime)!=(allowed if is_p else allowed_q): continue
                R=[t+j*prime for j in range(prime)]
                # Valuation one needs a nonzero lift and a zero lift; this
                # explicitly certifies a simple root on the finite branch.
                val=[(hub**3+pmod(z,prime**2)[2]**3-(a if is_p else d))%prime**2 for z in R]
                assert all(v%prime==0 for v in val)
                if val.count(0)!=1: continue
                nt=next(z for z,v in zip(R,val) if v!=0)
                marks.append((slot,is_p,int(prime),int(nt)))
                used.add(prime);found=True;break
            if found: break
        assert found

# Fill foreign slots independently at each prime, preserving the actual two
# residue rows and forbidding any extraneous pair in either of them.
CRT=[(0,1) for j in range(3)]
for owner,is_p,p,t in marks:
    expected=allowed if is_p else allowed_q
    vals=tuple(x%p for x in anchors)+pmod(t,p)
    residues={owner:t}
    for other in range(3):
        if other==owner: continue
        for t0 in range(p):
            r=pmod(t0,p)
            if r is None or len(set(vals+r))!=len(vals+r): continue
            if row_sets(vals+r,p)!=expected: continue
            vals+=r
            residues[other]=t0
            break
        else: raise AssertionError("could not preserve both singleton rows")
    for j in range(3):
        v,N=CRT[j]
        H=p*p
        CRT[j] = (v + N*((residues[j]-v)*pow(N,-1,H)%H), N*H)

den = 10**6*CRT[0][1]+1
points=[]
already=set(anchors)
for r,G in CRT:
    start=6*den+1
    z = start+(r-start)%G
    while Q(z,den)<Q(6001,1000):
        pt=point(Q(z,den))
        if min(pt)>0 and len(set(pt))==3 and not(set(pt)&already):
            break
        z+=G
    else: raise AssertionError("no root-disjoint positive point")
    assert sum(x**3 for x in pt)==L
    points.append(pt); already.update(pt)

scale=lcm(*(v.denominator for pt in points for v in pt))
assert all(scale%p for p in used)
values=tuple(int(v*scale) for v in anchors)
pt_values=[tuple(int(v*scale) for v in pt) for pt in points]
assert not integer_nthroot(L*scale**3,3)[1]
for j,is_p,p,t in marks:
    v=pt_values[j]
    rs=values+v+sum((pt_values[i] for i in range(3) if i!=j),())
    hs=tuple((x*pow(scale,-1,p))%p for x in rs)
    assert row_sets(hs,p)==(allowed if is_p else allowed_q)
    b=(6*scale)**3+v[2]**3
    h=b-(a if is_p else d)*scale**3
    assert h%p==0 and h%(p*p)!=0
    for i,w in enumerate(pt_values):
        if i!=j:
            assert all(((6*scale)**3+w[2]**3-c*scale**3)%p for c in (a,d))
    assert b-(a if not is_p else d)*scale**3 !=0
print("private bank marks and singleton CRT cells verified:",[(j,'p' if e else 'q',p) for j,e,p,t in marks])
print("actual root height digits",max(len(str(x)) for x in values+sum(pt_values,())))
