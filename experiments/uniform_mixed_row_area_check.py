"""Finite algebra/degeneracy audit of line pricing. Not an asymptotic proof."""
from itertools import product
from math import gcd,isqrt
from collections import Counter

def run(m,k,N):
    f=lambda x:x**3+k*x
    pool={b:list(range(b or m,N+1,m)) for b in range(m)}
    count=Counter()
    for b1,b2 in product(range(m),repeat=2):
        d1,d2=3*b1*b1+k,3*b2*b2+k
        if gcd(d1*d2,m)!=1 or (d1-d2)%m==0:continue
        R=isqrt(m)+1
        L,U,V=min((max(abs(u),abs(v)),u,v) for u,v in product(range(-R,R+1),repeat=2) if (u or v) and (d1*u-d2*v)%m==0)
        A,B=V,U
        assert A*B and (d2*A-d1*B)%m==0
        for a,b,c,d in product(pool[b1],pool[b1],pool[b2],pool[b2]):
            h=a-b;j2=c-d
            if h==0 or j2==0:continue
            Z=f(a)-f(b)-f(c)+f(d);K=A*h-B*j2
            assert (d2*K-B*Z)%m**2==0
            E=B**3*(Z-f(d))+(B*d-K)**3+k*B**2*(B*d-K)
            assert E%h==0
            count['tested']+=1
            count['nonunit slope coefficients']+=gcd(A*B,m)>1
            if K==Z==0:
                T=gcd(A,B);aa,bb=A//T,B//T
                j=h//bb; assert h==bb*j and j2==aa*j
                D=4*aa**3-bb**3; S=a+b
                nd=48*aa*(bb**3-aa**3)*d*d-16*D*k*(aa-bb)
                assert (2*D*j+12*aa**2*d)**2-12*D*bb*S**2==nd
                count['zero line and shift']+=1
    return dict(count)


if __name__=='__main__':
    for m,k,N in [(25,0,95),(25,1,95),(35,1,95),(16,-2,95),(9,1,80),(25,-4921,60)]: print(m,k,N,run(m,k,N))
