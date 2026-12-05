"""Exact physical co-raw character and rational Möbius score-gap receiver."""
from fractions import Fraction
from math import gcd
from cmath import exp,pi

RATIONAL_ROWS=((157,8,166,89),(109,21,212,202),(142,371,30,364),(189,336,42,315))
CARRY=((0,(146,180,77,147),(83,159,75,157),5),
       (1,(89,36,122,105),(67,110,156,169),11),
       (-5,(121,82,115,67),(86,90,22,47),5))

def by(K,row):
    f=lambda x:x**3+K*x
    x,y,u,v=row;j=x-y;k=u-v;g=f(x)-f(y);t=g-f(u)+f(v)
    assert all((j,k,g,g-t))
    P,Q=g//j,(g-t)//k
    assert j*P==g and k*Q==g-t
    return (j,k,j-k,g,t,P,Q)

def jac(z,p):
    z%=p
    return 0 if not z else (1 if pow(z,(p-1)//2,p)==1 else -1)

def mod(z,p):
    return z.numerator*pow(z.denominator,-1,p)%p

def real_mobius():
    entries=[by(1,row) for row in RATIONAL_ROWS[:2]]
    j0,k0,h0,g0,t0,P0,Q0=entries[0]
    j1,k1,h1,g1,t1,P1,Q1=entries[1]
    assert t0==t1==126 and h0!=h1
    c0,c1=gcd(P0,Q0),gcd(P1,Q1)
    aa=(P0-Q0)//c0,(P1-Q1)//c1
    bb=Q0//c0,Q1//c1
    denom=h1-h0
    def lin(v0,v1):return (v1-v0,denom*v0-h0*(v1-v0))
    a,a0=lin(*aa);b,b0=lin(*bb)
    R=abs(a*b0-a0*b)
    assert R
    for ix,(j,k,h,g,t,P,Q) in enumerate(entries):
        A,B=a*h+a0,b*h+b0
        assert A*B*(A+B)
        assert (A*j+B*h)*g == t*(A+B)*j
        C=Fraction(P,A+B)
        assert C==Fraction(Q,B) and C*(A*j+B*h)==t
        # support of C is contained in the fixed t*Res(A,B) and not free.
        for z in (abs(C.numerator),C.denominator):
            while (v:=gcd(z,t*R))>1:
                z//=v
            assert z==1
        target=Fraction(t/C-h*B,A)
        assert target==j
    return R

def coretest():
    for K,E,F,p in CARRY:
        j,k,h,g,t,_,_=by(K,E)
        r,s,hp,G,tp,_,_=by(K,F)
        assert t==tp and (h-hp)%p==0 and h!=hp
        H=(g-G)*(Fraction(j,j-r)+Fraction(k,k-s)-1)
        HT=t*(Fraction(j,j-k)+Fraction(r,r-s)-1)
        assert jac(mod(HT/H,p),p)==jac(t*h,p)*jac((j-r)*(g-G),p)

def finite_curves():
    for p in (7,13,19,29,47):
        # Same true algebraic curve case: Möbius gives exact row/column sign.
        a,b,c,d=2,3,1,4
        det=a*d-b*c
        X=[x for x in range(p) if (c*x+d)%p]
        G=lambda x:(a*x+b)*pow((c*x+d)%p,-1,p)%p
        for x in X:
            for y in X:
                if x!=y:
                    assert jac((x-y)*(G(x)-G(y)),p)==jac(det,p)*jac(c*x+d,p)*jac(c*y+d,p)
        # A degree-(1,2) quadratic gives a test with no Möbius rank-one.
        for x in range(p):
            for y in range(p):
                if x!=y:
                    assert jac((x-y)*(x*x-y*y),p)==jac(x+y,p)
    return 5

if __name__=="__main__":
    coretest()
    print(f"3 true co-raw secants; two true fixed-t rows on one two-boundary Möbius carrier "
          f"(resultant={real_mobius()}); {finite_curves()} finite curve kernel checks.")
