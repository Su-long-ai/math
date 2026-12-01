from fractions import Fraction as F
from itertools import product
from sympy import Matrix

eps = (1,1,-1,-1)
def moment(xs,vs,k):
    return sum(e*x**(3-k)*v**k for e,x,v in zip(eps,xs,vs))

# Genuine rational infinity direction in a non-taxicab template.
r=(10,11,2,13); v=(1,2,1,2)
assert moment(r,v,0)==126
assert all(moment(r,v,k)==0 for k in (1,2,3))
w=tuple(e*vi**3 for e,vi in zip(eps,v))
rho2=tuple(F(ri,vi)**2 for ri,vi in zip(r,v))
assert sum(w)==0 and sum(wi*qi for wi,qi in zip(w,rho2))==0
assert sum(wi*qi**2 for wi,qi in zip(w,rho2))!=0
line_count=0
for G in (100,1001,10007):
    for t in range(-5,6):
        x=tuple(G*ri+t*vi for ri,vi in zip(r,v))
        assert all(xi>0 for xi in x) and len(set(x))==4
        assert moment(x,v,0)==126*G**3
        assert sum(e*ri**2*(xi-G*ri) for e,ri,xi in zip(eps,r,x))==0
        line_count+=1

# Genuine nonzero taxicab branch line with fixed linear correction.
r=(1,12,9,10); v=r; u=(144,-1,0,0); kappa=10374
assert moment(r,v,0)==0
assert moment(u,v,2)==0
assert 3*moment(u,v,1)+kappa*sum(e*vi for e,vi in zip(eps,v))==0
scores=set()
for G in (1000,10001,10007):
    for t in range(-5,6):
        x=tuple((G+t)*ri+ui for ri,ui in zip(r,u))
        assert len(set(x))==4
        scores.add(sum(e*(xi**3+kappa*xi) for e,xi in zip(eps,x)))
        line_count+=1
assert len(scores)==1 and next(iter(scores))!=0

# Both branches of the two-dimensional quadratic norm restriction.
for a,b in product(range(-4,5),repeat=2):
    if (a,b)==(0,0): continue
    # B=diag(1,-1), L_x=(a,b); direction (b,a).
    l=3
    y0=(F(l,a),0) if a else (0,F(-l,b))
    d=(b,a)
    const=y0[0]**2-y0[1]**2
    lead=d[0]**2-d[1]**2
    linear=2*(y0[0]*d[0]-y0[1]*d[1])
    if lead==0:
        assert linear!=0
    for t in range(-3,4):
        x,y=(y0[0]+t*d[0], y0[1]+t*d[1])
        assert a*x-b*y==l
        assert x*x-y*y==const+linear*t+lead*t*t
print(f"PASS: {line_count} true nonzero line records in both centre classes and exact norm-restriction fixtures")
