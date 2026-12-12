"""Finite checks of literal chord digits and true octet multiplicities."""
from collections import Counter, defaultdict
from itertools import product


def check(p, linear, aliases):
    g = lambda x: x**3 + linear*x
    roots = {r + p*j for r in range(1,p) for j in (0,1,2)
             if (r+2*j) % 4 != 0}
    if aliases:
        roots.update(x+p*p for x in sorted(roots)[:3])
    roots = sorted(roots)
    scores = [g(x) for x in roots]
    residues = Counter(x % p for x in roots)
    first = defaultdict(Counter)
    second = defaultdict(Counter)
    diffs = set()
    score_w = Counter()
    raw = Counter(x-y for x,y in product(roots,repeat=2) if x != y and (x-y) % p == 0)
    assert sum(raw.values()) == sum(v*(v-1) for v in residues.values())
    for x,y in product(roots,repeat=2):
        if x == y or (x-y) % p:
            continue
        h = (x-y)//p
        d = (g(x)-g(y))//p
        a = h % p
        assert d % p == a*(3*y*y+linear) % p
        first[a][d % p] += 1
        second[a][d % (p*p)] += 1
        diffs.add(d)
        score_w[g(x)-g(y)] += 1
    if not aliases:
        assert len({x%(p*p) for x in roots}) == len(roots)
        assert 0 not in first
        assert sum(max(row.values()) for row in first.values()) <= 2*(p-1)*max(residues.values())
    by_residue = defaultdict(set)
    for d in diffs:
        by_residue[d%(p*p)].add(d)
    ker = set()
    Y = {a+b for a,b in product(scores, repeat=2)}
    yy = defaultdict(list)
    for y in Y:
        yy[y%(p**3)].append(y)
    for ys in yy.values():
        ker.update(a-b for a,b in product(ys, repeat=2))
    assert all(z%(p**3)==0 for z in ker)
    for ds in by_residue.values():
        b = min(ds)
        assert {p*(a-b) for a in ds} <= ker
    maxw = max(score_w.values())
    assert sum(max(row.values()) for row in second.values()) <= p*len(ker)*maxw

    R2 = Counter(a+b for a,b in product(scores, repeat=2))
    R3 = Counter()
    for v, n in R2.items():
        for z in scores:
            R3[v+z] += n
    R4 = Counter()
    for v,n in R3.items():
        for z in scores:
            R4[v+z] += n
    T = sum(n*n for n in R4.values())
    T6 = sum(n*n for n in R3.values())
    R4r = defaultdict(Counter)
    for x in roots:
        for v,n in R3.items():
            R4r[x%p][g(x)+v] += n
    W = sum(n*n for row in R4r.values() for n in row.values())
    assert p*W >= T
    completion = {d: sum(n*R3[s+d] for s,n in R3.items()) for d in score_w}
    assert max(completion.values()) <= T6
    off = sum(n*completion[d] for d,n in score_w.items())
    assert W == off + len(roots)*T6
    print("real_normalized_chord_digits", {"p":p, "b":linear, "aliases":aliases,
          "true_raw_pairs":sum(raw.values()), "true_normalized_score_values":len(diffs),
          "first_digit_best_graph":sum(max(row.values()) for row in first.values()),
          "second_digit_best_graph":sum(max(row.values()) for row in second.values()),
          "same_exact_level_raw_match_octets":W, "offdiagonal_raw_match_octets":off})


if __name__ == "__main__":
    for p in (5,7,11,17):
        for b in (0,2):
            for aliases in (False,True):
                check(p,b,aliases)
    print("PASS: genuine normalized coordinate bounds and true raw-match octet weights")
