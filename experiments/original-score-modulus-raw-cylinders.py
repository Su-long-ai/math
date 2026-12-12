from collections import Counter, defaultdict
from math import prod


def eval_f(f, x):
    a, b, c, d = f
    return ((a*x+b)*x+c)*x+d


def v(p, x):
    x = abs(x)
    assert x
    m = 0
    while x % p == 0:
        x //= p
        m += 1
    return m


def ceil_div(n, d):
    return -((-n) // d)


def invariants(f, s):
    a, b, c, d = f
    d -= s
    return b*b-3*a*c, b*b*c*c - 4*a*c*c*c - 4*b*b*b*d - 27*a*a*d*d + 18*a*b*c*d


def precision(f, s, p, k):
    i, disc = invariants(f, s)
    terms = [0, ceil_div(k-v(p, f[0]), 3)]
    if i:
        terms += [ceil_div(2*k-v(p, 2*i), 4)]
    if disc:
        terms += [k-v(p, disc)//2]
    result = max(terms)
    assert 0 <= result <= k
    return result


def full_cylinders(roots, p, k, minimum):
    # The input contains representatives across the entire period p^k.
    pending = set(roots)
    out = []
    for j in range(minimum, k+1):
        q = p**j
        counts = Counter(x % q for x in pending)
        full = {r for r, count in counts.items() if count == p**(k-j)}
        if full:
            out.extend((r,q) for r in full)
            pending = {x for x in pending if x % q not in full}
    assert not pending
    return out


def exact_moment(scores):
    sums = Counter({0: 1})
    for _ in range(4):
        new = Counter()
        for t, weight in sums.items():
            for s in scores:
                new[t+s] += weight
        sums = new
    return sum(w*w for w in sums.values())


def main():
    fs = [(1, 0, 0, 0), (2, 6, 6, -8), (1, 3, 0, 0),
          (2, 1, -18, 7), (3, -12, 17, 110), (125, -50, 10, -20),
          (-54, 72, 60, -35), (1, 0, 10, -77), (45, -9, -4, 1)]
    prime_cases = cells = 0
    for f in fs:
        for p in (2, 3, 5, 7, 11, 13):
            m = 1
            k = 0
            while m*p <= 8100:
                k += 1
                m *= p
                groups = defaultdict(list)
                for x in range(m):
                    groups[eval_f(f, x) % m].append(x)
                for s, roots in groups.items():
                    # A noncanonical representative still yields a valid pitch.
                    for s0 in (s, s-m, s+2*m):
                        q = p**precision(f, s0, p, k)
                        assert len({x % q for x in roots}) <= 3, (f,p,k,s0,q)
                        if s0 == s:
                            cylinders = full_cylinders(roots, p, k, precision(f,s,p,k))
                            assert len(cylinders) <= 3, (f,p,k,s,cylinders)
                            for r,pitch in cylinders:
                                assert all((eval_f(f,r+pitch*h)-s) % m == 0
                                           for h in (-31,-1,0,1,3,7,20))
                                # The Newton coefficient identity proves integer polynomial.
                                levels = [eval_f(f,r+pitch*h)-s for h in range(4)]
                                for _ in range(4):
                                    assert levels[0] % m == 0
                                    levels = [y-x for x,y in zip(levels,levels[1:])]
                        cells += 1
                prime_cases += 1

    for f in fs:
        for fac in (((2, 6), (3, 2), (5, 1)), ((2, 3), (5, 3), (7, 2))):
            g = prod(p**k for p, k in fac)
            groups = defaultdict(list)
            for x in range(g):
                groups[eval_f(f, x) % g].append(x)
            for s in {eval_f(f, x) % g for x in range(0, g, max(1, g//74))}:
                q = prod(p**precision(f, s, p, k) for p, k in fac)
                assert g % q == 0
                roots = groups[s]
                residue_classes = {x % q for x in roots}
                assert len(residue_classes) <= 3**len(fac)
                subset = [x for x in roots if x % q == roots[0] % q][:7]
                r = subset[0] % q
                h = [(x-r)//q for x in subset]
                old_scores = [eval_f(f, x) for x in subset]
                a,b,c,d = f
                composed = (a*q**3, q*q*(3*a*r+b), q*(3*a*r*r+2*b*r+c), eval_f(f,r))
                new_scores = [eval_f(composed, z) for z in h]
                assert new_scores == old_scores
                assert exact_moment(new_scores) == exact_moment(old_scores)

    assert precision((1,0,0,0), 0, 7, 12) == 4
    assert precision((1,3,0,0), 0, 7, 12) == 6
    assert precision((3,1,1,0), 0, 3, 5) == 5
    print(f"checked {prime_cases} prime-power fixtures and {cells} actual residue fibers, composite CRT, and exact raw-moment transport")


if __name__ == "__main__":
    main()
