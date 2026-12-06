"""Exact symbolic identities and exhaustive all-integer small-support row-pair scan."""
from collections import defaultdict,Counter
from itertools import product,combinations
from fractions import Fraction as F
from math import isqrt
import sympy as S
a,b,A,B,h,k,H,s,lam,x,z,C,e = S.symbols('a b A B h k H s lam x z C e')
for ep in (1,-1):
    delta=(a*H+A*h-2*ep*s)**2-4*b*B*(h*H-s)
    assert S.expand((delta-(a*H-A*h)**2-4*s*(h-ep*a)*(H-ep*A)).subs(s,a*A-b*B))==0
    q=z*z+(6*x-4*ep*a)*z+4*(ep*A-C)-3*x*x
    assert S.expand(q-(2*h-3*x-z)**2+4*(h*h-3*x*h+3*x*x+C-ep*A-z*(h-ep*a)))==0
def checks(n,C):
    aa=range(-n,n+1); cs=[(i,j,i-j,i*i+i*j+j*j+C) for i in aa for j in aa if i!=j]
    rows=defaultdict(list)
    for (i,j,a,A),(m,n,b,B) in product(cs,repeat=2):
        t=a*A-b*B
        if t and a*A*b*B and len({i,j,m,n})==4:rows[t].append((i,j,m,n,a,b,A,B))
    counts=Counter(); fixtures={}
    for s,rs in rows.items():
      for E,F0 in combinations(rs,2):
        i,j,o,p,a,b,A,B=E; x,y,v,w,h,k,H,K=F0
        lam=a*H+A*h-b*K-B*k
        if abs(lam)!=abs(2*s):continue
        ep=lam//(2*s);counts['rank'+str(ep)]+=1
        assert (h-ep*a)*(H-ep*A)==(k-ep*b)*(K-ep*B)
        if h==ep*a:continue
        counts['finite'+str(ep)]+=1;zz=F(H-ep*A,h-ep*a)
        yy=F(2*B*k-(a*H+A*h-lam),h-ep*a)
        P=(a*zz-A)**2+4*s*zz;Q=zz**2+(6*x-4*ep*a)*zz+4*(ep*A-C)-3*x*x
        assert P==yy**2 and Q==(2*h-3*x-zz)**2
        disQ=16*(3*x*x-3*ep*a*x+a*a+C-ep*A)
        p2,p1,p0=a*a,4*s-2*a*A,A*A
        q1,q0=6*x-4*ep*a,4*(ep*A-C)-3*x*x
        dP=-16*s*b*B;beta=4*(p2*q0+p0)-2*p1*q1
        good=bool(disQ*(beta**2-4*dP*disQ)*P*Q)
        if good:
            u=yy/(2*h-3*x-zz); om=2*(p2-u*u)*zz+p1-u*u*q1
            X=disQ*u*u;Y=disQ*u*om
            assert Y*Y==X*(X*X+beta*X+dP*disQ)
            counts['good'+str(ep)]+=1
        if good and len({i,j,o,p,x,y,v,w})==8:
            counts['eight'+str(ep)]+=1
            fixtures.setdefault(ep,((i,j,o,p),(x,y,v,w),s,lam,str(zz)))
    return dict(sorted(counts.items())),fixtures
if __name__=='__main__':
    for c in (0,-2,5):
        print(c,*checks(6,c))
