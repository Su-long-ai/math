"""Finite checks of the real six-fold difference construction (not VMVT)."""
from collections import Counter, defaultdict
from itertools import combinations_with_replacement, product


def moments(xs):
    return tuple(sum(x**j for x in xs) for j in (1, 2, 3))


def fixtures():
    sidon = {0, 1, 4, 10, 12, 17}
    yield "sidon-single-step", sidon | {a + 100 for a in sidon}
    yield "translated", {-691 + 37*i for i in range(17)}
    yield "3ap-free", {sum(d * 3**j for j, d in enumerate(digits))
                      for digits in product((0, 1), repeat=4)}
    yield "sparse-nonuniform", {-90, -50, -17, -14, -1, 0, 3, 16, 18, 31, 36, 45, 57, 72, 101}


def check_case(name, hset):
    signed_h = {x - y for x, y in product(hset, repeat=2)} - {0}
    inventory = defaultdict(set)
    overlap_count = norm_checks = true_fixtures = 0
    for h in sorted(signed_h):
        b = sorted(a for a in hset if a + h in hset)
        if len(b) < 3:
            continue
        overlap_count += 1
        same_first = defaultdict(dict)
        for a, u, v in combinations_with_replacement(b, 3):
            s, q, _ = moments((a, u, v))
            assert 2 * (3*q - s*s) == (3*a-s)**2 + 3*(u-v)**2
            same_first[s][q] = (a, u, v)
            norm_checks += 1
        for s, tab in same_first.items():
            keys = sorted(tab)
            v = tab[keys[0]]
            for q in keys[1:]:
                u = tab[q]
                lhs = tuple(x+h for x in u) + v
                rhs = u + tuple(y+h for y in v)
                assert all(x in hset for x in lhs + rhs)
                p0, p1, p2 = moments(lhs)
                q0, q1, q2 = moments(rhs)
                assert p0 == q0 and p1 == q1
                assert p2 - q2 == 3*h*(q-keys[0]) != 0
                inventory[p2-q2].add(h)
                true_fixtures += 1
    for d, hs in inventory.items():
        assert all(d % (3*h) == 0 for h in hs)
    print(name, {"size": len(hset), "nontrivial_overlaps": overlap_count,
                 "ordered_norm_checks": norm_checks,
                 "positive_second_fiber_examples": true_fixtures,
                 "distinct_nonzero_true_cubic_differences": len(inventory)})


def main():
    sidon = {0, 1, 4, 10, 12, 17}
    counts = Counter(x-y for x, y in product(sidon, repeat=2) if x != y)
    assert max(counts.values()) == 1
    left, right = (1, 4, 17), (0, 10, 12)
    assert moments(left)[:2] == (22, 306)
    assert moments(right)[:2] == (22, 244)
    h = 100
    p = moments(tuple(a+h for a in left) + right)
    q = moments(left + tuple(b+h for b in right))
    assert p[:2] == q[:2] and p[2] - q[2] == 18600
    print("strict_sidon_step_true_12_root_difference", p[2] - q[2])
    for name, hset in fixtures():
        check_case(name, hset)
    print("PASS: actual norm fibers, exact first and second moments, and cubic derivative divisibility")


if __name__ == "__main__":
    main()
