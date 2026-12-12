"""Exact finite calibration, not verification of the asymptotic estimate."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, combinations_with_replacement, permutations

from sympy import groebner, symbols


def sf(t, kappa):
    return t**3 + kappa*t


def jet(p, q, kappa, total):
    h = [y-x for x, y in zip(p, q)]
    u = sum((3*x*x+kappa)*v for x, v in zip(p, h))
    v = -sum((3*y*y+kappa)*w for y, w in zip(q, h))
    d = sum(w**3 for w in h)
    assert d == u-v
    assert (u < 0 and v < 0) if p != q else (u == 0 and v == 0)
    for t in (-2, 0, 1, 3):
        read = sum(sf(x+t*w, kappa) for x, w in zip(p, h))-total
        assert read == t*(t-1)*(d*t-u)
    if d:
        lam = Fraction(u, d)
        assert sum(sf(x+lam*w, kappa) for x, w in zip(p, h)) == total
    return u, d


def square_line_checks():
    v = symbols("x y z")
    generic = ((1, 2, 7, 10), (2, 7, 10, 1))
    regrouped = ((1, 2, 4, 8), (4, 8, 1, 2))
    vanishing_coordinate = ((1, 2, 3, 4), (2, 2, 3, 4))
    positive_patches = 0
    for p, q in (generic, regrouped, vanishing_coordinate):
        for slot in range(4):
            points = list(v)
            points.insert(slot, 1)
            eqs = [sum(t**3 for t in points),
                   sum(a*t*t for a, t in zip(p, points)),
                   sum(a*t*t for a, t in zip(q, points))]
            g = groebner(eqs, *v, order="grevlex")
            assert g.is_zero_dimensional or str(g.polys[0].as_expr()) == "1"
            positive_patches += 1
    mixed = ((1, -1, 2, -2), (3, -3, 1, -1))
    t = symbols("t")
    line = (1, -1, t, -t)
    assert sum(x**3 for x in line).expand() == 0
    assert all(sum(a*x*x for a, x in zip(row, line)).expand() == 0 for row in mixed)
    x, y, a, b, c, d, e, g = symbols("x y a b c d e g")
    norm = 4*a*c-b*b
    coeff = 2*a*e-b*d
    check = (norm*(2*a*x+b*y+d)**2+(norm*y+coeff)**2-coeff**2
             +norm*(4*a*g-d*d)-4*a*norm*(a*x*x+b*x*y+c*y*y+d*x+e*y+g))
    assert check.expand() == 0
    return positive_patches


def affine_pivot(p, q, coefficient, kappa, score, constant):
    h = constant+sum(a*y for a, y in zip(coefficient, q))
    g = (sum(3*x*y*y+(kappa-3*x*x)*y+x**3 for x, y in zip(p, q))+h-score)
    return g


def word_checks(kappa, lower):
    fibers = defaultdict(list)
    for word in combinations_with_replacement(range(lower, lower+36), 4):
        fibers[sum(sf(t, kappa) for t in word)].append(word)
    found = []
    for total, owners in fibers.items():
        witness = next(((p, q) for p, q in combinations(owners, 2)
                        if len(set((*p,*q))) == 8), None)
        if witness is not None:
            found.append((total, owners, witness))
            if len(found) >= 4:
                break
    assert len(found) == 4, (kappa, len(found))
    seen, proper, bank_cases, mixed_classes, affine = 0, 0, 0, 0, 0
    first_fixture = None
    primes = (3, 5, 7, 11, 13, 17, 19, 29, 31, 47, 71)
    for total, owners, (p0, q0) in found:
        qs = sorted({q for b in owners for q in permutations(b)})
        if first_fixture is None:
            first_fixture = (p0, q0, total, jet(p0, q0, kappa, total))
        for p in sorted(set(permutations(p0)))[:12]:
            records = []
            for q in qs:
                u, d = jet(p, q, kappa, total)
                seen += 1
                proper += len(set((*p,*q))) == 8
                coef = (p[2]-p[0]+1, -p[1], 7, p[3]**2)
                const = (q0[0]**3+7) % 22 - 31
                residual = const + sum(a*y for a,y in zip(coef,q)) - d
                assert residual == affine_pivot(p,q,coef,kappa,total,const)
                affine += 1
                if p != q:
                    records.append((u,d,Fraction(d,u)))
            for prime in primes:
                # A simultaneous modular zero is allowed by any primitive line.
                groups, zero = defaultdict(list), []
                for row in records:
                    u,d,s = row
                    if u % prime:
                        groups[d*pow(u,-1,prime)%prime].append(row)
                    elif d % prime:
                        groups[prime].append(row)
                    else:
                        zero.append(row)
                menu = sorted(groups, key=lambda i: (-len(groups[i]),i))[:2]
                assigned = [list(groups[i]) for i in menu] or [[]]
                assigned[0] += zero
                all_divisible = sum(u*dd != uu*d and (u*dd-uu*d) % prime == 0
                                    for u,d,_ in records for uu,dd,_ in records)
                squares = 0
                for test in assigned:
                    groups_q = Counter(row[2] for row in test)
                    largest = max(groups_q.values(),default=0)
                    missed = len(test)-largest
                    pair_count = len(test)**2-sum(c*c for c in groups_q.values())
                    assert missed*missed <= pair_count
                    assert all((u*dd-uu*d) % prime == 0
                               for u,d,_ in test for uu,dd,_ in test)
                    squares += missed*missed
                    mixed_classes += missed > 0
                assert squares <= all_divisible
                bank_cases += 1
    assert all(x > 0 for x in (seen,proper,bank_cases,mixed_classes,affine))
    return (kappa, seen, proper, bank_cases, mixed_classes, affine, first_fixture)


if __name__ == "__main__":
    patches = square_line_checks()
    print("exact positive projective patches", patches, "mixed-sign contained line 1")
    for params in ((0, 1), (2, 1), (-10, 3)):
        print("kappa, physical words, proper, bank palettes, mixed, affine, fixture:",
              word_checks(*params))
