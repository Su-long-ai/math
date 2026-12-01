"""Exact finite-field checks for A01 cofactor orthogonality.

The script verifies the exact linear-difference identity and complete
orthogonality. It also computes the full-score Gram row correlations;
the latter have square-root size, as predicted by the quadratic Gauss sum.
"""
import cmath

def ep(x,p):
    return cmath.exp(2j*cmath.pi*(x%p)/p)

def q(a,b,c,j,y,p):
    return (3*a*y*y+(3*a*j+2*b)*y+(a*j*j+b*j+c))%p

for p in (11,17,23,29):
    a,b,c=1,3,5
    for s in (1,2,3):
        for j in range(p):
            for k in range(p):
                total=sum(ep(s*(q(a,b,c,j,y,p)-q(a,b,c,k,y,p)),p)
                          for y in range(p))
                target=p if j==k else 0
                assert abs(total-target)<1e-8

        def P(x):
            return (a*x**3+b*x*x+c*x+7)%p

        for j in range(p):
            for k in range(p):
                if j==k:
                    continue
                total=sum(
                    ep(s*((P((y+j)%p)-P(y))-(P((y+k)%p)-P(y))),p)
                    for y in range(p)
                )
                assert abs(abs(total)-p**0.5)<1e-7

print("PASS: exact cofactor orthogonality and quadratic score-chirp correlations")
