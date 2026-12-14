#!/usr/bin/env python3
"""Finite exact controls for true chord-polynomial affine fibres."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import isqrt, prod


READERS = (
    ((3, -1, 2), Fraction(5, 7)),
    ((1, 1, 0, -1), Fraction(-11, 13)),
    ((0, 2, -1, 0, 1), Fraction(10**18 + 3, 17)),
    ((-5, 0, 1, 0, -2, 1), Fraction(1, 19)),
)


def g(x, kappa):
    return x**3 + kappa * x


def read(coefficients, x):
    value = 0
    for a in reversed(coefficients):
        value = value * x + a
    return value


def real_octets(roots, kappa, anchors):
    """Independent enumeration via the two original four-letter shores."""
    xs, ys = [roots] * 4, [roots] * 4
    for (slot, index), value in anchors.items():
        (xs if index == 0 else ys)[slot] = (value,)
    first, second = defaultdict(list), defaultdict(list)
    for values in product(*xs):
        first[sum(g(x, kappa) for x in values)].append(values)
    for values in product(*ys):
        second[sum(g(x, kappa) for x in values)].append(values)
    for score in first.keys() & second.keys():
        for x, y in product(first[score], second[score]):
            yield tuple(a - b for a, b in zip(x, y))


def gap_classes(roots, anchors):
    out = []
    for slot in range(4):
        d = defaultdict(set)
        xs = (anchors[(slot, 0)],) if (slot, 0) in anchors else roots
        ys = (anchors[(slot, 1)],) if (slot, 1) in anchors else roots
        for x, y in product(xs, ys):
            d[x - y].add(x + y)
        out.append(d)
    return out


def quadratic_certificate(us, columns, kappa, seen, defect=0):
    """Count using the sign-dependent binary elimination from the proof."""
    active = [i for i, u in enumerate(us) if u]
    k = len(active)
    rhs = 4 * defect - sum(u**3 + 4 * kappa * u for u in us)
    a = [3 * u for u in us]
    size = list(map(len, columns))
    z_factor = prod(size[i] for i in range(4) if not a[i])
    if not k:
        return z_factor if not rhs else 0
    if k == 1:
        i = active[0]
        choices = [z for z in columns[i] if a[i] * z * z == rhs]
        assert len(choices) <= 2
        return z_factor * len(choices)

    plus = [i for i in active if a[i] > 0]
    minus = [i for i in active if a[i] < 0]
    if len(plus) == len(minus) == 2:
        fixed = min((plus, minus), key=lambda f: prod(size[i] for i in f))
        seen.add("balanced definite allocation")
    else:
        fixed = sorted(active, key=lambda i: (size[i], i))[: k - 2]
    i, j = [a0 for a0 in active if a0 not in fixed]
    if size[i] > size[j]:
        i, j = j, i
    fixed_product = prod(size[i] for i in fixed)
    total_product = prod(size[i] for i in active)
    assert fixed_product * fixed_product <= total_product
    total, exceptional_fixed, binary_max = 0, 0, 1
    for values in product(*(columns[a0] for a0 in fixed)):
        residual = rhs - sum(a[a0] * z * z for a0, z in zip(fixed, values))
        hits = 0
        for z in columns[i]:
            numerator = residual - a[i] * z * z
            w2, rem = divmod(numerator, a[j])
            if rem or w2 < 0:
                continue
            w = isqrt(w2)
            if w * w == w2:
                hits += (w in columns[j]) + (w != 0 and -w in columns[j])
        total += hits
        if residual == 0 and a[i] * a[j] < 0:
            exceptional_fixed += 1
            assert hits <= 2 * min(size[i], size[j])
            if hits:
                seen.add(f"split zero residual with {k} active")
            if k == 4:
                assert a[fixed[0]] * a[fixed[1]] > 0
        else:
            if not residual:
                assert hits <= 1
            binary_max = max(binary_max, hits)
    if k == 2:
        assert exceptional_fixed <= 1
    if k == 3:
        assert exceptional_fixed <= 2
    # B is only a finite coefficient-dependent calibration for this run.
    # The note proves the uniform divisor bound, not this numerical loop.
    b = max(binary_max, exceptional_fixed, 1)
    assert total * total <= 9 * b * b * total_product
    return total * z_factor


def combined_read(us, readers):
    return sum(a * read(coeffs, u) for (coeffs, a), u in zip(readers, us))


def polynomial_difference_support(roots):
    """Sanity check that integral nonzero differences read a raw divisor."""
    for coefficients, _ in READERS:
        for x, y in product(roots, repeat=2):
            delta = read(coefficients, x) - read(coefficients, y)
            if delta:
                assert x != y
                assert delta % (x - y) == 0


def report_case(roots, kappa, anchors, seen, readers):
    for x, y in product(roots, repeat=2):
        u, z = x - y, x + y
        assert 4 * (g(x, kappa) - g(y, kappa)) == u**3 + 3 * u * z * z + 4 * kappa * u
    columns = gap_classes(roots, anchors)
    inventory = Counter(real_octets(roots, kappa, anchors))
    reconstruction = Counter()
    for us in product(*(d.keys() for d in columns)):
        m = quadratic_certificate(us, [d[u] for d, u in zip(columns, us)], kappa, seen)
        if m:
            reconstruction[us] = m
    assert inventory == reconstruction
    readers2 = tuple((cs, a * (2 * i + 3)) for i, (cs, a) in enumerate(readers))
    fake_hits = 0
    for row in (readers, readers2):
        hist = Counter()
        for us, m in inventory.items():
            hist[combined_read(us, row)] += m
        assert sum(hist.values()) == sum(inventory.values())
        den = prod(a.denominator for _, a in row)
        actual_keys = [int(den * v) for v in hist]
        assert len(set(actual_keys)) == len(hist)
        for p in (5, 7, 11):
            bins = Counter(k % p for k in actual_keys)
            fake_hits += sum(s * (s - 1) // 2 for s in bins.values())
    print(f"kappa={kappa:2}, roots={len(roots)}, anchors={len(anchors)}, "
          f"true octets={sum(inventory.values())}, distinct gaps={len(inventory)}, "
          f"distinct true-level modular collisions={fake_hits}")
    assert len(inventory) > 1
    assert fake_hits > 0
    return sum(inventory.values())


def variable_defect_control(seen):
    # The defect is not constant and not separable across the gaps.
    # It is independent of the unobserved midpoints.
    roots = tuple(range(-2, 3))
    kappa = -1
    columns = gap_classes(roots, {})

    def defect(us):
        return sum(g(u, kappa) for u in us) + us[0] * us[1] * us[2]

    words = [(x, sum(g(a, kappa) for a in x)) for x in product(roots, repeat=4)]
    inventory = Counter()
    for x, sx in words:
        for y, sy in words:
            us = tuple(a - b for a, b in zip(x, y))
            if sx - sy == defect(us):
                inventory[us] += 1
    rec = Counter()
    for us in product(*(d.keys() for d in columns)):
        count = quadratic_certificate(
            us, [d[u] for d, u in zip(columns, us)], kappa, seen, defect=defect(us)
        )
        if count:
            rec[us] = count
    assert inventory == rec
    assert len({defect(us) for us in inventory}) > 4
    late_menu = {(u, c) for u in inventory for c in (defect(u), defect(u) + 1)}
    menu_words = 0
    for x, sx in words:
        for y, sy in words:
            us = tuple(a - b for a, b in zip(x, y))
            menu_words += (us, sx - sy) in late_menu
    reconstructed_menu = sum(
        quadratic_certificate(us, [d[u] for d, u in zip(columns, us)],
                              kappa, seen, defect=c)
        for us, c in late_menu
    )
    assert menu_words == reconstructed_menu and menu_words >= sum(inventory.values())
    print(f"exact gap-dependent defect: {sum(inventory.values())} words "
          f"with {len({defect(us) for us in inventory})} distinct true defects")


def main():
    seen = set()
    total = 0
    signed = tuple(range(-3, 4))
    cases = (
        (signed, -1, {}),
        ((-9, -3, -2, 0, 1, 2, 5, 8), -7, {}),
        ((2, 3, 4, 5, 8, 10, 13, 16), 4, {}),
        (signed, 0, {(0, 0): 2}),
        (signed, -1, {(0, 0): 1, (2, 1): 0}),
    )
    q = 0
    for roots, kappa, anchors in cases:
        polynomial_difference_support(range(-2 * max(map(abs, roots)), 2 * max(map(abs, roots)) + 1))
        salt = 2 + sum((i + 1) * (x + 12) for (i, _), x in anchors.items())
        adaptable = tuple((coeffs, a * salt) for coeffs, a in READERS)
        total += report_case(roots, kappa, anchors, seen, adaptable)
        q += 1
    variable_defect_control(seen)
    assert {"balanced definite allocation", "split zero residual with 2 active",
            "split zero residual with 3 active", "split zero residual with 4 active"} <= seen
    print(f"PASS: {q} exact inventories, {total} true octets, {len(seen)} sign/zero cases")


if __name__ == "__main__":
    main()
