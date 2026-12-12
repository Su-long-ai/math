"""Exact true Markoff quartets, affine menus, and two Vieta readings."""
from collections import Counter
from fractions import Fraction
from itertools import combinations
from math import isqrt
from random import Random


def native_prime(h):
    for p in range(h+1, 2*h):
        if all(p % k for k in range(2, isqrt(p)+1)):
            return p
    raise AssertionError("No prime in native dyad")


def quartet(h, s):
    a, delta, t = 100*h*h, h*h, 100*h*s
    m = 200*s*s + 2*h*s
    assert a*m == 2*t*(t+delta)
    return (2*a+2*t+delta-m, 2*a-2*t-delta-m, m+delta, m-delta)


def direct_secant(source, target):
    delta = [y-x for x,y in zip(source,target)]
    linear = 3*sum(x*x*d for x,d in zip(source,delta))
    quadratic = 3*sum(x*d*d for x,d in zip(source,delta))
    cubic = sum(d**3 for d in delta)
    assert linear+quadratic+cubic == 0
    return (Fraction(linear,cubic) if cubic else None), (linear,cubic)


def markoff_case(h):
    p = native_prime(h)
    a, delta = 100*h*h,h*h
    raw_seen, selected = set(), {}
    for s in range((h+4)//5,21*h//100+1):
        q = quartet(h,s)
        assert min(q) > 0 and sum(q) == 4*a
        assert sum(x**3 for x in q) == 16*a**3+12*a*delta**2
        m = 200*s*s+2*h*s
        if (2*a-m)%p == 0:
            continue
        residues = {x%p for x in q}
        if len(residues) == 4 and not raw_seen.intersection(residues):
            raw_seen.update(residues)
            selected[s]=q
    assert len(selected)>=max(6,h//1000), (h,p,len(selected))
    assert len(raw_seen) == 4*len(selected)
    for q,r in combinations(selected.values(),2):
        assert len(set(q+r)) == 8
    assert len(set(sum(x*x*x+2*x for x in q) for q in selected.values())) == 1

    rng = Random(0x2a98f5+h)
    powers = p**3
    rows = [tuple(rng.randrange(-10000,10001) for _ in range(4))
            for _ in range(30)]
    rows.extend([(7,7+p,7+p*p,7-3*p), (7,7+p*p,7+7*p*p,7+13*p*p)])
    row_checks = 0
    for row in rows:
        if len({x%powers for x in row})==1:
            continue
        for use_modulus in (False,True):
            counts = Counter()
            for q in selected.values():
                v = sum(k*(x**3+2*x) for x,k in zip(q,row))
                counts[v%powers if use_modulus else v]+=1
            assert max(counts.values())<=6
            row_checks+=1
    exact_pairs = min_fan = 0
    bounds = [0,0]
    for s,source in selected.items():
        m = 200*s*s+2*h*s
        c0,c1 = Counter(),Counter()
        for sp,target in selected.items():
            if sp==s:
                continue
            d = (200*sp*sp+2*h*sp)-m
            jump = 100*h*(sp-s)
            v0,(l0,c3) = direct_secant(source,target)
            v1,(l1,c3swap) = direct_secant(source,(target[0],target[1],target[3],target[2]))
            assert v0==Fraction(2*a-m,d)
            if jump*jump!=delta*delta:
                assert v1==Fraction((2*a-m)*jump*jump+delta*delta*m,
                                    d*(jump*jump-delta*delta))
            else:
                assert v1 is None
            if c3%p and c3swap%p:
                c0[(l0*pow(c3,-1,p))%p]+=1
                c1[(l1*pow(c3swap,-1,p))%p]+=1
                exact_pairs+=1
        fan = sum(c0.values())
        assert fan >= len(selected)-6
        min_fan = min(min_fan,fan) if min_fan else fan
        bounds[0]=max(bounds[0],max(c0.values()))
        bounds[1]=max(bounds[1],max(c1.values()))
    assert bounds[0] <= 2 and bounds[1] <= 4
    n=len(raw_seen)
    mcount=len(selected)
    print(f"H={h} native p={p} n={n} common level={16*a**3+12*a*delta**2} "
          f"proper ordered octets={576*mcount*(mcount-1)} "
          f"exact two-reading word pairs={exact_pairs} minimum fan={min_fan} "
          f"max mod-p repeated readings={bounds} affine-row tests={row_checks}")


if __name__ == "__main__":
    for h in (4096,12000):
        markoff_case(h)
    print("Finite genuine critical examples only; the exact identities and fibre bounds give the asymptotics.")
