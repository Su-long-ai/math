"""Exact arithmetic regressions for the Lang implication. Not a test of Lang."""
from collections import Counter, defaultdict
from itertools import combinations, product


def score(f, x):
    a, b, c, e = f
    return ((a*x+b)*x+c)*x+e


def Fh(f, z, u):
    a, b, c, e = f
    return sum(a*x**3+b*u*x**2+c*u**2*x+e*u**3 for x in z)


def S(f, j, z, w, N):
    return Fh(f, z, w**j)-N*w**(3*j)


def columns(d):
    p = 17
    assert 3*d-2 < p
    return [(1, p*h, (p*h)**2) for h in range(1, 3*d-1)]


def L(d, u):
    cols = columns(d)
    assert len(cols) == len(u)
    return tuple(sum(b[i]*x**d for b, x in zip(cols, u)) for i in range(3))


def charts(f):
    # Identity of ordinary strict transforms, incl. the last smooth w-chart.
    checks = 0
    for d in range(2, 6):
        B = columns(d)
        a = f[0]
        assert a % 17 != 0
        assert all(Fh(f, b, 0) % 17 for b in B)
        for (_, x, _), (_, y, _), (_, z, _) in combinations(B, 3):
            assert (y-x)*(z-x)*(z-y)
        for (_, x, _), (_, y, _) in combinations(B, 2):
            # z3=(x+y)z2-xy z1. Binary cubic discriminant mod 17.
            s, q = x+y, x*y
            A, B1, C, D = a*(1-q**3), 3*a*q*q*s, -3*a*q*s*s, a*(1+s**3)
            disc = B1*B1*C*C-4*A*C**3-4*B1**3*D-27*A*A*D*D+18*A*B1*C*D
            assert disc % 17 == (-27*a**4) % 17 != 0
        u = tuple((i % 5)-2 for i in range(3*d-2))
        v = (7, -3, 9)
        x = tuple(a0+b0 for a0, b0 in zip(L(d, u), v))
        N = sum(score(f, t) for t in x)
        for w in (-3, -1, 0, 1, 2):
            z = tuple(xx*w**d for xx in x)
            assert z == tuple(a0+b0*w**d for a0, b0 in zip(L(d, [w*t for t in u]), v))
            assert S(f, d, z, w, N) == 0
            for Z in product(range(-2, 3), repeat=3):
                for j in range(1, d+1):
                    left = S(f, j, [w*t for t in Z], w, N)
                    assert left == w**3*S(f, j-1, Z, w, N)
                    # On a z_i chart with one Z_i=1, divide by radial^3.
                    if 1 in Z:
                        for radial in (-2, 0, 3):
                            zz = [radial*t for t in Z]
                            arg = radial**(j-1)*w**j
                            assert S(f, j, zz, radial*w, N) == (
                                radial**3*(Fh(f, Z, arg)-N*arg**3))
                    checks += 1
    return checks


def convolution(P, Q):
    R = Counter()
    for x, m in P.items():
        for y, n in Q.items():
            R[x+y] += m*n
    return R


def energy(P):
    return sum(m*m for m in P.values())


def count(f, A):
    n = len(A)
    a, b, c, e = f
    k = 9*a*c-3*b*b
    E = 27*a*a*e-9*a*b*c+2*b**3
    values = {x: score(f, x) for x in A}
    one = Counter(values.values())
    pair = convolution(one, one)
    marked = defaultdict(set)
    zero = set()
    for x, y in product(A, repeat=2):
        X, Y = 3*a*x+b, 3*a*y+b
        assert X**3+k*X+E == 27*a*a*values[x]
        R = values[x]+values[y]
        V = 27*a*a*R-2*E
        s = X+Y
        assert s*(X*X-X*Y+Y*Y+k) == V
        if V:
            assert V % s == 0 and 3*X*Y == s*s+k-V//s
            marked[V, s].add((x, y))
        else:
            if not s:
                assert 3*a*(x+y) == -2*b
                zero.add("line")
            else:
                assert X*X+Y*Y <= -2*k
                zero.add("bounded")
    assert all(len(bucket) <= 2 for bucket in marked.values())
    triple = convolution(pair, one)
    quad = convolution(pair, pair)
    T6, T8 = energy(triple), energy(quad)
    assert sum(triple.values()) == n**3 and sum(quad.values()) == n**4
    assert max(triple.values()) <= n*max(pair.values())
    assert T8 <= n*n*T6 and n**8 <= len(quad)*T8
    # Toy fixed H=(x-y)(F(x,y,z)-N0); not the ineffective H of the lemma.
    # This tests splitting at once across all levels, including a whole bad level.
    N0 = max(triple, key=triple.get)
    bad = Counter()
    for x, y, z in product(A, repeat=3):
        N = values[x]+values[y]+values[z]
        if (x-y)*(N-N0) == 0:
            bad[N] += 1
    good = triple-bad
    assert bad[N0] == triple[N0] and sum(bad.values()) <= 4*n**2
    assert sum(good[N]*r+bad[N]*r for N, r in triple.items()) == T6
    assert T6 <= max(good.values(), default=0)*n**3 + sum(bad.values())*max(triple.values())
    return T6, T8, zero


def translates(f):
    # A mock complement polynomial g(v,u)=F(v+L(u))-N0+u1(v1+L1(u)-1).
    # Its fixed nonconstant coefficient H=x1-1 is only for testing the grid step.
    d, Q, N0 = 2, 3, 19
    D = 3*d-2
    good = Counter()
    addresses = set()
    for x in product(range(1, Q*Q+1, 2), repeat=3):
        if x[0] == 1:
            continue
        N = sum(score(f, z) for z in x)
        for u in product(range(1, Q+1), repeat=D):
            B = L(d, u)
            v = tuple(X-b for X, b in zip(x, B))
            z = tuple(a+b for a, b in zip(v, B))
            g = Fh(f, z, 1)-N0+u[0]*(z[0]-1)
            assert g == N-N0+u[0]*(x[0]-1)
            if g:
                assert (v, u) not in addresses
                addresses.add((v, u))
                good[x] += 1
        assert good[x] >= Q**D-Q**(D-1)
    assert len(addresses) == sum(good.values())
    return len(addresses)


def main():
    cases = [(1, 0, 0, 0), (2, -7, -4, 3), (-2, 5, -11, 13),
             (1, -15, 72, -110), (1, -15, 75, -125), (1, -6, 11, -6)]
    assert [score(cases[-1], x) for x in (1, 2, 3)] == [0, 0, 0]
    sparse = [1, 2, 3, 4, 5, 6, 7, 8, 9, 14, 23, 33, 64, 93, 117, 139, 201]
    z = set()
    checks = 0
    for f in cases:
        checks += charts(f)
        t6, t8, zeros = count(f, sparse)
        z.update(zeros)
        print("sparse", f, "T6", t6, "T8", t8, "zero", sorted(zeros))
    assert z == {"bounded", "line"}
    addresses = translates(cases[1])
    # Genuine fifth-scale examples: M=n^2, all roots multiples of n.
    # The sum of four pure cubes has <=4n^3 possible values after common division.
    for n in (7, 13, 23, 41):
        t6, t8, _ = count(cases[0], [n*i for i in range(1, n+1)])
        dense = count(cases[0], list(range(1, n+1)))
        assert (t6, t8) == dense[:2] and 4*t8 >= n**5
        print("fifth", n, "T6", t6, "T8", t8)
    print("PASS finite identities only", checks, "w-charts", addresses,
          "toy grid pairs; no test of Lang or the uniformity theorem")


if __name__ == "__main__":
    main()
