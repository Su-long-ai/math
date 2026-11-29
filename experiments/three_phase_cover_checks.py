"""Deterministic finite checks of Bohr-length bounds, not proofs of moment bounds."""
from fractions import Fraction as Q
from math import gcd
from random import Random

def arc_set(freq, radius):
    return [(max(Q(0), (k-radius)/freq), min(Q(1),(k+radius)/freq))
            for k in range(freq+1)]

def intersect(xs, ys):
    i=j=0
    out=[]
    while i < len(xs) and j < len(ys):
        l=max(xs[i][0],ys[j][0])
        r=min(xs[i][1],ys[j][1])
        if l<r:
            out.append((l,r))
        if xs[i][1]<=ys[j][1]:
            i+=1
        else:
            j+=1
    return out

def length(xs):
    return sum(r-l for l,r in xs)

rng=Random(20261129)
count=0
for _ in range(130):
    a,b=(rng.randrange(1,30) for _ in range(2))
    if gcd(a,b)>1:
        continue
    s1,s2,s3=(Q(rng.randint(1,4),rng.randint(21,95)) for _ in range(3))
    x,y,z=arc_set(b*b,s3),arc_set(3*a*b,s2),arc_set(3*a*a,s1)
    exact=length(intersect(intersect(x,y),z))
    b0=1/Q(b)
    inv=Q(b,a)
    assert exact <= 80*s3*(s2+b0)*(s1+b0)
    assert exact <= 80*(s3+inv)*(s2+inv)*s1
    count+=1

for _ in range(100):
    d,e=(rng.randrange(1,90) for _ in range(2))
    s,t=(Q(rng.randint(1,4),rng.randint(21,70)) for _ in range(2))
    exact=length(intersect(arc_set(d,s),arc_set(e,t)))
    g=gcd(d,e)
    assert exact<=16*(s*t+min(s/(d//g),t/(e//g)))

for _ in range(1000):
    gi,gj=(rng.randrange(1,2000) for _ in range(2))
    G=rng.choice([d for d in range(1,gj+1) if gj%d==0])
    common=gcd(G,gi)
    assert gj//gcd(gi,gj)*common>=G
    assert gi%common==0

# The strict-margin algebra for all rational rho in a dense finite net.
for j in range(334,400):
    r=Q(j,1000)
    tiny=min((r-Q(1,3))/12,(Q(2,5)-r)/12)
    pi=Q(2,3)-r+tiny
    gamma=pi+tiny
    sigma=tiny
    v1=2-4*r+tiny
    v2=2-3*r+tiny
    assert 2-sigma-gamma>v1+v2 and 4*r+v1>2 and 3*r+v2>2
    assert r<v1<2*r<v2<3*r and gamma>pi>Q(2,3)-r

print(f"{count} exact three-phase arc measures, pair intersections, margins and divisor grouping PASS")
