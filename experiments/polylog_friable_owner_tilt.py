"""Exact owner-pose PSD and genuine smooth singleton cells (not an energy bound)."""
from collections import defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd, prod


def val(n, p):
    assert n != 0
    n = abs(n)
    e = 0
    while n % p == 0:
        n //= p
        e += 1
    return e


def smooth(n, ps):
    for p in ps:
        while n % p == 0:
            n //= p
    return n == 1


def columns(x, p, s):
    v = tuple(val(a, p) for a in x)
    u = min(v)
    assert u <= val(s, p)
    if u == val(s, p) and max(v) > u:
        return u, int(v[1] > v[0]), max(v) - u
    return u, None, 0


def local(x, y, s, p, c, t):
    u, e, l = columns(x, p, s)
    v, f, r = columns(y, p, s)
    g = min(u, v)
    base = F(c ** (2*g))
    z = c ** min(l, r) - 1 if e is not None and f is not None else 0
    return (
        base * (1 + z * ((1-t) if e == f else t)),
        base * (1 + z * (e == f)),
    )


def exact_psd(matrix):
    # Exact symmetric Schur elimination, including singular zero pivots.
    m = [row[:] for row in matrix]
    for i in range(len(m)):
        t = m[i][i]
        assert t >= 0
        if not t:
            assert all(m[i][j] == 0 for j in range(i+1, len(m)))
            continue
        for j in range(i+1, len(m)):
            for k in range(j, len(m)):
                m[j][k] -= m[i][j] * m[i][k] / t
                m[k][j] = m[j][k]


def global_cell(pairs, s, params, counts):
    k, q = [], []
    for x in pairs:
        kr, qr = [], []
        for y in pairs:
            a, b = x
            c, d = y
            src, cmp = F(1), F(1)
            src_ex, cmp_ex = F(1), F(1)
            for p, w, t in params:
                ss, qq = local(x, y, s, p, w, t)
                assert (ss, qq) == local(y, x, s, p, w, t)
                src *= ss
                cmp *= qq
                v = tuple(val(z, p) for z in (a,b,c,d))
                g = min(v)
                same = min(v[0],v[2])+min(v[1],v[3])-2*g
                swap = min(v[0],v[3])+min(v[1],v[2])-2*g
                assert same * swap == 0
                src_ex *= w ** (2*g) * (
                    1+(1-t)*(w**same-1)+t*(w**swap-1))
                cmp_ex *= w ** (min(v[0],v[2])+min(v[1],v[3]))
                counts['positive_common_levels'] += g > 0
                counts['active_unequal_depths'] += (
                    columns(x,p,s)[1] is not None and
                    columns(y,p,s)[1] is not None and
                    columns(x,p,s)[2] != columns(y,p,s)[2])
                counts['active_pose_switch'] += swap > 0
                counts['active_equal_owner'] += same > 0
            assert (src, cmp) == (src_ex, cmp_ex)
            kr.append(src)
            qr.append(cmp)
        k.append(kr)
        q.append(qr)
    exact_psd(k)
    exact_psd(q)
    exact_psd([[b-a for a,b in zip(x,y)] for x,y in zip(k,q)])
    counts["score_cells"] += 1
    counts["word_pairs"] += len(pairs)**2


def singleton_full_smooth_fixture():
    stock = [n for n in range(1,9) if smooth(n,(2,3,5))]
    pairs = [(x,y) for x,y in product(stock,repeat=2) if x+y == 11]
    assert pairs == [(3,8),(5,6),(6,5),(8,3)]
    owners = {x: tuple(columns(x,p,11)[1] for p in (2,3)) for x in pairs}
    assert set(owners.values()) == set(product((0,1),repeat=2))
    t, c, d = F(1,5), 7, 11
    source = comparator = F(0)
    selected_source = selected_comparator = F(0)
    accepted = []
    for x,y in product(pairs,repeat=2):
        if x == y or x == y[::-1]:
            continue
        k2,q2 = local(x,y,11,2,c,t)
        k3,q3 = local(x,y,11,3,d,t)
        source += k2*k3
        comparator += q2*q3
        selected_source += (k2-1)*(k3-1)
        selected_comparator += (q2-1)*(q3-1)
        assert gcd(gcd(*x),gcd(*y)) == 1
        accepted.append((x,y))
    assert len(accepted) == 8
    assert selected_comparator == 0
    # On the two-label term every genuine equality is a mixed owner pose.
    assert selected_source == 8 * t * (1-t) * (c-1) * (d-1)
    assert source-comparator == selected_source > 0
    print(f"full smooth singleton: y=5 H=8 score=11 pairs={pairs}, "
          f"nontrivial={len(accepted)}, source={source}, comp={comparator}, "
          f"mixed excess={selected_source}")


def main():
    counts = defaultdict(int)
    for H, ps in [(8,(2,3,5)),(24,(2,3,5)),(34,(2,3,5,7)),(39,(2,3,5,7,11))]:
        stock = [a for a in range(1,H+1) if smooth(a,ps)]
        params = [(p, p+3, F(i+1,2*len(ps)+3)) for i,p in enumerate(ps)]
        for sign in (1,-1):
            cells = defaultdict(list)
            for x,y in product(stock,repeat=2):
                if x+sign*y:
                    cells[x+sign*y].append((x,y))
            for s, pairs in cells.items():
                global_cell(pairs,s,params,counts)
    assert min(counts.values()) > 0
    singleton_full_smooth_fixture()
    print("exact untruncated PSD including nontrivial valuation layers:", dict(counts))


if __name__ == "__main__":
    main()
