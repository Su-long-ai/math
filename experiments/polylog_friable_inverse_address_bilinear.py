#!/usr/bin/env python3
"""Finite physical ledgers and exact exponent checks, not an energy proof."""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd, lcm

PRIMES = (2, 3, 5, 7, 11, 13)


def smooths(limit):
    values = {1}
    for p in PRIMES:
        new = set()
        for entry in values:
            while entry <= limit:
                new.add(entry)
                entry *= p
        values = new
    return sorted(values)


def check_margins():
    r, v, eps = F(".400"), F(".399"), F(".0008")
    largest_gcd = F(".11")
    bad_savings = []
    for s in (F(0), largest_gcd):
        a = 2 * (v - s)
        c = (a - r) / 12 - eps
        t = 3 * c + F(".001")
        h = (r + t) / 2
        mark_product = a - r - t
        assert c >= F(".014033") and t > 3 * c
        assert 0 < h < min(r, v - s) and 0 < mark_product < r
        bad_savings.append((a - r - t) / 3 - 3 * c)
        assert s / 3 + (a - r) / 3 - c == (2 * v - r) / 4 + eps - s / 6
    assert min(bad_savings) > F(".0028")

    primitive_cap = (2 * v - r) / 4 + eps
    e_inv = 2 * v / 3 + primitive_cap
    assert e_inv == F(".3663")
    assert e_inv > max(2 * v / 3, v - largest_gcd / 3)
    omega_min = F(".24")
    linear_save = (omega_min + 4 * v / 3 - r - e_inv) / 4
    quadratic_fourth = max(r + 2 * v / 3, r / 2 + 4 * v / 3)
    quadratic_save = (omega_min + 4 * v / 3 - quadratic_fourth) / 4
    assert linear_save == F(".001425")
    assert quadratic_save == F(".01")

    beta, beta_prime, gamma = F(".7498"), F(".7496"), F(".334")
    joint_margins = []
    for nu in (F(".62"), F(".76")):
        for omega in (F(".24"), 1 - nu):
            delta, t, c = F(".04"), F(".007"), F(".002")
            joint_r = omega + delta
            a1 = a2 = joint_r - F(".01")
            h1, h2 = F(".018"), joint_r - F(".011")
            assert h1 + h2 == joint_r + t
            assert 0 < h1 < a1 and 0 < h2 < a2
            assert a1 + a2 - joint_r - t + h1 < joint_r
            assert t > 3 * c
            saving = (a1 + a2 - joint_r - t) / 3 - 2 * delta / 3 - 3 * c
            menu_defect = max(0, 1 - 2 * beta_prime + beta + (gamma - F(2, 3)) * nu)
            joint_margins.append(saving - menu_defect)
    assert min(joint_margins) > F(".0073")
    return min(bad_savings), min(joint_margins), linear_save, quadratic_save


def check_reciprocal_books():
    # m=77 and 143 are genuine composite test tags.
    audits = []
    for m in (37, 77, 101, 143):
        h1, h2 = (m - 1) // 4, min(m - 1, 70)
        assert 4 * h1 < m
        groups = defaultdict(list)
        for l1, l2 in ((1, 1), (2, 1), (1, 2)):
            for u, v in product(smooths(h1), smooths(h2)):
                x, y = l1 * u, l2 * v
                if gcd(x, y) != 1 or gcd(x * y, m) != 1:
                    continue
                b = (pow(x, -1, m) - pow(y, -1, m)) % m
                groups[l1, l2, b].append((u, v))

        triples, recovered = 0, 0
        for (l1, l2, b), books in groups.items():
            for (u1, v1), (u2, v2) in combinations(books, 2):
                assert u1 != u2 and v1 != v2
                dx = pow(u1, -1, m) - pow(u2, -1, m)
                dy = pow(v1, -1, m) - pow(v2, -1, m)
                g = gcd(dx, m)
                assert g == gcd(dy, m) == gcd(u1 - u2, m)
                reduced_m = m // g
                slope = dx // g * pow(dy // g, -1, reduced_m) % reduced_m
                possible_marks = [
                    (p, q)
                    for p, q in product((1, 2), repeat=2)
                    if gcd(p, q) == 1 and gcd(p * q, m) == 1
                    and (p - slope * q) % reduced_m == 0
                ]
                assert possible_marks == [(l1, l2)]
                recovered += 1

                # For any two distinct non-axis reciprocal points, the
                # exact rational line coefficients can be made integers.
                aa, bb = F(1, v2) - F(1, v1), F(1, u1) - F(1, u2)
                cc = aa / u1 + bb / v1
                den = lcm(aa.denominator, bb.denominator, cc.denominator)
                ia, ib = int(den * aa), int(den * bb)
                assert ia and ib and ia % u1 == ia % u2 == 0
                assert ib % v1 == ib % v2 == 0

            for (u1, v1), (u2, v2), (u3, v3) in combinations(books, 3):
                det = ((F(1, u2) - F(1, u1)) * (F(1, v3) - F(1, v1))
                       - (F(1, u3) - F(1, u1)) * (F(1, v2) - F(1, v1)))
                assert gcd(m, det.denominator) == 1
                if det:
                    assert det.numerator % m == 0
                    triples += 1
        assert recovered > 0 and triples > 0
        audits.append((m, recovered, triples))
    return audits


def check_gcd_and_quadratic_cases():
    p = 47
    roots = [u for u in smooths(35) if u >= 3]
    inverse_counts = Counter()
    primitive_sector = Counter()
    gcds = set()
    for u, v in product(roots, repeat=2):
        b = (pow(u, -1, p) - pow(v, -1, p)) % p
        inverse_counts[b] += 1
        g = gcd(u, v)
        gcds.add(g)
        pu, pv = u // g, v // g
        assert gcd(pu, pv) == 1
        reduced_b = (pow(pu, -1, p) - pow(pv, -1, p)) % p
        assert reduced_b == b * g % p
        primitive_sector[g, reduced_b] += 1
    assert inverse_counts[0] == len(roots)
    for b in range(p):
        assert inverse_counts[b] == sum(
            primitive_sector[g, (b * g) % p] for g in gcds
        )

    inverse = [pow(u, -1, p) for u in roots[:10]]
    exact, nonexact = 0, 0
    for u1, u2, u3, u4 in product(inverse, repeat=4):
        d1 = (u1 + u2 - u3 - u4) % p
        d2 = (u1*u1 + u2*u2 - u3*u3 - u4*u4) % p
        if d1 == d2 == 0:
            assert sorted((u1, u2)) == sorted((u3, u4))
            exact += 1
        else:
            nonexact += 1
    assert exact == 2 * len(inverse)**2 - len(inverse)

    # If n_j counts phase differences t(v)-t(w) modulo p, the
    # squared complex modulus of the complete sum is sum n_j zeta^j.
    # For a genuine quadratic each nonzero v-w gives a permutation;
    # for a nonzero linear phase the whole resulting histogram is flat.
    p = 17
    for a, b in product(range(p), repeat=2):
        hist = Counter(
            (a * (v*v - w*w) + b * (v - w)) % p
            for v, w in product(range(p), repeat=2)
        )
        if a:
            assert hist[0] == 2*p-1 and set(hist[j] for j in range(1,p)) == {p-1}
        elif b:
            assert set(hist[j] for j in range(p)) == {p}
        else:
            assert hist == {0:p*p}

    retune = 0
    for q, t, b in product(range(1,12), range(1,11), range(1,p)):
        inv = pow(q*t, -1, p)
        c = b*inv*inv % p
        assert c
        for h in (0, 1, q*t, q*t+1, 3*p):
            assert (c*(h-q*t) - (b*h*inv*inv-b*inv)) % p == 0
            retune += 1
    return exact, nonexact, retune


if __name__ == "__main__":
    print("exact bad-prime/joint margins and linear/quadratic savings:", *check_margins())
    print("modulus, unique mark recoveries, noncollinear determinants:", check_reciprocal_books())
    print("quartic exact/nonexact tuples and primitive retunes:", *check_gcd_and_quadratic_cases())
    roots = smooths(28)
    primes = (53, 59, 61, 67, 71)
    exact = Counter(F(1,x)+F(1,y) for x,y in product(roots,repeat=2))
    for frac,n in exact.items():
        a,b = frac.numerator,frac.denominator
        assert n == sum((a*x-b)*(a*y-b)==b*b for x,y in product(roots,repeat=2))
    observed = sum(sum(n*n for n in Counter((pow(x,-1,p)+pow(y,-1,p))%p
                   for x,y in product(roots,repeat=2)).values()) for p in primes)
    aliases = sum(n*k*sum((a-b).numerator%p==0 for p in primes)
                  for a,n in exact.items() for b,k in exact.items() if a!=b)
    assert observed == len(primes)*sum(n*n for n in exact.values())+aliases
    gain=(F(".24")+2*F(".399")/3-F(".400"))/4
    assert gain==F(".0265")
    print("independent-prime inverse alias count and linear saving:", aliases, gain)
    # Primitive-b mean: multiply the completed mean by p-1.
    p = 17
    for d1, d2 in product(range(p), repeat=2):
        roots = sum((d2*z*z+d1*z)%p==0 for z in range(p))
        assert roots <= 2 or (d1,d2)==(0,0)
        hist = Counter(b*(d2*z*z+d1*z)%p for b in range(1,p) for z in range(p))
        assert len(set(hist[j] for j in range(1,p))) == 1
        scaled = hist[0]-hist[1]
        assert scaled == p*roots-p
        assert abs(scaled) <= p or (d1,d2)==(0,0)
    print("primitive-numerator quadratic mean verified:", p*p, "coefficient pairs")
