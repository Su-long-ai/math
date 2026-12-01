"""Exact noncritical cubic score conductors and their local losses."""

from collections import defaultdict
from itertools import product
from math import gcd
from random import Random

def vp(x,p,cap):
    v=0
    while v<cap and x%p==0:
        x//=p
        v+=1
    return v


rng=Random(721146)
for (A,B,C,D),p,e in product(
    ((1,0,-3,0),(1,0,1,0),(2,3,4,7)), (2,3,5,7,11), (1,2,3)
):
    def f(x): return A*x**3+B*x*x+C*x+D
    def fp(x): return 3*A*x*x+2*B*x+C
    Delta=4*B*B-12*A*C
    k=9*A*C-3*B*B
    assert Delta and k
    d=p**e
    fixed_compare=vp(72*A*k,p,e)
    fixed_lane=vp(3*A*(B*B-3*A*C),p,e)
    scores=defaultdict(list)
    for x in range(d):
        scores[f(x)%d].append(x)
    for xs in scores.values():
        roots_by_derivative=defaultdict(set)
        for x in xs:
            ux=min(vp(fp(x),p,e),e//2)
            pitch=p**max(0,e-ux-fixed_lane)
            roots_by_derivative[ux].add(x%pitch)
            for y in xs:
                if x==y:
                    continue
                h,S,v=x-y,x+y,f(x)-f(y)
                assert 12*A*v == h*((3*A*S+2*B)**2+3*A*A*h*h-Delta)
                assert min(vp(fp(x),p,e),vp(fp(y),p,e)) <= vp(h,p,e)+fixed_compare
                uy=min(vp(fp(y),p,e),e//2)
                assert ux+uy <= e//2+vp(h,p,e)+fixed_compare
                c=gcd(d,abs(h))
                m=d//c
                assert ((3*A*S+2*B)**2+3*A*A*h*h-Delta)%m==0
        assert all(len(lanes)<=7 for lanes in roots_by_derivative.values())

    # Arbitrary actual translated residues, including nonunits and all
    # weak derivative depths. Use signed coordinates and signed shifts.
    for _ in range(350):
        x,y=(rng.randrange(-d,d+1) for _ in range(2))
        if x==y:
            continue
        h,S,v=x-y,x+y,f(x)-f(y)
        v0=v%d-rng.randrange(2)*d
        c=gcd(d,abs(h))
        m=d//c
        r=vp(c,p,e)
        H,U=h//c,3*A*S+2*B
        assert gcd(H,m)==1 and v0%c==0
        j=min(vp(U,p,e),(e-r)//2)
        rho=p**j
        J=lambda t:3*A*A*c*c*t**3-Delta*t-12*A*(v0//c)
        assert (H*U*U+J(H))%m==0
        assert J(H)%rho**2==0
        ux,uy=[min(vp(fp(z),p,e),e//2) for z in (x,y)]
        assert min(ux,uy)<=r+j
        assert ux+uy<=e//2+r+j
        if j:
            center_pitch=p**max(0,e-r-j-vp(3*A,p,e))
            centers=set()
            if m>1:
                rhs=(Delta-3*A*A*h*h+12*A*(v0//c)*pow(H,-1,m))%m
                for t in range(m):
                    if (3*A*t+2*B)**2%m==rhs:
                        centers.add(t%center_pitch)
                assert len(centers)<=4


def crt(rows):
    out,mod=0,1
    for a,m in rows:
        out += ((a-out)*pow(mod,-1,m)%m)*mod
        mod *= m
    return out


f=lambda x:x**3-3*x
fp=lambda x:3*x*x-3
x=crt(((26,5**3),(-2,7**3),(2,11**2)))
y=crt(((-2,5**3),(50,7**3),(13,11**2)))
h=x-y
assert min(x,y)>0 and h != 0
assert (f(x)-f(y))%(5**3*7**3)==0 and f(x)!=f(y)
assert h%11==0 and h%11**2!=0 and gcd(h,5*7)==1
assert vp(fp(x),5,10)==2 and vp(fp(y),5,10)==0
assert vp(fp(y),7,10)==2 and vp(fp(x),7,10)==0

# Common critical endpoint loss attains R_x R_y=sqrt(d)c.
x,y,d=26,51,5**4
assert f(x)!=f(y) and (f(x)-f(y))%d==0
R=[5**min(vp(fp(u),5,10),2) for u in (x,y)]
assert R[0]*R[1] == 25*gcd(abs(x-y),d) == 625

# The opposite critical branches have independent centre loss rho,
# which is indispensable for a *nonzero* translated residue.
x=crt(((26,5**4),(2,11**2)))
y=crt(((24,5**4),(13,11**2)))
h,S=x-y,x+y
assert min(x,y)>0 and h%11==0 and h%11**2!=0
assert (f(x)-f(y)+4)%d==0 and f(x)!=f(y)
c=gcd(abs(h),d)
rho=5**min(vp(3*S,5,10),2)
R=[5**min(vp(fp(u),5,10),2) for u in (x,y)]
assert c==1 and rho==25
assert R[0]*R[1] == 25*c*rho == 625

print("PASS: shifted and zero conductor lanes and true derivative-loss fixtures")
