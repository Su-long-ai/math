#!/usr/bin/env python3
"""Small Singer hollow-turn regression in Z/31Z."""


def difference_pairs(S, mod):
    out = {}
    for u in S:
        for v in S:
            if u == v:
                continue
            d = (u - v) % mod
            assert d not in out
            out[d] = (u, v)
    return out


def proper_book(ap, a, pairs, mod):
    H = (ap - a) % mod
    out = set()
    for c in range(1, mod):
        cmh = (c - H) % mod
        if cmh == 0:
            continue
        u, v = pairs[c]
        up, vp = pairs[cmh]
        if len({ap, a, u, v, up, vp}) == 6:
            out.add(c)
    return out


def check_z31():
    mod = 31
    S = [0, 1, 3, 8, 12, 18]
    pairs = difference_pairs(S, mod)
    assert len(pairs) == mod - 1

    anchors = {}
    books = {}
    for ap in S:
        for a in S:
            if ap == a:
                continue
            H = (ap - a) % mod
            anchors[H] = (ap, a)
            books[H] = proper_book(ap, a, pairs, mod)

    assert len(anchors) == mod - 1

    good = 0
    for H, (ap, a) in anchors.items():
        for G, (bp, b) in anchors.items():
            c = (H + G) % mod
            if c == 0:
                continue
            if len({ap, a, bp, b}) < 4:
                continue
            if c in books[H] and c in books[G]:
                assert (c - H) % mod == G
                assert (c - G) % mod == H
                assert (c - H - G) % mod == 0
                good += 1

    assert good == 72
    print("z31-singer-two-book-hollow: PASS")


if __name__ == "__main__":
    check_z31()
