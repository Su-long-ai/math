"""Exact depth and centre/length controls for arbitrary translated cube residues."""

from itertools import product
from math import gcd
from random import Random

rng=Random(290711)
def vp(t,p,cap):
    j=0
    while j<cap and t%p==0:
        t//=p
        j+=1
    return j

seen2=seen3=False
for p,e in product((2,3,5,7,11),range(1,8)):
    d=p**e
    for _ in range(700):
        x,y=(rng.randrange(1,min(d,20000)+1) for _ in range(2))
        if x==y:
            continue
        if p in (2,3) and e>=4:
            x,y=rng.choice([(3,1),(9,7),(5,11),(5,22),(1,8),(2,7),(7,20)])
            x+=d*rng.randrange(1,4)
        v=x**3-y**3
        v0=v%d-rng.randrange(2)*d
        rg=min(vp(x,p,e),vp(y,p,e),(e+2)//3)
        g=p**rg
        assert x%g==y%g==0
        aa=gcd(d,g**3)
        dp=d//aa
        assert v0%aa==0
        X,Y=x//g,y//g
        if dp==1:
            continue
        V0=(v0//aa)*pow(g**3//aa,-1,dp)%dp
        assert (X**3-Y**3)%dp==V0 and (X%p or Y%p)
        ep=vp(dp,p,e)
        losses=[min(2*vp(z,p,e),2*ep//3) for z in (X,Y)]
        assert min(losses)==0 and sum(losses)<=2*ep//3
        h,S=X-Y,X+Y
        c=gcd(abs(h),dp)
        m,H=dp//c,h//c
        assert V0%c==0 and gcd(m,H)==1
        j=min(vp(3*S,p,e),vp(m,p,e)//2)
        rho=p**j
        assert (3*c*c*H**3-12*(V0//c))%rho**2==0
        if j and p>3:
            assert c%p!=0 and h%p!=0
        if j>=2 and p==2:
            assert vp(c,p,e)==1
            seen2=True
        if j>=2 and p==3:
            assert c%3!=0
            seen3=True
assert seen2 and seen3
print("PASS: true translated cubic conductors and 2/3-adic pitch exceptions")
