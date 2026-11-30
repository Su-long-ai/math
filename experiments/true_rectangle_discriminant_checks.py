#!/usr/bin/env python3
"""Exact actual rectangle, side and diagonal resonance checks."""

from math import gcd


def inspect(roots, k):
    a,b,c,d = roots
    u,v,w = b-a,c-a,d-b-c+a
    A,B,t,s = a+d,b+c,b-c,d-a

    def f(x):
        return x**3+k*x

    D = f(a)+f(d)-f(b)-f(c)
    assert D == 3*u*v*(2*a+u+v)+w*(3*(a+u+v)**2+3*(a+u+v)*w+w*w+k)
    Z = 3*w*(2*a+2*u+2*v+w)+6*u*v
    Delta = 36*u*(u+w)*v*(v+w)+12*D*w-12*k*w*w-3*w**4
    assert Z*Z == Delta
    side = {}
    for i,j in ((u,v),(v,u)):
        C = 3*w*(4*D-w*(w*w+3*i*(i+w)+4*k))
        assert Z*Z-9*i*(i+w)*(2*j+w)**2 == C
        side[i] = C
    for gap,P0,P1 in ((t,u*(v+w),v*(u+w)),(s,u*v,(u+w)*(v+w))):
        C = 3*w*(4*D-w*(w*w+3*gap*gap+4*k))
        assert abs(P0-P1) == abs(w*gap)
        assert (Z-3*(P0+P1))*(Z+3*(P0+P1)) == C
        if C == 0 and w:
            assert t*t == s*s+w*(B if gap==t else A)
    return D, u*(u+w)*v*(v+w), side[u], (w,t,s,A,B)


def resonant_octagon(p,q):
    g=2*p
    i,j=2*q+1,q+1
    def good(T):
        return T%2==0 and T%p and all(z%q for z in (T,T+g*(i+j),T-g*(i+j)))
    def roots(T):
        return ((j*T-g*i*i)//2,(j*T+g*i*i)//2,
                (i*T-g*j*j)//2,(i*T+g*j*j)//2)

    T=next(x for x in range(100*g*q,101*g*q) if good(x))
    R=roots(T)
    old={3*x*x%q for x in R[:2]}
    T2=next(x for x in range(500*g*q,501*g*q)
            if good(x) and (x-T)%p==0
            and all(3*y*y%q not in old for y in roots(x)[:2]))
    S=roots(T2)
    assert min(R+S)>0 and len(set(R+S))==8
    for a,b,c,d in (R,S):
        assert (b-a)%p == (d-c)%p == 0
        assert (a-c)%p and a%p and c%p
        assert 3*a*a%q and 3*b*b%q and (a*a-b*b)%q
        assert all(h%q==0 and h%(q*q) for h in (c-a,d-b))
    for k in (0,7,-5):
        D1,R1,C1,_=inspect(R,k)
        D2,R2,C2,_=inspect(S,k)
        assert D1==D2!=0 and C1==C2==0 and R1!=R2


def square_pitch_checks():
    for m in range(1,101):
        factors=[]
        u,j=m,2
        while u>1:
            if u%j:
                j+=1
                continue
            e=0
            while u%j==0:
                e+=1
                u//=j
            factors.append((j,e))
        for t in range(m):
            rho=1
            for ell,e in factors:
                h=0
                while h<e//2 and t%ell**(h+1)==0:
                    h+=1
                rho*=ell**h
            assert m%(rho*rho)==t%rho==0
            residues={x%(m//rho) for x in range(m) if (x*x-t*t)%m==0}
            assert len(residues)<=4**len(factors)


if __name__=='__main__':
    square_pitch_checks()
    for p,q in ((5,23),(11,37),(19,71),(43,137)):
        resonant_octagon(p,q)
    R=(293,283,40,145)
    for k in (0,7,-5):
        D,_,_,(w,t,s,A,B)=inspect(R,k)
        assert (w,t,s,A,B)==(115,243,-148,438,323)
        assert D != 0 and gcd(B,t)==1 and s*s+w*B==t*t
        Dmir,_,_,(wm,tm,sm,Am,Bm)=inspect((R[1],R[0],R[3],R[2]),k)
        assert Dmir == -D
        assert tm*tm == sm*sm+wm*Am
    print('Exact rectangle discriminant, both diagonal orientations, and side resonance passed.')
