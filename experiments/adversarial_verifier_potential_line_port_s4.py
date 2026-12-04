def count_rectangles(p):
    count = 0
    plus = 0
    minus = 0

    for r in range(p):
        for rp in range(p):
            if rp == r:
                continue
            for s in range(p):
                if s == r or s == rp:
                    continue
                for sp in range(p):
                    if sp == r or sp == rp or sp == s:
                        continue

                    lhs = ((s-r)*(sp-rp)) % p
                    rhs = ((sp-r)*(s-rp)) % p

                    if (lhs*lhs-rhs*rhs) % p == 0:
                        count += 1
                        if (lhs-rhs) % p == 0:
                            plus += 1
                        if (lhs+rhs) % p == 0:
                            minus += 1

    assert plus == 0
    assert minus == count
    assert count == p*(p-1)*(p-3)

    # Rooted W fibre for W=-(s-r)^2 has size at most 2.
    for r in range(p):
        bins = {}
        for s in range(p):
            if s == r:
                continue
            w = (-(s-r)*(s-r)) % p
            bins[w] = bins.get(w, 0) + 1
        assert max(bins.values()) <= 2

    return {
        "p": p,
        "nondegenerate_port_rectangles": count,
        "formula": p*(p-1)*(p-3),
        "plus_branch": plus,
        "harmonic_branch": minus,
    }

for p in (7,11,13,17):
    print(count_rectangles(p))
