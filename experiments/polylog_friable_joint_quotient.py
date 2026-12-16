"""Exact regressions for the joint quotient note, not an asymptotic proof."""
from collections import Counter, defaultdict
from fractions import Fraction as R
from itertools import combinations, product
from math import gcd

beta, beta0, gamma, slack, cap = map(R, (".7498", ".7496", ".334", ".0002", ".0003"))
assert beta - cap < beta0
third = R(1, 3)

# Each expression checked on these endpoints is affine in nu.
for nu in [R(".62"), R(".754")]:
    lam = 2 * beta0 - beta - (gamma + third) * nu
    chi = 1 - nu
    u = 2*lam - chi - 2*slack
    v = 2*(chi - lam) + 2*slack
    assert u > R(".245") and v < R(".090")
    assert 2*u - chi > R(".201") and nu + 2*u > R("1.201")
    assert cap + (gamma + third)*nu + chi/2 < R(".62647")
    assert (beta + (gamma + third)*nu + lam - slack)/2 < beta0
    assert (gamma + third)*nu + lam - slack < beta0
    if nu == R(".62"):
        assert u > R(".2909")
    else:
        assert lam - slack > chi  # in fact even the whole menu is paid here
    print("nu, lambda, u_min, v_max, gap_margin:", *(float(t) for t in (nu,lam,u,v,2*u-chi-1*R(".201"))))


def factor(n):
    out = Counter()
    p = 2
    while p*p <= n:
        while n % p == 0:
            n //= p
            out[p] += 1
        p += 1
    if n > 1:
        out[n] += 1
    return out


def split(k, threshold):
    q = 1
    for p, multiplicity in factor(abs(k)).items():
        if p > threshold and multiplicity == 1:
            q *= p
    j = abs(k) // q
    theta = R(k, q*q)
    assert gcd(q, j) == 1 and abs(theta.numerator) == j
    assert theta.denominator == q and k == theta.numerator*theta.denominator
    return q, j, theta


# First check actual signed nonzero gaps of primitive smooth pairs.
T, smooth_cut, rough_cut = 640, 7, 11
roots = [sign*n for n in range(1, T+1) if max(factor(n), default=1) <= smooth_cut
         for sign in (-1, 1)]
rows = Counter()
for x, y in combinations(roots, 2):
    if gcd(abs(x), abs(y)) != 1 or abs(x) == abs(y):
        continue
    h = x-y
    d = 1
    for p, mult in factor(abs(h)).items():
        if p <= smooth_cut:
            d *= p**mult
    rows[d, h] += 1

angles = defaultdict(Counter)
for (d,h), count in rows.items():
    k = h//d
    q,j,theta = split(k, rough_cut)
    assert gcd(q,d) == 1 and d*k == h
    if q > 1:
        angles[q.bit_length(),j.bit_length()][theta] += count
assert angles
print("primitive signed rows / quotient dyads:", len(rows),len(angles))


def check_relations(ang, s):
    """Test all modulo-one relations within this finite angle menu."""
    grouped = defaultdict(list)
    for a in product(ang,repeat=s):
        grouped[sum(a)%1].append(a)
    count = 0
    for tuples in grouped.values():
        for front in tuples:
            for back in tuples:
                support = Counter()
                for t in front+back:
                    f = factor(t.denominator)
                    assert all(v == 1 for v in f.values())
                    support.update(f)
                assert all(v >= 2 for v in support.values())
                count += 1
    # Distinct circular frequencies have the claimed rational spacing.
    keys = sorted(grouped)
    bound = max(t.denominator for t in ang)**(2*s)
    assert all((b-a)*bound >= 1 for a,b in zip(keys,keys[1:]+[keys[0]+1]))
    return count


# A genuine menu at these small heights; then a stress test with
# overlapping squarefree denominators and non-permutation identities.
bank = max(angles.values(),key=len)
assert len(bank) >= 5
print("genuine fourth-moment relations:", check_relations(sorted(bank)[:42], 2))
stress = [R(a,q) for q in [5*7, 5*11, 7*11, 5*7*11] for a in [1,-1,2,-2]]
assert all(split(t.numerator*t.denominator,3)[2] == t for t in stress)
print("stress sixth-moment relations:", check_relations(stress,3))
print("All checks passed.")
