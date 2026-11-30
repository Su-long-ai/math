"""Exact finite certificate for the two-parameter fixed crossed-norm grid."""

from itertools import combinations
from math import gcd, isqrt

GAPS = (-640, -603, -270, -397)
ORIENTATIONS = (1, -1, 1, -1)
P, Q1, Q2 = 1013, 101, 107


def crt(rows):
    a, modulus = 0, 1
    for q, r in rows:
        assert gcd(modulus, q) == 1
        a += modulus * ((r-a) * pow(modulus, -1, q) % q)
        modulus *= q
    return a, modulus


def first_at_least(a, mod, lower):
    return lower + ((a-lower) % mod)


def conic(u, v):
    a = 603*u*u + 397*v*v
    b = 12663*u + 79797*v
    return (156*a, 21*a - 2*b*u, 52*a, 201*a - 2*b*v), b


def true_chords(g, ss):
    fields = []
    for e, z in zip(GAPS, ss):
        h = g*e
        assert (z+h) % 2 == 0
        x, y = (z+h)//2, (z-h)//2
        c, v = x*x+x*y+y*y, x**3-y**3
        assert 4*c == h*h + 3*z*z and v == h*c
        fields.append((x,y,h,c,v))
    return fields


def sign_injective(A, p):
    b = [x % p for x in A]
    return 0 not in b and len({min(x,p-x) for x in b}) == len(b)


def resultant(e, f):
    x, y, h, _, _ = e
    a, b, k, _, _ = f
    val = (x-y)*(x-a)*(b-y)*(b-a)
    assert 4*val == h*k*((a+b-x-y)**2-(h-k)**2)
    return val


def monomial_rank(points, degree, prime=1000000007):
    powers = [(a,b) for a in range(degree+1) for b in range(degree+1-a)]
    pivots = {}
    for x,y in points:
        row = [pow(x,a,prime)*pow(y,b,prime) % prime for a,b in powers]
        for col in range(len(row)):
            if row[col] == 0:
                continue
            if col not in pivots:
                inv = pow(row[col],-1,prime)
                pivots[col] = [k*inv % prime for k in row]
                break
            m = row[col]
            row = [(v-m*w) % prime for v,w in zip(row,pivots[col])]
        if len(pivots) == len(powers):
            return len(pivots)
    return len(pivots)


def main():
    assert all(all(p % d for d in range(2,isqrt(p)+1)) for p in (P,Q1,Q2))
    iota = next(x for x in range(P) if (x*x+1) % P == 0)
    G0, Gstep = crt(((2,0),(7,1),(P,iota*385920*pow(2280125,-1,P)),
                    (Q1,45),(Q2,101)))
    u0, step = crt(((2,0),(7,0),(Q1,397),(Q2,397)))
    v0, step2 = crt(((2,0),(7,1),(Q1,-63),(Q2,-63)))
    assert step == step2
    X = (30*step)**4
    g = first_at_least(G0,Gstep,X)
    while (2280125**2*g*g+385920**2) % (P*P) == 0:
        g += Gstep
    assert X <= g <= 2*X
    sqrtX = isqrt(X)
    U0 = first_at_least(u0,step,397*sqrtX)
    V0 = first_at_least(v0,step,-63*sqrtX)
    norms, pairs, used = set(), [], set()
    for u in range(U0,U0+25*step,step):
        for v in range(V0,V0+25*step,step):
            S, B = conic(u,v)
            if B == 0:
                continue
            assert 603*S[1]**2+397*S[3]**2 == 670*S[0]**2
            assert 3*S[2] == S[0]
            rows = true_chords(g,S)
            a = tuple(e[0] if s == 1 else e[1] for e,s in zip(rows,ORIENTATIONS))
            b = tuple(e[1] if s == 1 else e[0] for e,s in zip(rows,ORIENTATIONS))
            roots = a+b
            assert min(roots) > 0 and len(set(roots)) == 8
            assert sum(t**3 for t in a) == sum(t**3 for t in b)
            assert sum(a)-sum(b) == 90*g
            assert sum(t**3 for t in a[:3]) % 7 == 2
            assert all({x**j+y**j for x,y in combinations(a,2)}.isdisjoint(
                       {x**j+y**j for x,y in combinations(b,2)}) for j in (1,2))
            assert a not in used
            used.add(a)
            _,_,L,C1,V1 = rows[0]
            _,_,H,C2,V2 = rows[1]
            _,_,_,Cs,Vs = rows[2]
            _,_,_,C4,V4 = rows[3]
            d, D = V1-V2, V1+Vs
            assert d == V4-Vs and D == V2+V4
            U, W = D-H*(C1+Cs), L*H
            N = U*U+W*W
            assert U == 2280125*g**3 and W == 385920*g*g
            assert (U-iota*W) % P == 0 and N % (P*P) != 0
            norms.add((U,W,N))
            assert (C1-C2) % Q1 == (C4-Cs) % Q2 == 0
            assert (C1-C2) % Q2 and (C4-Cs) % Q1
            assert d % Q1 and d % Q2 and D % Q1 and D % Q2
            assert sign_injective(roots,Q1) and sign_injective(roots,Q2)
            if (not D % P or not sign_injective(roots,P)
                or (C1-C2) % Q1**2 == 0 or (C4-Cs) % Q2**2 == 0):
                continue
            R, Rprime = resultant(*rows[:2]), resultant(*rows[2:])
            assert R and Rprime and R != Rprime
            pairs.append((R,Rprime))
    assert len(norms) == 1 and len(pairs) >= 450
    assert len(set(pairs)) >= 450
    rank = monomial_rank(pairs,4)
    assert rank == 15
    print("verified", len(pairs), "actual CRT tuples at one crossed norm;",
          "degree-four monomial rank",rank)


if __name__ == "__main__":
    main()
