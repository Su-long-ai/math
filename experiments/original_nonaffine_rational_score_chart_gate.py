"""Finite tests of the arithmetic and mixed-difference steps in the chart gate."""
from collections import Counter
from itertools import product
from math import gcd, prod


def factors(n):
    p = 2
    while p * p <= n:
        e = 0
        while n % p == 0:
            n //= p
            e += 1
        if e:
            yield p, e
        p += 1
    if n != 1:
        yield n, 1


def horner(co, t):
    out = 0
    for c in reversed(co):
        out = out * t + c
    return out


def gauss_rows():
    seen = normalized_rows = 0
    fixtures = (
        ((1, 2, 1), 72), ((0, 0, 5), 144),
        ((4, 6, 9), 225), ((0, 1, 1), 343),
        ((0, 0, 0, 1), 675), ((-8, 0, 0, 1), 216),
        ((1, 4, 6, 4, 1), 625), ((0, 4, 1), 256),
    )
    for co, den in fixtures:
        assert gcd(den, *co) == 1
        d = len(co) - 1
        fac = list(factors(den))
        steps = [p**((e+d-1)//d) for p, e in fac]
        for (p,e), q in zip(fac, steps):
            rr = {t % q for t in range(p**e)
                  if horner(co, t) % p**e == 0}
            assert len(rr) <= d
            seen += p**e
        q = prod(steps)
        rr = {t % q for t in range(den) if horner(co, t) % den == 0}
        assert len(rr) <= d**len(fac)
        if d == 2:
            assert q*q % den == 0
            for r in rr:
                js = [j for j in range(den // q)
                      if horner(co, r+q*j) % den == 0]
                assert js
                a, b = co[2]*q*q, q*(co[1]+2*co[2]*r)
                c = horner(co, r)
                u = den // gcd(b, den)
                assert all((j-js[0]) % u == 0 for j in js)
                j0 = js[0]
                cc = (a*u*u, u*(2*a*j0+b), a*j0*j0+b*j0+c)
                assert all(v % den == 0 for v in cc)
                normalized_rows += 1
    return seen, normalized_rows


def rational_denominators():
    # (t^3+c)/(t²+1) has remainder c-t and integer resultant c²+1.
    checks = 0
    for c, t in product(range(-9, 10), range(-50, 51)):
        v, w = t**3+c, t*t+1
        if v % w == 0:
            assert (c*c+1) % w == 0
        checks += 1
    return checks


def mixed_steps():
    tested = 0
    for raw in ((1, 2), (-7, 5, 3), (11, -8, 5)):
        ro = lambda u: horner(raw, u)
        for f in ((2, 3, 0, 1), (3, -8, 2, -2)):
            g = lambda j: horner(f, ro(j))
            n = 15
            v = [g(i) for i in range(n)]
            ff = Counter(a-b for a in v for b in v)
            fft = Counter()
            for a, x in ff.items():
                for b, y in ff.items():
                    fft[a+b] += x*y
            rr = Counter()
            deg = 3*(len(raw)-1)
            for h, k in product(range(-n+1, n), repeat=2):
                fixed = Counter()
                for t in range(n):
                    if not all(0 <= s < n for s in (t+h, t+k, t+h+k)):
                        continue
                    z = g(t+h+k)-g(t+h)-g(t+k)+g(t)
                    if h*k:
                        assert z % (h*k) == 0
                    fixed[z] += 1
                    rr[z] += 1
                    tested += 1
                if h*k and fixed:
                    assert max(fixed.values()) <= deg-2
            # Cauchy and coefficient formula use precisely the real valid shifts.
            actual = sum(x*x for x in fft.values())
            assert actual <= (2*n-1) * sum(r*fft[-z] for z,r in rr.items())
            assert rr[0] <= (2+4*(deg-2))*n*n
    return tested


def conic_steps():
    cases = hits = 0
    # Definite, nonsquare indefinite, split indefinite, parabolic;
    # last fixture is in swapped coordinates for T=X².
    fixtures = (
        (1, 0, 1, 0, 0, -5), (1, 0, -2, 0, 0, -1),
        (1, 0, -1, 0, 0, -15), (1, 2, 1, 0, -1, 0),
        (1, 0, 0, 0, -1, 0), (-1, 0, 0, 0, 1, 0),
        (7, -9, 13, -21, 7, -1),
    )
    from fractions import Fraction
    for a,b,c,d,e,f in fixtures:
        delta = b*b - 4*a*c
        eta = 2*b*d - 4*a*e
        k0 = d*d - 4*a*f
        for x,t in product(range(-30, 31), repeat=2):
            v = a*x*x+b*x*t+c*t*t+d*x+e*t+f
            xi = 2*a*x+b*t+d
            assert xi*xi-delta*t*t-eta*t-k0 == 4*a*v
            if delta:
                uu, vv = 2*delta*t + eta, 2*xi
                kk = eta*eta - 4*delta*k0
                assert kk
                assert uu*uu-delta*vv*vv-kk == -16*a*delta*v
            elif not v:
                assert eta
                assert Fraction(xi*xi-k0, eta) == t
                assert Fraction(xi-b*t-d, 2*a) == x
            cases += 1
            hits += v == 0
    return cases, hits


if __name__ == "__main__":
    g, r = gauss_rows()
    c, h = conic_steps()
    print(f"{c} exact conic identities, {h} actual integer points")
    print(f"{g} valuation cases, {r} integral quadratic rows; "
          f"{rational_denominators()} exact resultant checks; "
          f"{mixed_steps()} valid mixed-difference tuples")
