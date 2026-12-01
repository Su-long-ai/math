#!/usr/bin/env python3
"""Finite exact check of the A04 3AP-free colored switching obstruction."""


def greedy_3ap_free(limit):
    """Greedy integer 3AP-free subset of [1, limit]."""
    T = []
    S = set()
    for x in range(1, limit + 1):
        ok = True
        # x as largest term.
        for a in T:
            b2 = a + x
            if b2 % 2 == 0 and b2 // 2 in S:
                ok = False
                break
        # x as middle term.
        if ok:
            for a in T:
                c = 2 * x - a
                if c in S and c != a:
                    ok = False
                    break
        if ok:
            T.append(x)
            S.add(x)
    return T


def has_nontrivial_3ap(T):
    S = set(T)
    for t in T:
        for d in range(1, max(T) + 1):
            if t - d in S and t + d in S:
                return True
    return False


def check(N=80):
    T = greedy_3ap_free(N // 2)
    assert T
    assert not has_nontrivial_3ap(T)

    edges = [(u, v, u - v)
             for u in range(N)
             for v in range(N)
             if u - v in set(T)]

    by_color = {}
    for u, v, t in edges:
        by_color.setdefault(t, []).append((u, v))

    assert all(len(es) == N - t for t, es in by_color.items())

    edge_pairs = {(u, v) for u, v, _ in edges}

    tested_same_color_pairs = 0
    closed_nontrivial = 0
    for t, es in by_color.items():
        for i, (u0, v0) in enumerate(es):
            for u1, v1 in es[i + 1:]:
                delta = u0 - u1
                assert delta == v0 - v1
                assert delta != 0
                tested_same_color_pairs += 1
                if (u0, v1) in edge_pairs and (u1, v0) in edge_pairs:
                    closed_nontrivial += 1

    assert closed_nontrivial == 0

    print(f"N={N}")
    print(f"|T|={len(T)}")
    print(f"|E|={len(edges)}")
    print(f"same_color_pairs_tested={tested_same_color_pairs}")
    print("marked_switching_closures=0")
    print("behrend_colored_obstruction=PASS")


if __name__ == "__main__":
    check()
