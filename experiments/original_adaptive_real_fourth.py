"""Finite calibrations only; see checkpoints/original-adaptive-real-fourth.md."""
from cmath import exp, pi
from collections import Counter
from itertools import product
from math import ceil, gcd, prod


def e(t):
    return exp(2j*pi*(t % 1))


def factors(n):
    p = 2
    while p*p <= n:
        while not n % p:
            yield p
            n //= p
        p += 1
    if n > 1:
        yield n


def close(x, y, tol=1e-7):
    assert abs(x-y) <= tol*max(1, abs(x), abs(y)), (x, y)


def eighth(x, f):
    pairs = Counter(f(a)+f(b) for a, b in product(x, repeat=2))
    quads = Counter()
    for s, m in pairs.items():
        for t, k in pairs.items():
            quads[s+t] += m*k
    return sum(v*v for v in quads.values())


def check(x, f, a, r, d):
    assert gcd(r, d) == 1
    q = r*d
    m = max(map(abs, x))
    n = len(x)
    jmax = ceil(8*m/q)+1
    length = jmax*q
    w = {u: (1-(u % 3)/8)*e((5*u*u+3*u)/17) for u in x}
    diag = sum(abs(z)**2 for z in w.values())
    corr = Counter()
    for u, v in product(x, repeat=2):
        if u != v and (u-v) % q == 0:
            corr[(u-v)//q] += w[u]*w[v].conjugate()
    fac = Counter(factors(r))
    ok = [p for p, nu in fac.items() if nu == 1 and 6*a % p]
    bad = r//prod(ok)
    c4 = 3**len(ok)*bad
    c6 = 6**len(ok)*bad**2
    fourth = [0]*r
    sixth = [0]*r
    centered = large = cap = 0
    for j in range(jmax):
        u = Counter()
        for t in x:
            u[t % r, t % d] += w[t]*e(j*t/length)
        h = sum(abs(b)**2 for b in u.values())
        centered += (h-diag)**2
        cap = max(cap, h)
        if h > 2*n:
            large += h*h
        sum4 = sum6 = 0
        for al in range(r):
            for ga in range(r):
                vmax = 0
                for la in range(r):
                    partial = Counter()
                    for (t, v), z in u.items():
                        partial[v] += z*e((al*f(t)+la*t+ga*t*t)/r)
                    val = sum(abs(z) for z in partial.values())
                    # This is the supremum over arbitrary complex unit masks.
                    mask = {v: z.conjugate()/abs(z) if z else 1
                            for v, z in partial.items()}
                    close(val, sum(mask[v]*z for v, z in partial.items()))
                    assert val**2 <= q*h+1e-6
                    vmax = max(vmax, val)
                    if not ga:
                        sum4 += val**4
                        fourth[al] = max(fourth[al], val**4)
                    sum6 += val**6
                    sixth[al] = max(sixth[al], val**6)
                if al in (0, 1, r-1) and ga in (0, 1) and j < 5:
                    # Direct maximisation on the original uncompressed grid.
                    brute = 0
                    for b in range(q):
                        sums = Counter()
                        for t in x:
                            sums[t % d] += w[t]*e((j+b*jmax)*t/length
                                                  + (al*f(t)+ga*t*t)/r)
                        brute = max(brute, sum(abs(z) for z in sums.values()))
                    close(brute, vmax)
        assert sum4 <= c4*q**2*h**2+1e-5
        assert sum6 <= c6*q**3*h**3+1e-4
    close(centered, jmax*sum(abs(z)**2 for z in corr.values()))
    assert large <= 4*centered+1e-6
    assert sum(fourth) <= r*(2*q*n)**2+c4*q**2*large+1e-6
    assert sum(sixth) <= r*(2*q*n)**3+c6*q**3*large*cap+1e-6

    for al in range(1, r):
        s = r//gcd(al, r)
        bound = abs(6*a)*prod(k+1 for k in Counter(factors(s)).values())/s
        for la in range(r):
            z = sum(e(((al*f(t)+la*t) % r)/r) for t in range(r))/r
            if la % (r//s):
                close(z, 0)
            assert abs(z)**4 <= bound+1e-7
    if d > 2*m:
        # Joint mask may identify x; no subcritical restriction can be omitted.
        for val in fourth:
            close(val, sum(map(abs, w.values()))**4)
    print("profile", n, r, d, "off", len(corr),
          "grid4", round(sum(fourth)), "grid6", round(sum(sixth)))


def main():
    cases = [
        (range(1, 15), lambda t: t**3, 1, 1000514),
        ((1, 2, 3, 5, 7, 8, 10, 13, 14), lambda t: 2*t**3-5*t*t+4*t, 2, 111545),
        (tuple(range(-80, 83, 3)), lambda t: t**3+3*t*t+t, 1, None),
    ]
    for x, f, a, stock in cases:
        if stock:
            assert eighth(x, f) == stock
            print("actual calibration", len(x), stock, round(stock/len(x)**5, 5))
        for r, d in ((5, 1), (7, 2), (9, 1), (5, 6)):
            check(x, f, a, r, d)
    x, f, a, _ = cases[0]
    check(x, f, a, 35, 4)
    check(x, f, a, 5, 31)
    print("adaptive real fourth finite regressions passed")


if __name__ == "__main__":
    main()
