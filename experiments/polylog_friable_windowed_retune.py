"""Exact finite one-gate moderate-field and crossed-carrier regression.

No data download and no numerical Fourier judgements.  Windows use genuine
old-smooth stocks at the frozen logarithmic cutoff; results are not exponents.
"""
from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import combinations
from math import gcd, isqrt, log, prod


def prime(q):
    return q > 1 and all(q % k for k in range(2, isqrt(q) + 1))


def future(p, height):
    return [q for q in range(p + 1, int(log(height) ** 1.5) + 1) if prime(q)]


def smooth(height, primes):
    values = [1]
    for q in primes:
        old = tuple(values)
        for a in old:
            v = a * q
            while v <= height:
                values.append(v)
                v *= q
    return sorted(values)


def radicals(n, primes):
    return prod(q for q in primes if n % q == 0)


def choose_primes(lo, number=1):
    result = []
    while len(result) < number:
        if prime(lo):
            result.append(lo)
        lo += 1
    return result


@lru_cache(maxsize=None)
def iv(a, p):
    return pow(a, -1, p)


def cross_lane(pairs_a, pairs_b, n):
    """Verify the literal reversed crossed-chord classification."""
    nontrivial = radial = horizontal = 0
    for (x, j), (xx, jj) in combinations(pairs_a[:55], 2):
        dx, da = xx - x, xx + n*jj - x - n*j
        if not dx or not da:
            continue
        nx = j*xx - jj*x
        for (b, k), (bb, kk) in combinations(pairs_b[:55], 2):
            db, dc = bb - b, bb + n*kk - b - n*k
            if not db or not dc:
                continue
            nb = k*bb - kk*b
            if nx*db != nb*dx or nx*db != nb*da or nx*dc != nb*dx:
                nontrivial += 1
                continue
            if nx == nb == 0:
                radial += 1
            else:
                assert j == jj == k == kk
                horizontal += 1
    return nontrivial, radial, horizontal


def decode(roots, tags, smalls, field, packed_field, window):
    """Exact moments say nothing about the protected middle coefficient."""
    aa, xx = roots
    aset = set(aa)
    n_min = min(tags)
    short_max = isqrt(n_min // 12)
    pairs = {}
    hbins = defaultdict(Counter)
    m_guard = smooth(short_max, smalls)
    old_count = old_distinct = 0
    cross_counts = [0, 0, 0]
    p = smalls[-1]

    @lru_cache(maxsize=None)
    def short(v):
        u = next(u for u in reversed(m_guard) if v % u == 0)
        assert u <= short_max
        return u

    future_primes = future(p,2*xx[-1])
    full = {}
    raw_off = Counter()
    sample_ratios = []
    scalar_raw = Counter()
    scalar_exacts = 0
    probe = prod(choose_primes(2*max(future_primes)+1,2))
    expected_zero = actual_zero = candidates = beyond_mixed = 0
    removed = lost_primes = 0
    for n in tags:
        assert 2*short_max**2 < n and all(n % q for q in smalls)
        old_pairs = [(b, j) for j in range(-xx[-1]//n, 1 + xx[-1]//n)
                     if j for b in aa if b + n*j in aset]
        mixed_pairs = [(x, j) for j in range(-xx[-1]//n, 1 + xx[-1]//n)
                       if j for x in xx if x + n*j in aset]
        expected_zero += sum((x+n*j in aset) for b, j in old_pairs for x in xx)
        old_count += len(old_pairs)
        if old_pairs:
            old_distinct += 1
        for i, count in enumerate(cross_lane(mixed_pairs, old_pairs, n)):
            cross_counts[i] += count
        tagold = {}
        for b, j in old_pairs:
            c = b+n*j
            g = gcd(b,c)
            assert abs(j) % g == 0
            z, ell = short(b//g), short(c//g)
            assert gcd(z,ell) == 1
            V, Z = b//z, c//ell
            assert V != Z
            assert tagold.setdefault((V,Z), (b,c)) == (b,c)
            for x in xx:
                assert x % p == 0 and (x//p) % p != 0
                u = short(x//p)
                D = x//u
                target = x+n*j
                for a in aa[bisect_left(aa,target-window):bisect_right(aa,target+window)]:
                    w = short(a)
                    Y = a//w
                    h = a-target
                    G = gcd(D,Y)
                    J = xx[-1]//n + 1
                    if h:
                        kx = Fraction(h*(a-x),x*a)
                        kb = Fraction(h*(c-b),b*c)
                        assert kx and kb
                        raw_off[kx,kb] += 1
                        Omega = Fraction(h,x*a*b*c)
                        scalar_raw[Omega] += 1
                        if len(sample_ratios) < 120:
                            sample_ratios.extend((kx,kb))
                            X,A,B,C = [iv(v,probe) for v in (x,a,b,c)]
                            assert (h*X*A*B*C-(X-A)*B*C-(C-B)*X*A)%probe == 0
                            assert Fraction(h,Omega) == x*a*b*c
                            scalar_exacts += 1
                            for r in (kx,kb,Omega):
                                num,den = r.numerator,r.denominator
                                assert gcd(probe,den) == 1
                                rr = (Fraction(num * iv(den,probe),probe)
                                      + Fraction(num * iv(probe,den),den)
                                      - Fraction(num,probe*den))
                                assert rr.denominator == 1
                    if G > J:
                        assert h
                        removed += 1
                        continue
                    assert D != Y and min(D,Y)//G > short_max
                    cofactors = D,Y,V,Z
                    assert all(0 < W < field for W in cofactors)
                    word = n,x,a,b,c
                    candidates += 1
                    beyond_mixed += (a-x)%n != 0
                    if h == 0:
                        assert (a-x) % n == 0
                        actual_zero += 1
                        continue
                    frac = Fraction(h,n*n)
                    d0 = n//radicals(frac.denominator, future_primes)
                    assert n % d0 == 0
                    lost_primes += d0 > 1
                    assert gcd(abs(h),n*n) % (d0*d0) == 0
                    # Independent exact recovery from the transmitted frequency key.
                    rev_n = radicals(frac.denominator, future_primes)*d0
                    rev_h = frac.numerator*rev_n**2//frac.denominator
                    assert (rev_n,rev_h) == (n,h)
                    raw = tuple(h*iv(W,field)%field for W in cofactors)
                    restored = tuple((h*iv(r,field))%field for r in raw)
                    assert restored == cofactors
                    br,cr = tagold[restored[2:]]
                    assert (br,cr) == (b,c)
                    assert w*Y-u*D == h+cr-br
                    key = frac, d0, raw
                    assert key not in full
                    full[key] = word
                    pv = (h*(iv(D,packed_field)-iv(Y,packed_field)) % packed_field,
                          h*(iv(V,packed_field)-iv(Z,packed_field)) % packed_field)
                    hbins[frac,d0][pv] += 1
        pairs[n] = len(old_pairs), len(mixed_pairs), len(tagold)

    assert actual_zero == expected_zero and old_distinct and beyond_mixed
    assert candidates == len(full)+actual_zero
    print("tag pair rows:",pairs)
    print("old pairs",old_count,"preserved zero",actual_zero,"off",len(full),
          "without mixed residue",beyond_mixed,"gcd-guard exclusion",removed,
          "complete lost-layer words",lost_primes)
    print("full prime",field,"packed smaller prime",packed_field,
          "packed collisions",sum(sum(v*v for v in cs.values()) for cs in hbins.values()),
          "largest packed fiber",max(v for cs in hbins.values() for v in cs.values()),
          "generic crossed nonzero/radial/horizontal",cross_counts)
    assert cross_counts[0] and sum(raw_off.values()) == len(full)+removed
    for r,r2 in combinations(sample_ratios,2):
        if r != r2:
            assert 8*window*(r-r2).denominator >= min(aa[0],xx[0])
    print("without domain guard or native phase",sum(raw_off.values()),
          "distinct pairs of genuine rational readings",len(raw_off),
          "sample rational checks",len(sample_ratios),
          "distinct scalar readings",len(scalar_raw),"cubic/exact product checks",scalar_exacts)
    return actual_zero, removed, lost_primes, cross_counts[2]


def test(height,p,tag_menus,window):
    smalls = [q for q in range(2,p+1) if prime(q)]
    stock = smooth(height,smalls[:-1])
    olds = [v for v in stock if height//2 < v <= height]
    marked = [p*v for v in stock if height//2 < p*v <= height]
    tags = [prod(qs) for qs in tag_menus]
    assert all(q in future(p,height) for qs in tag_menus for q in qs)
    field = choose_primes(height+1)[0]
    packed_field = choose_primes(max(window,p)+1)[0]
    print("actual frozen cutoff",int(log(height)**1.5),"T",height,"p",p,
          "old",len(olds),"one-new",len(marked),"short real window",window)
    return decode((olds,marked),tags,smalls,field,packed_field,window)


if __name__ == "__main__":
    a = test(2**17, 17, [(19,23),(19,23,29),(19,23,31),(19,29,31),(23,29,31)], 421)
    b = test(2**18, 19, [(23,29,31),(23,29,37),(23,31,37),(29,31,37)], 613)
    assert a[0]+b[0] > 50 and a[2]+b[2] > 0
    # Explicit genuine horizontal example at master frozen cutoff >= 11:
    # old roots 18,25,1,4,12,15 use only primes <7; new 7,14 use p=7 once.
    assert cross_lane([(7,1),(14,1)],[(1,1),(4,1)],11) == (0,0,1)
