"""Exact regression for a non-tangent four-norm-triangle family, stdlib."""

from itertools import combinations, permutations
from math import gcd, isqrt


def roots(t):
    return ((12*t-88, 12*t+88, t-94, t+94),
            (9*t+106, 9*t-106, 10*t-8, 10*t+8))


def level(z):
    return z[0]**3+z[1]**3-z[2]**3-z[3]**3


def tangent(z, w):
    return sum(sign*x*x*(y-x) for sign, x, y in zip((1, 1, -1, -1), z, w))


def polynomial_checks():
    # Evaluation at four distinct inputs determines each cubic polynomial.
    for t in range(4):
        a, b = roots(t)
        assert sum(x**3-y**3 for x, y in zip(a,b)) == 0
        assert sum(a)-sum(b) == -12*t
        q = [x*x+x*y+y*y for x,y in zip(a,b)]
        assert q == [333*t*t+276*t+9652, 333*t*t-276*t+9652,
                     111*t*t-1296*t+9652, 111*t*t+1296*t+9652]
    for coefs in ((333,276,9652), (333,-276,9652),
                  (111,-1296,9652), (111,1296,9652)):
        a,b,c=coefs
        assert b*b<4*a*c
    lengths = ((3,-194), (3,194), (-9,-86),(-9,86))
    assert all(a*d!=b*c for (a,b),(c,d) in combinations(lengths,2))

    tested = 0
    for ii in combinations(range(4),2):
        for jj in combinations(range(4),2):
            ii2 = tuple(i for i in range(4) if i not in ii)
            jj2 = tuple(j for j in range(4) if j not in jj)
            for ib in permutations(jj2):
                for ja in permutations(ii2):
                    cert = [False,False,False]
                    for t in range(4):
                        a,b=roots(t)
                        z=tuple(a[i] for i in ii)+tuple(b[j] for j in jj)
                        w=tuple(b[j] for j in ib)+tuple(a[i] for i in ja)
                        assert level(z)==level(w)
                        for k,y in enumerate((level(z),tangent(z,w),tangent(w,z))):
                            cert[k] |= y!=0
                    assert all(cert)
                    tested += 1
    assert tested == 144
    print("144 nonzero symbolic level/tangent/tangent alignments PASS")


def sample(p):
    assert p%3==2 and all(p%d for d in range(2,isqrt(p)+1))
    t = p*(p**4+1)
    a,b=roots(t)
    all_roots=a+b
    assert min(all_roots)>0 and len(set(all_roots))==8
    assert len({x%p for x in all_roots})==8 and all(x%p for x in all_roots)
    lengths=[x-y for x,y in zip(a,b)]
    norm = [x*x+x*y+y*y for x,y in zip(a,b)]
    v=[x**3-y**3 for x,y in zip(a,b)]
    assert len(set(map(abs,lengths)))==4 and all(h%p for h in lengths)
    assert sum(lengths)%p==0 and sum(lengths)%(p*p)!=0
    assert len(set(norm))==4 and {q%p for q in norm}=={9652%p}
    tri = [{x%p,y%p,(-x-y)%p} for x,y in zip(a,b)]
    assert len(set().union(*tri))==12 and sum(v)==0
    print(f"p={p} T={t} four disjoint norm triangles; max pair-value gcd "
          f"{max(gcd(x,y) for x,y in combinations(v,2))} PASS")


if __name__ == "__main__":
    polynomial_checks()
    for p in (1013, 2003, 10007):
        sample(p)
