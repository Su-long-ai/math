"""Finite checks for centred chord counts and fully adaptive long bands."""
from cmath import exp, pi
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import gcd


def phase(t):
    return exp(2j*pi*(t % 1))


def check_chords(a, b, c, e):
    def f(x):
        return a*x**3+b*x*x+c*x+e

    roots = range(-23, 24)
    ds = []
    for x, y in product(roots, repeat=2):
        h = x-y
        quad = a*(x*x+x*y+y*y)+b*(x+y)+c
        assert f(x)-f(y) == h*quad
        s, t = 3*a*x+b, 3*a*y+b
        assert s*s+s*t+t*t == 9*a*quad-9*a*c+3*b*b
        if h*quad:
            ds.append((x, y, h, quad))
    tests = 0
    for q in (1, 2, 3, 4, 8, 12, 18, 27, 32, 49, 64, 72, 105, 343):
        for u in (1, 2, 8, 19, 64, 729, 2048):
            groups = defaultdict(list)
            expected = 0
            for x, y, h, quad in ds:
                if h*quad % q or abs(h*quad) > q*u:
                    continue
                expected += 1
                q1 = gcd(q, h)
                q2 = q//q1
                assert not quad % q2
                assert 0 < abs(h)//q1 <= q2*u/abs(quad)+1e-12
                sh = max(abs(x), abs(y)).bit_length()
                groups[sh, q2].append((h, quad))
            count = 0
            for key, pairs in groups.items():
                by_h = Counter(h for h, _ in pairs)
                by_quad = Counter(s for _, s in pairs)
                count += len(pairs)
                assert len(pairs) <= min(len(z)*max(z.values())
                                         for z in (by_h, by_quad))
                tests += 1
            assert count == expected
    print("centred shell/split tests", (a,b,c,e), tests)


def calibration(x, f, stock):
    pairs = Counter(f(a)+f(b) for a, b in product(x,repeat=2))
    sums = Counter()
    for i, ni in pairs.items():
        for j, nj in pairs.items():
            sums[i+j] += ni*nj
    assert sum(k*k for k in sums.values()) == stock
    print("true fifth-scale T8", len(x), stock)


def main():
    for coeffs in ((1,0,0,0), (2,-5,4,9), (-3,7,19,2)):
        check_chords(*coeffs)
    for m in (1,3,6,7):
        for r in (2,5,9):
            assert sum(0 < abs(x**3-y**3) <= m**3*r**3
                       and (x**3-y**3) % m**3 == 0
                       for x,y in product(range(m,m*(r+1),m),repeat=2)) == r*(r-1)

    calibration(range(1,15), lambda x: x**3, 1000514)
    calibration((1,2,3,5,7,8,10,13,14), lambda x: 2*x**3-5*x*x+4*x, 111545)
    xs = tuple(range(-2,4))
    f = lambda t: t**3-t
    vals = [f(x) for x in xs]
    width = max(vals)-min(vals)
    k = 199
    d = k*11
    assert k > 2*width
    weights = [phase((x*x+3*x)/13)*(1-(x % 3)/5) for x in xs]
    origin = [sum(w*phase(v*i/d) for w,v in zip(weights,vals)) for i in range(d)]
    gaps = list({a-b for a,b in product(vals,repeat=2) if a!=b})
    count = ratio_cases = 0
    for s in range(1,d):
        if d//gcd(d,s) < k:
            continue
        near = []
        for z in gaps:
            r = (s*z+d//2) % d-d//2
            if abs(r)*k <= d:
                near.append((z, (s*z-r)//d))
        if near:
            ratio_cases += 1
            ratios = {Fraction(j,z) for z,j in near}
            assert len(ratios) == 1
            q = next(iter(ratios)).denominator
            assert all(z % q == 0 and abs(z)//q*k*gcd(s,d) <= d for z,j in near)
        bins = Counter((v*s % d)*k//d for v in vals)
        sq = sum(c*c for c in bins.values())
        total = sum(abs(origin[(23+s*j) % d])**2 for j in range(k))/k
        assert total <= 32*sq+1e-8
        count += 1
    assert ratio_cases and count > 1000
    print("adaptive distinct strides", count, "nonempty ratio tests", ratio_cases)

    # Exact common grid integral for true complex weights and a non-grid lag.
    shift = 0.097130251
    lag = 0.173937213
    w2 = [w*phase(lag*v) for w,v in zip(weights,vals)]
    def pair(w):
        a = Counter()
        for i,j in product(range(len(xs)),repeat=2):
            a[vals[i]+vals[j]] += w[i]*w[j]
        return a
    c1, c2 = pair(weights), pair(w2)
    c4 = Counter()
    for x, a in c1.items():
        for y, b in c2.items():
            c4[x+y] += a*b
    exact = sum(abs(v)**2 for v in c4.values())
    val = 0
    for j in range(d):
        z = shift+j/d
        val += abs(sum(w*phase(v*z) for w,v in zip(weights,vals)))**4 * \
               abs(sum(w*phase(v*z) for w,v in zip(w2,vals)))**4
    assert abs(val/d-exact) <= 1e-7*exact
    print("weighted true-grid identity", round(exact,8))
    print("adaptive long-band checks passed")


if __name__ == "__main__":
    main()
