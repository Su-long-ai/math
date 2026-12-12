"""Exact raw digit carry checks on actual finite octets."""
from collections import Counter, defaultdict
from itertools import combinations_with_replacement, product
from math import factorial


def polynomial(cf, x):
    a, b, c, d = cf
    return ((a * x + b) * x + c) * x + d


def certificate(cf, roots, ds, us, expected_center_tags=()):
    """Each root carries its true (possibly transformed) address."""
    a, b, c, _ = cf
    assert len({x for x, _ in roots}) == len(roots)
    scores = [polynomial(cf, x) for x, _ in roots]
    grouped = defaultdict(Counter)
    for idx in combinations_with_replacement(range(len(roots)), 4):
        weight = factorial(4)
        for mult in Counter(idx).values():
            weight //= factorial(mult)
        readings = tuple(
            sum(
                polynomial(cf, sum(ds[l] * roots[i][1][l] for l in range(j + 1)))
                for i in idx
            )
            for j in range(len(ds))
        )
        tops = tuple(sum(roots[i][1][j] ** 3 for i in idx) for j in range(1, len(ds)))
        s = sum(scores[i] for i in idx)
        assert s == readings[-1]
        grouped[s][(readings, tops)] += weight
    assert sum(sum(cc.values()) for cc in grouped.values()) == len(roots) ** 4
    levels = sorted(grouped)
    center = sum(sum(cc.values()) ** 2 for cc in grouped.values())
    shifts = {0, levels[1] - levels[0], levels[-1] - levels[-2], levels[len(levels)//2] - levels[0]}
    seen = {}
    for shift in sorted(shifts):
        counter = Counter()
        for s in levels:
            right = grouped.get(s - shift)
            if right is None:
                continue
            for (r1, p1), n1 in grouped[s].items():
                for (r2, p2), n2 in right.items():
                    defects = tuple(x-y for x, y in zip(r1, r2))
                    tops = tuple(x-y for x, y in zip(p1, p2))
                    assert defects[-1] == shift
                    for j in range(1, len(ds)):
                        pitch = ds[j]
                        u = sum(ds[l] * us[l] for l in range(j))
                        v = us[j]
                        assert (defects[j] - defects[j-1]) % pitch == 0
                        assert abs(defects[j-1]) <= 8 * (
                            abs(a)*u**3 + abs(b)*u**2 + abs(c)*u
                        )
                        residual = abs(defects[j] - a*pitch**3*tops[j-1])
                        upper = 8 * (
                            pitch*pitch*v*v*(3*abs(a)*u+abs(b))
                            + pitch*v*(3*abs(a)*u*u+2*abs(b)*u+abs(c))
                            + abs(a)*u**3+abs(b)*u*u+abs(c)*u
                        )
                        assert residual <= upper
                    counter[(defects[0], tops)] += n1*n2
        assert counter
        if shift == 0:
            for tag in expected_center_tags:
                assert counter[tag] > 0, (tag, counter)
        seen[shift] = (sum(counter.values()), len(counter))
    assert seen[0][0] == center
    print(f"roots={len(roots)} degree=(3) pitches={ds} true T8={center} shifted counts and tag supports={seen}")


def ordinary(cf, ds, us, dense):
    roots = [(sum(d*u for d, u in zip(ds, xi)), xi)
             for xi in product(*(range(1, u + 1) for u in us))]
    if not dense:
        roots = [q for i, q in enumerate(roots) if i % 4 != 1]
    certificate(cf, roots, ds, us)


if __name__ == "__main__":
    for cf in [(1, 0, 0, 0), (1, 0, 2, 0), (-2, 5, -3, 11)]:
        ordinary(cf, (1, 125), (5, 5), True)
        ordinary(cf, (1, 73), (5, 5), False) 
        ordinary(cf, (1, 19, 186_259), (3, 3, 2), False)
    cf = (1, 1, 2, 3)
    q, pitch = 2, 125
    tau = pitch // 2
    adjusted = (cf[0], q*cf[1], q*q*cf[2], q**3*cf[3])
    raw = []
    for u, v in product(range(1, 5), range(1, 5)):
        x = tau + u + pitch*v
        tagged = (q*u+q*tau-pitch, q*v+1)
        assert q*x == tagged[0]+pitch*tagged[1]
        assert polynomial(adjusted, q*x) == q**3 * polynomial(cf, x)
        raw.append((q*x, tagged))
    certificate(adjusted, raw, (1, pitch), (8, 9))

    # A real central case with both low and high carries nonzero:
    # 1^3 + 12^3 = 9^3 + 10^3, with an arbitrary common pair padded.
    filled = [(u + 5*v, (u, v)) for u in range(-2, 3) for v in range(4)
              if u + 5*v > 0]
    certificate((1, 0, 0, 0), filled, (1, 5), (2, 3), ((10, (-8,)),))
