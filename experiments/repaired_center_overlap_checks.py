"""Exact checks for two actual center denominators sharing a primitive pole."""

from fractions import Fraction
from itertools import combinations, product
from math import gcd

from primitive_transverse_cubic_family import (
    add, coprime, ev, mul, primes_to, resultant, total,
)

S = (2,16,9,15)
H = (344,422,-83,-449)
D = 1281
SIG = (1,1,-1,-1)
X = tuple((2*e*h, D*s+e*h) for s,h in zip(S,H) for e in (1,-1))
X2 = tuple(mul(x,x) for x in X)
X3 = tuple(mul(x,y) for x,y in zip(X,X2))
LEFT, RIGHT = tuple(range(4)), tuple(range(4,8))
INNER = (0,1,4,6)
OUTER = (2,3,5,7)
T0 = Fraction(1,10)
W = (-1,10)


def gamma_polynomials(a,b,c,e):
    u,v = add(X[a],X[c],-1), add(X[b],X[e],-1)
    P,Q = add(X[a],X[c]),add(X[b],X[e])
    return add(mul(u,mul(P,P)),mul(v,mul(Q,Q))),mul(u,v)


G1 = gamma_polynomials(0,1,4,6)
G2 = gamma_polynomials(0,1,6,4)


def fixed_bounds():
    assert sum(e*s**3 for e,s in zip(SIG,S)) == 0
    assert sum(e*s*h*h for e,s,h in zip(SIG,S,H)) == 0
    assert add(total(X3[:4]), total(X3[4:]), -1) == ()
    assert add(total(X[:4]), total(X[4:]), -1) == (0,-15372)
    assert len({f[-1] for f in X}) == 8 and min(f[-1] for f in X) > 0
    for ps in (X,X2,X3):
        assert {ps[i][-1]+ps[j][-1] for i,j in combinations(LEFT,2)}.isdisjoint(
               {ps[i][-1]+ps[j][-1] for i,j in combinations(RIGHT,2)})
    seed = [ev(x,T0) for x in X]
    assert {i for i,v in enumerate(seed) if v == Fraction(4893,5)} == {0,4,6}
    assert len(set(seed)) == 6
    assert ev(X[1],T0) == Fraction(-2331,5)
    u1, v1 = add(X[0],X[4],-1),add(X[1],X[6],-1)
    u2, v2 = add(X[0],X[6],-1),add(X[1],X[4],-1)
    assert u1 == tuple(-854*z for z in W)
    assert u2 == tuple(-1586*z for z in W)
    assert v1 == (210,-16548) and v2 == (-522,-9228)
    assert coprime(v1,v2)
    for a,b in (G1,G2):
        assert coprime(a,b) and ev(a,T0) != 0 and ev(b,T0) == 0
    edges = {(i,j): add(X3[i],X3[j],-1) for i,j in product(LEFT,RIGHT)}
    bounds = []
    for (e,f),(g,h) in combinations(edges.items(),2):
        if len(set(e+g)) != 4:
            continue
        assert coprime(f,h)
        c = abs(resultant(f,h))
        assert c
        bounds.append((e,g,c))
    assert len(bounds) == 72
    return bounds


def checks_at(t, bounds):
    vals = tuple(ev(x,t) for x in X)
    assert min(vals) > 0 and len(set(vals)) == 8
    assert sum(x**3 for x in vals[:4]) == sum(x**3 for x in vals[4:])
    assert sum(vals[:4])-sum(vals[4:]) == -15372*t
    assert sum(x**3 for x in vals[:3]) % 13 == 9
    assert 9 not in {x**3 % 13 for x in range(13)}
    for k in (1,2,3):
        assert {vals[i]**k+vals[j]**k for i,j in combinations(LEFT,2)}.isdisjoint(
               {vals[i]**k+vals[j]**k for i,j in combinations(RIGHT,2)})
    for (a,b),(c,e),r in bounds:
        assert r % gcd(vals[a]**3-vals[b]**3, vals[c]**3-vals[e]**3) == 0
    a,b,c,e = (vals[j] for j in INNER)
    d = a**3+b**3-c**3-e**3
    assert d and d == -sum(vals[j]**3*(1 if j in LEFT else -1) for j in OUTER)
    s = a+b-c-e
    w = (a,b,-c,-e)
    quotients = []
    for (i,j),(k,l) in (((0,2),(1,3)),((0,3),(1,2)),((0,1),(2,3))):
        u,v = w[i]+w[j],w[k]+w[l]
        U,V = w[i]-w[j],w[k]-w[l]
        X0 = u-v
        Gamma = Fraction(U*U,v) + Fraction(V*V,u)
        assert (Gamma-s)*(s*s-X0*X0) == Fraction(4*(4*d-s**3),3)
        quotients.append(Gamma)
    for Gamma,(P,Q) in zip(quotients,(G1,G2)):
        assert Gamma == Fraction(ev(P,t),ev(Q,t))
        assert abs(resultant(P,Q)) % gcd(ev(P,t),ev(Q,t)) == 0
    return quotients


def main():
    bounds = fixed_bounds()
    for j in range(100,164):
        checks_at(13*j+1,bounds)
    prime_rows = 0
    for p in primes_to(1000000):
        if p % 1820 != 269 or p < 5000:
            continue
        t = (p+1)//10
        a,b,_ = checks_at(t,bounds)
        assert a.denominator % p == b.denominator % p == 0
        assert a.denominator % (p*p) and b.denominator % (p*p)
        w = a/b
        assert w.denominator % p
        r = w.numerator * pow(w.denominator,-1,p) % p
        assert r == 13*pow(7,-1,p) % p
        assert pow(r,(p-1)//2,p) == p-1
        prime_rows += 1
        if prime_rows == 24:
            break
    assert prime_rows == 24
    print("checked 72 disjoint score-resultant certificates, 64 general rows,",
          "24 common prime poles with nonsquare ratio")


if __name__ == "__main__":
    main()
