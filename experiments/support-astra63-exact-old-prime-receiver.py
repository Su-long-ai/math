"""Finite checks for the exact receiver at the original native prime.

Uses only Python's integers. This is not an asymptotic energy test.
"""
from collections import Counter, defaultdict
from itertools import combinations, product
from random import Random

rng = Random(12361123)


def g(x, k):
    return x*x*x+k*x


def independent(a, b, p):
    return any((a[i]*b[j]-a[j]*b[i]) % p for i, j in combinations(range(len(a)), 2))


def det3(a, b, c):
    return (a[0]*(b[1]*c[2]-b[2]*c[1])
            - a[1]*(b[0]*c[2]-b[2]*c[0])
            + a[2]*(b[0]*c[1]-b[1]*c[0]))


def cof(rows):
    return tuple((-1)**j*det3(*(tuple(x for i, x in enumerate(row) if i != j)
                                 for row in rows)) for j in range(4))


def radical_detector(C):
    u, v, w, z = (c**3 for c in C)
    return ((u+v-w-z)**2-4*(u*v+w*z))**2-64*u*v*w*z


def matched(a, p):
    return any(((sign*a[0]-a[j]) % p == 0 and (sign*a[1]-a[5-j]) % p == 0)
               for j in (2, 3) for sign in (-1, 1))


def level(a, p, k):
    return ((g(a[0], k)+g(a[1], k)) % p, (g(a[2], k)+g(a[3], k)) % p)


def residue_planes():
    count = Counter()
    maximum = 0
    for p in (5, 7, 11, 17, 19, 29):
        for k in (1, -2, 3):
            binary = defaultdict(list)
            for a, b in product(range(p), repeat=2):
                binary[(g(a, k)+g(b, k)) % p].append((a, b))
            local_cells = list(product([t for t in binary if t], repeat=2))
            for key in rng.sample(local_cells, min(20, len(local_cells))):
                all_rows = [a+b for a in binary[key[0]] for b in binary[key[1]]]
                rows = [a for a in all_rows if not matched(a, p)]
                if len(rows) < 2:
                    continue
                contact = {}
                for _ in range(min(100, len(rows)**2)):
                    a, b = rng.sample(rows, 2)
                    if not independent(a, b, p):
                        count["proportional-pairs"] += 1
                        continue
                    if (a,b) in contact:
                        continue
                    low = int(not independent(a[:2], b[:2], p)) + int(not independent(a[2:], b[2:], p))
                    count[f"rank-one-projections-{low}"] += 1
                    plane_points = set()
                    for i, j in product(range(p), repeat=2):
                        v = tuple((i*x+j*y) % p for x,y in zip(a,b))
                        if level(v, p, k) == key:
                            plane_points.add(v)
                    assert a in plane_points and b in plane_points
                    assert len(plane_points) <= 9, (p, k, key, a, b, plane_points)
                    maximum = max(maximum, len(plane_points))
                    contact[a,b]=plane_points
                # Nonuniform residue weights. Enumerate full ordered rank-two
                # stock on a small real sub-list, including repeated rows.
                short = rng.sample(rows, min(14, len(rows)))
                wt = {a: rng.randrange(1, 128) for a in short}
                mass = sum(wt.values())
                collision = sum(v*v for v in wt.values())
                numerator = 0
                for trio in product(short, repeat=3):
                    if not any(c % p for c in cof(trio)):
                        numerator += wt[trio[0]]*wt[trio[1]]*wt[trio[2]]
                assert numerator <= 36*mass*collision, (p, k, key, numerator)
                count["weighted-rank-fixtures"] += 1
    assert count["rank-one-projections-0"] > 2000
    assert count["rank-one-projections-1"] > 100
    assert count["rank-one-projections-2"] > 10
    assert count["proportional-pairs"] > 10
    assert maximum >= 5
    print("actual residue planes", dict(count), "max finite plane", maximum)


def true_integer():
    example = ((1,4,2,3), (4,1,2,3), (1,4,3,2))
    c = cof(example)
    assert any(c) and radical_detector(c) == 0
    assert {abs(x) for x in c} == {abs(c[0])}
    exact = Counter()
    for roots, p, k in ((list(range(1, 15)), 13, 0),
                         (list(range(1, 19)), 17, 2),
                         ([1,2,3,4,5,6,7,8,9,13,17,20,23,26,34], 11, -1)):
        roots = [x for x in roots if g(x, k) > 0]
        cells = defaultdict(list)
        rootsq = Counter(x % p for x in roots)
        ep = sum(e*e for e in rootsq.values())
        for a in product(roots, repeat=4):
            z = sum(g(x,k) for x in a)
            t = (g(a[0],k)+g(a[1],k)) % p
            cells[z,t].append(a)
        residues2 = 0
        for entries in cells.values():
            new = Counter(tuple(x % p for x in a) for a in entries)
            residues2 += sum(v*v for v in new.values())
        assert residues2 <= ep**4
        exact["extra-physical-lifts"] += sum(len(v)-len({tuple(x % p for x in a) for a in v})
                                              for v in cells.values())
        for key, rows in sorted(cells.items(), key=lambda item:-len(item[1]))[:80]:
            if len(rows) < 3:
                continue
            # One source-adaptive genuine secant orientation; the prescribed
            # slope and affine coefficients depend on the selected source.
            z, t = key
            for source in rows:
                slope = sum(source) % 13 - 6
                sig = tuple(source[j] for j in (1,0,2,3))
                val = sum(x**3 for x in source)
                for target in rows:
                    vv = sum(x**3 for x in target)
                    R = 3*sum(a*a*b for a,b in zip(sig,target))-2*val-vv
                    S = 3*sum(a*b*b for a,b in zip(sig,target))-val-2*vv
                    direct = S+slope*R
                    transformed = sum(3*a*b*b+(3*slope*a*a+(2+slope)*k)*b
                                      for a,b in zip(sig,target))-(1+2*slope)*val-(2+slope)*z
                    assert direct == transformed
                    exact["true-marked-words"] += 1
                    if len(set(source+target)) == 8:
                        exact["proper-true-marked-words"] += 1
            unique = [row for row in rows if len(set(row)) == 4]
            if len(unique) < 3:
                continue
            for _ in range(12):
                a, b, c = rng.sample(unique, 3)
                Cs = cof((a,b,c))
                if any(Cs):
                    assert all(sum(u*v for u,v in zip(x,Cs)) == 0 for x in (a,b,c))
                    D = radical_detector(Cs)
                    pos = sorted(v for v in Cs if v > 0)
                    neg = sorted(-v for v in Cs if v < 0)
                    pair_pattern = len(pos) == len(neg) == 2 and pos[0] == pos[1] and neg[0] == neg[1]
                    assert bool(D) != bool(pair_pattern)
                    exact["radical-zero" if D == 0 else "no-infinity-triples"] += 1
    assert exact["extra-physical-lifts"] > 100
    assert exact["true-marked-words"] > 10_000
    assert exact["proper-true-marked-words"] > 30
    assert exact["no-infinity-triples"] > 50
    print("true integer fixtures", dict(exact))


if __name__ == "__main__":
    residue_planes()
    true_integer()
