#!/usr/bin/env python3
"""Finite genuine cubic stock for the shared-denominator nonlinear receiver."""
from collections import Counter, defaultdict
from itertools import combinations, product

A = [1, 2, 5, 6, 9, 10, 12, 15, 16, 17, 19, 21, 22, 23, 25, 27, 28, 33, 34, 39]
PROPER = ((1, 12, 2, 34), (9, 10, 15, 33))


def val(poly, x, y, p):
    a, b, c, d = poly
    return (a + b*x + c*y + d*x*y) % p


def normalized_label(poly, p):
    # Quotient by the common B=u+1; then projectivize.
    a, b, c, d = poly
    reduced = ((a-b) % p, 0, c % p, d % p)
    pivot = next(i for i in reduced if i)
    return tuple(i * pow(pivot, -1, p) % p for i in reduced)


def check(p, f, require_proper):
    B = (1, 1, 0, 0)
    score = {x: f(x) for x in A}
    n = len(A)
    cap = max(Counter(x % p for x in A).values())
    r2 = Counter(score[x]+score[y] for x, y in product(A, repeat=2))
    d2 = Counter(score[x]-score[y] for x, y in product(A, repeat=2))
    L = max(max(r2.values()), max(v for u,v in d2.items() if u != 0))
    r4 = Counter(sum(score[x] for x in v) for v in product(A, repeat=4))
    if require_proper:
        P, Y = PROPER
        assert len(set(P + Y)) == 8
        assert sum(score[x] for x in P) == sum(score[x] for x in Y)
        special_c = sum(score[x] for x in P)
    else:
        special_c = -1
    triples = defaultdict(list)
    counts = Counter()
    curves = defaultdict(set)
    owned = defaultdict(set)
    label_edges = Counter()
    proper_seen = False
    categories = Counter()
    for x, y, z, w in product(A, repeat=4):
        if not val(B, x, y, p):
            continue
        sigma = score[x]+score[y]+score[z]
        c = sigma+score[w]
        k = (2*c+c//7+3) % p
        A_c = (k, 0, 0, 1)
        ratio = val(A_c, x, y, p)*pow(val(B, x, y, p), -1, p) % p
        # Outer h(t)=t^2, and a fourth-real-root-adaptive response.
        b = ((k if (w+c)%3 else (3*w+c))**2) % p
        if c == special_c and w == PROPER[1][3]:
            x0, y0 = PROPER[1][:2]
            if val(B, x0, y0, p):
                t0 = val(A_c, x0, y0, p)*pow(val(B, x0, y0, p), -1, p) % p
                b = t0*t0 % p
        if ratio*ratio % p != b:
            continue
        if ratio != k:
            comp = ((k-ratio) % p, (-ratio) % p, 0, 1)
            kind = "regular"
        elif x % p == 0:
            comp = (0, 1, 0, 0)
            kind = "exceptional_vertical"
        else:
            assert y % p == k
            comp = ((-k) % p, 0, 1, 0)
            kind = "exceptional_horizontal"
        assert val(comp, x, y, p) == 0
        label = normalized_label(comp, p)
        possible = {
            normalized_label(A_c, p),
            normalized_label((0, 1, 0, 0), p),
            normalized_label(((-k) % p, 0, 1, 0), p),
        }
        assert label in possible
        assert not owned[c] or owned[c] == possible
        owned[c] = possible
        curves[label].add(comp)
        triples[(x,y,z)].append((c,w,label))
        counts[c] += 1
        label_edges[label] += 1
        categories[kind] += 1
        proper_seen |= require_proper and (x,y,z,w) == PROPER[1]
    assert min(categories.values()) and len(categories) == 3, categories
    if require_proper:
        assert proper_seen
    N = sum(r4[c]*v for c,v in counts.items())
    assert N == sum(r4[c] for v in triples.values() for c,w,label in v)
    second = sum(sum(r4[c] for c,w,label in v)**2 for v in triples.values())
    assert N*N <= n**3*second
    d_same = 0
    for vec in triples.values():
        for (c,w,label),(cc,ww,ll) in product(vec,repeat=2):
            assert score[w]-score[ww] == c-cc
            if c != cc and label == ll:
                d_same += r4[c]*r4[cc]
    assert d_same > 0
    actual_curves = [(k, comp, {(x,y) for x,y in product(range(p),repeat=2)
                                if val(comp,x,y,p) == 0})
                     for k,v in curves.items() for comp in v]
    transverses = 0
    for (k,_,zero),(l,__,zerol) in combinations(actual_curves,2):
        if k != l:
            assert len(zero & zerol) <= 4
            transverses += 1
    Rchecks = 0
    for lab in label_edges:
        by_t = defaultdict(Counter)
        for x,y in product(A,repeat=2):
            d = val(B,x,y,p)
            if d:
                t = val(lab,x,y,p)*pow(d,-1,p) % p
                by_t[t][score[x]+score[y]] += 1
        # Literal exact third-root fibre counts vs difference expansion.
        rs = defaultdict(dict)
        expanded = 0
        for t,byp in by_t.items():
            assert sum(byp.values()) <= 2*n*cap
            for u,r in byp.items():
                for z in A:
                    sigma = u+score[z]
                    rs[sigma][t] = rs[sigma].get(t,0)+r
            for a,i in byp.items():
                for b,j in byp.items():
                    expanded += i*j*d2[b-a]
        direct = sum(i*i for row in rs.values() for i in row.values())
        assert direct == expanded
        max_square = sum(max(row.values())**2 for row in rs.values())
        assert max_square <= direct <= 2*L*n**3*cap + L*n**3
        Rchecks += 1
    print(dict(p=p, values=n, cap=cap, N=N, target_quartets=sum(counts.values()),
               actual_curve_comparisons=transverses, label_square_checks=Rchecks,
               categories=categories, actual_proper=proper_seen))


if __name__ == "__main__":
    for prime in [17, 23]:
        check(prime, lambda x: x**3, True)
        check(prime, lambda x: x**3+2*x, False)
    print("PASS: original integer stock, adaptive responses, exceptional components, shared-label difference inventory")
