"""Finite-field checks for the A01 three-code and dual-hyperbola Gram identity."""
import cmath
from collections import Counter

def ep(x,p):
    return cmath.exp(2j*cmath.pi*(x%p)/p)

def P(coef,x,p):
    a,b,c,d=coef
    return (((a*x+b)*x+c)*x+d)%p

def phi(coef,x,p):
    a,b,_,_=coef
    return (3*a*x*x+2*b*x)%p

def K(r,s,w,p):
    return sum(
        ep(-r*u-s*w*pow(u,-1,p),p)
        for u in range(1,p)
    )

for p in (11,17,23):
    coef=(1,3,5,7)

    # Check the absolute fibre 36 bound for the modular (C,A,B) code.
    hist=Counter()
    for x in range(p):
        for y in range(p):
            for z in range(p):
                for w in range(p):
                    if (P(coef,x,p)+P(coef,w,p)
                        -P(coef,y,p)-P(coef,z,p))%p:
                        continue
                    C=(P(coef,x,p)+P(coef,w,p))%p
                    A=(phi(coef,x,p)+phi(coef,w,p))%p
                    B=(phi(coef,y,p)+phi(coef,z,p))%p
                    hist[C,A,B]+=1
    assert max(hist.values(),default=0) <= 36

    # Check the exact nonzero dual-hyperbola Gram identity.
    for r in range(1,p):
        for s in range(1,p):
            for rp in range(1,p):
                for sp in range(1,p):
                    lhs=sum(
                        K(r,s,w,p)*K(rp,sp,w,p).conjugate()
                        for w in range(1,p)
                    )
                    rhs=(
                        (p*p if (r*s-rp*sp)%p==0 else 0)
                        -(p+1)
                    )
                    assert abs(lhs-rhs)<1e-7

    print("p",p,"max (C,A,B) fibre",max(hist.values()))

print("PASS: modular three-code fibre <=36 and dual-hyperbola Gram identity")
