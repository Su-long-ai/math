"""Audit native line invariants, bracket branch discriminants and fibre bookkeeping."""
from fractions import Fraction as F
from itertools import product


def A(j,m,k,e): return 3*m*m+3*j*j/4+k+6*j*m*e
def B(j,m,e): return 3*j*e*e+6*m*e+3*j/4
def C(e): return 3*e*e+F(1,4)


def main():
    inv=branch=fibres=0
    for j,m,k,e in product(map(F,(1,3,5)),map(F,(1,2,4)),(-4,0,3),map(F,(-3,0,2,5))):
        a0=A(j,m,k,0); a1=6*j*m
        a=A(j,m,k,e)
        if not a: continue
        r=1/a
        b2=3*j/a1**2; c2=3/a1**2
        assert B(j,m,e)/a**2==b2+(6*m/a1-2*a0*b2)*r+(b2*a0**2-6*m*a0/a1+3*j/4)*r*r
        assert C(e)/a**3==c2*r-2*a0*c2*r*r+(c2*a0**2+F(1,4))*r**3
        inv+=1
    for x,u,k in product(range(-8,9),range(-7,8),(-4,0,3)):
        assert (x-u)**2-4*(x*x+k+u*x)==(u-3*x)**2-4*(3*x*x+k)
        branch+=1
    # If sum of functions is birational on the source, a score fibre's
    # companion-score multiplicity divides its total degree. The actual
    # denominator exceptions can only remove 1 + that multiplicity.
    for D in (6,9):
        for e in range(1,D):
            if D%e: continue
            assert D-(1+e)>=2
            fibres+=1
    print(f"PASS: {inv} exact line-invariant identities, {branch} bracket branch identities, {fibres} vertical fibre thresholds")


if __name__=="__main__":
    main()
