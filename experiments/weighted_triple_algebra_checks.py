"""Finite checks of the unequal-derivative unit/valuation formulas."""

from itertools import product
from math import gcd
from random import Random


def local_classes(C, weights, signs, p, e):
    m = p**e
    common = gcd(C,m)
    effective = m//common
    if effective == 1:
        return 1, {0}
    W = [w*pow(weights[0],-1,m)%m for w in weights]
    roots = [[r for r in range(m) if (r*r-x)%m==0] for x in W[1:]]
    out = set()
    for rho2,rho3 in product(*roots):
        rho = (1,rho2,rho3)
        t = sum(ei*ri**3 for ei,ri in zip(signs,rho))%m
        if gcd(t,m)!=common:
            continue
        rhs = C//common*pow(t//common,-1,effective)%effective
        for r in range(1,effective):
            if gcd(r,effective)!=1 or (r**3-rhs)%effective:
                continue
            R = tuple(ri*r%effective for ri in rho)
            U = r*r*pow(weights[0],-1,effective)%effective
            delta = C - sum(ei*ri**3 for ei,ri in zip(signs,R))
            if delta%effective:
                continue
            S0 = sum(ei*wi*ri for ei,wi,ri in zip(signs,weights,R))
            out.add((S0+effective*((delta//effective*pow(3*U,-1,effective))%effective))%
                    (effective*effective))
    return effective,out


def check_effective():
    rng = Random(602)
    count=0
    for p,e in [(7,2),(17,3),(19,2),(31,2)]:
        q=p**e
        for _, signs, orientations in product(range(4), product((-1,1),repeat=3),
                                              ((1,1,1),(1,-1,1))):
            weights=(1,4,9)
            r=1+rng.randrange(q-1)
            if gcd(r,q)!=1:
                continue
            X=[ri*r*si+q*(2+j) for j,(ri,si) in enumerate(zip((1,2,3),orientations))]
            C=sum(si*x**3 for si,x in zip(signs,X))
            S=sum(si*w*x for si,w,x in zip(signs,weights,X))
            effective,allowed=local_classes(C,weights,signs,p,e)
            assert len(allowed)<=12
            assert S%(effective**2) in allowed
            count+=effective!=q
    assert count>0
    print(f"weighted effective root and square-step predictions: {count} nonunit instances PASS")


def check_resonant():
    for s,d,k,T in product(range(-4,6), repeat=4):
        left = ((s+d)**3+(s-d)**3)*k**3+8*((T-s)**3-T**3)
        right=2*s*(3*k**3*d*d+(k**3-4)*s*s+12*T*s-12*T*T)
        assert left==right
    print("resonant conic ring expansion: PASS")


if __name__ == "__main__":
    check_effective()
    check_resonant()
