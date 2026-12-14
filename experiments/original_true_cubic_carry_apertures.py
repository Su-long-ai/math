"""Finite true-score checks, not a numerical proof of the asymptotics."""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import product
from math import isqrt, prod


def pair_stock(vals):
    pairs = Counter(x+y for x in vals for y in vals)
    c = Counter()
    for x, u in pairs.items():
        for y, v in pairs.items():
            c[x-y] += u*v
    return c


def fifth_scale():
    # Members of the consecutive dyadic shell family: lower by range,
    # upper asymptotically by the common-pitch theorem, not by this test.
    for n in (12, 24, 36):
        vals = [x**3 for x in range(n, 2*n)]
        c = pair_stock(vals)
        T = sum(v*v for v in c.values())
        pairs = Counter(x+y for x in vals for y in vals)
        sums = Counter()
        for x, a in pairs.items():
            for y, b in pairs.items():
                sums[x+y] += a*b
        assert T == sum(v*v for v in sums.values())
        assert T * (4*(max(vals)-min(vals))+1) >= n**8
        print("PASS true consecutive shell", n, T, n**5)


def coefficient(c, p, half):
    # Angular product of the two fourth powers; second one averaged
    # on the p-grid after the actual displacement half/2.
    marked = {u: v*(-1 if half and u % 2 else 1)
              for u, v in c.items() if u % p == 0}

    @lru_cache(None)
    def coeff(z):
        return sum(v*c.get(z-u, 0) for u, v in marked.items())

    return coeff


def difference(P, x, hs):
    return sum((-1)**(len(hs)-sum(bits))*P(x+sum(h*b for h, b in zip(hs, bits)))
               for bits in product((0, 1), repeat=len(hs)))


def gram(c, pc, half):
    Q = 3
    zmax = 2*max(c)
    coeff = coefficient(c, pc, half)
    true = coeff(0)
    assert true > 0
    count = 0
    for deg in (2, 3, 4):
        for mode in (0, 1):
            # Shifted polynomial Gram with a lower-order term.
            all_counts = Counter()
            for m in range(1, 4):
                P = lambda x: m*x**deg + mode*x**(deg-1)
                old = sum(abs(coeff(17*mode+P(x))) for x in range(Q, 2*Q+1))
                for depth in range(1, deg):
                    tot = 0
                    seen = defaultdict(set)
                    zero = 0
                    for hs in product(range(-Q, Q+1), repeat=depth):
                        for x in range(Q, 2*Q+1):
                            if x + sum(min(h, 0) for h in hs) < Q:
                                continue
                            if x + sum(max(h, 0) for h in hs) > 2*Q:
                                continue
                            z = difference(P, x, hs)
                            assert (z == 0) == (0 in hs)
                            if z:
                                assert z % prod(hs) == 0
                                if not mode:
                                    assert z % (prod(hs)*m) == 0
                                seen[z, hs].add(x)
                                all_counts[depth, z] += 1
                            else:
                                zero += 1
                            if deg == 3 and depth == 2 and not mode:
                                h, k = hs
                                assert z == 3*m*h*k*(2*x+h+k)
                            tot += abs(coeff(z))
                            count += 1
                    assert max(map(len, seen.values())) <= deg-depth
                    assert zero <= depth*(Q+1)*(2*Q+1)**(depth-1)
                    # Exact normalized Gram inequality at this level.
                    assert old**2 <= (2*Q+1)**(depth-1)*tot*true
                    old = tot
            assert all_counts
    assert coeff(zmax+1) == 0
    print("PASS Gram corners", pc, half, count, true)


def exact_root(order):
    def prime(v):
        return v > 1 and all(v % t != 0 for t in range(2, isqrt(v)+1))
    mod = next(k*order+1 for k in range(1, 1000) if prime(k*order+1))
    factors = [d for d in range(2, order+1) if order % d == 0 and prime(d)]
    for t in range(2, mod):
        z = pow(t, (mod-1)//order, mod)
        if all(pow(z, order//d, mod) != 1 for d in factors):
            assert pow(z, order, mod) == 1
            return mod, z
    raise ValueError("no root")


def actual_prefixes(vals, c):
    q, a, p = 5, 3, 3
    N = q**a
    order = 4*p*N
    mod, zeta = exact_root(order)
    e = lambda v: pow(zeta, v % order, mod)

    @lru_cache(None)
    def G(v):
        return (sum(e(v*x) for x in vals)*sum(e(-v*x) for x in vals))**2 % mod

    coeff = coefficient(c, p, True)
    # Nonzero alias control, not a claim that all other terms disappear.
    assert any(coeff(t) for t in range(N, 2*max(c)+1, N))
    total = 0
    for offset in (0, 1, 3):
        def marked(k):
            v = p*(4*k+offset)
            return G(v)*sum(G(v+order//2+i*order//p) for i in range(p))*pow(p, -1, mod)
        for j in range(a):
            step = q**j
            inner = N//step
            for k0 in range(step):
                lhs = sum(marked(k) for k in range(k0, N, step))*pow(inner, -1, mod)
                v = p*(4*k0+offset)
                bound = 2*max(c)//inner
                rhs = sum(coeff(t*inner)*e(v*t*inner) for t in range(-bound, bound+1))
                assert (lhs-rhs) % mod == 0
                total += 1
    print("PASS exact translated marked prefixes", total, mod)


def linked_rows(X, f, abc):
    a, b, c = abc
    count = 0
    for q in (5, 7, 11):
        for d in (2, 3):
            for k in range(q**d):
                for x in X:
                    y, r = divmod(x, q)
                    v = (4*k+1)*(f(x)-f(r))
                    A, D = 3*a*r+b, 3*a*r*r+2*b*r+c
                    rhs = (4*k+1)*D*y*q
                    if d == 3:
                        rhs += (4*k+1)*A*y*y*q*q + a*y**3*q**3
                    else:
                        rhs += A*y*y*q*q + a*y**3*q**3
                    assert (v-rhs) % (4*q**d) == 0
                    count += 1
    print("PASS linked row phases", count)


if __name__ == "__main__":
    fifth_scale()
    for X, params in [(list(range(9, 17)), (1, 0, 0)),
                      ([11, 12, 13, 15, 17, 19, 21], (2, -3, 5))]:
        a, b, c = params
        f = lambda x: a*x**3+b*x*x+c*x+7
        values = [f(x) for x in X]
        stock = pair_stock(values)
        assert sum(stock.values()) == len(X)**4
        for p, half in ((1, False), (3, False), (3, True)):
            gram(stock, p, half)
        actual_prefixes(values, stock)
        linked_rows(X, f, params)
