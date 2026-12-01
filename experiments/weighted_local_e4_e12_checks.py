#!/usr/bin/env python3
"""Exact finite checks of scalar/vector E4/E6/E8/E12 and broad block bounds.

Run: python goldbach-pencils-20261201/weighted_local_e4_e12_checks.py
The calculations use integer coefficients and no floating-point counting. They
verify identities and the explicit finite-box constants on test data, not VMVT.
"""
from collections import Counter, defaultdict
from itertools import combinations_with_replacement
from math import factorial, gcd, prod


def expansion(poly, N, d):
    a, b, c = poly
    coefficients = (d * (3*a*N*N + 2*b*N + c),
                    d*d * (3*a*N + b), a*d**3)
    g = gcd(*coefficients)
    return tuple(t // g for t in coefficients), g


def vector_sums(indices, weights, folds):
    """Vector coefficient of the k-fold power, including ordered multiplicity."""
    out = Counter()
    for choice in combinations_with_replacement(indices, folds):
        orders = factorial(folds) // prod(factorial(c) for c in Counter(choice).values())
        weight = orders * prod(weights[j] for j in choice)
        out[tuple(sum(j**k for j in choice) for k in (1, 2, 3))] += weight
    out = Counter({x: c for x, c in out.items() if c})
    return out


def independent_scalar(indices, weights, C, folds):
    """Direct one-dimensional k-fold convolution, independent of vector lift."""
    P = {j: sum(a*j**k for k,a in enumerate(C, 1)) for j in indices}
    a = Counter({0: 1})
    for _ in range(folds):
        b = Counter()
        for s, c in a.items():
            for j in indices:
                b[s+P[j]] += c * weights[j]
        a = b
    return Counter({s: c for s, c in a.items() if c})


def dot(C, x):
    return sum(a*b for a,b in zip(C,x))


def counts(C, folds, H):
    """Integer differences h in |h_j| <= folds H**j with C.h=0."""
    assert C[2]
    out = set()
    for h1 in range(-folds*H, folds*H+1):
        for h2 in range(-folds*H**2, folds*H**2+1):
            h3, r = divmod(-C[0]*h1-C[1]*h2, C[2])
            if not r and abs(h3) <= folds*H**3:
                out.add((h1,h2,h3))
    return out


def cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2],
            a[0]*b[1]-a[1]*b[0])


def test(poly, N, d, weights):
    indices = tuple(sorted(weights))
    H = max(indices)
    C, g = expansion(poly, N, d)
    assert gcd(*C) == 1
    A = max(abs(a)*H**k for k,a in enumerate(C,1))
    moments = []
    for k in (2,3,4,6):
        v = vector_sums(indices,weights,k)
        vector_energy = sum(c*c for c in v.values())
        fibers = defaultdict(list)
        for x,w in v.items():
            fibers[dot(C,x)].append((x,w))
        s = independent_scalar(indices,weights,C,k)
        assert s == {z:sum(w for _,w in f) for z,f in fibers.items()
                     if sum(w for _,w in f)}
        scalar_energy = sum(c*c for c in s.values())
        max_fiber = max(len(f) for f in fibers.values())
        h_actual = {tuple(a-b for a,b in zip(x,y)) for f in fibers.values()
                    for x,_ in f for y,_ in f}
        # Correlation expansion; signs cause cancellations, accounted for exactly.
        correlations = Counter()
        for f in fibers.values():
            for x,w in f:
                for y,vv in f:
                    h = tuple(a-b for a,b in zip(x,y))
                    correlations[h] += w*vv
        assert vector_energy == correlations[(0,0,0)]
        assert sum(correlations.values()) == scalar_energy
        assert all(abs(vv) <= vector_energy for vv in correlations.values())
        assert scalar_energy <= max_fiber*vector_energy
        h_box = counts(C,k,H)
        assert h_actual <= h_box
        assert scalar_energy <= len(h_box)*vector_energy
        if abs(C[0]) and abs(C[1]):
            # Intervals have span bounded by the full signed difference range.
            h1_bound = 1 + (k*(abs(C[1])*H**2+abs(C[2])*H**3))//abs(C[0])
            h2_bound = 1 + (k*abs(C[2])*H**3)//abs(C[1])
            assert max_fiber <= h1_bound*h2_bound
        moments.append(scalar_energy)
        if k == 3:
            # The scalar-ordinary joint E6 and every affine h1 line.
            projected = Counter()
            for x,w in v.items():
                projected[(dot(C,x),x[0])] += w
            zero_line = sum(w*w for w in projected.values())
            split = Counter()
            for h,w in correlations.items():
                split[h[0]] += w
            assert zero_line == split[0]
            assert all(abs(w) <= zero_line for w in split.values())
            active_h1 = {h[0] for h in h_actual}
            assert scalar_energy <= len(active_h1)*zero_line
            # For each ordered triple (s, r) fixes its integer factor product.
            the_product = {}
            for js in combinations_with_replacement(indices, 3):
                s = sum(js)
                r = sum(dot(C,(j,j*j,j*j*j)) for j in js)
                product = prod(3*C[2]*(s-j)+2*C[1] for j in js)
                assert the_product.setdefault((s,r),product) == product
            zero_fibers = [sr for sr,p in the_product.items() if not p]
            assert len(zero_fibers) <= len(indices)
            weighted_sixth = len(active_h1)*zero_line
        if k == 6:
            h0 = next((h for h in h_box if any(h)), (0,0,0))
            rank = 0 if not any(h0) else 1 + any(any(cross(h,h0)) for h in h_box)
            # Uniform explicit box constant; high precision not needed.
            if rank == 2:
                assert len(h_box) * A <= 3_000 * H**6
            print(f"N={N:>4} d={d:>3} m={len(indices):>2} H={H:>2}"
                  f" gcd={g:>3} 12th rank={rank} box={len(h_box):>4}"
                  f" actual={len(h_actual):>3} fibers={max_fiber:>2}"
                  f" E4/E6/E8/E12={tuple(moments)}")
    e4,e6,e8,e12 = moments
    assert e8*e8 <= e4*e12
    assert e8**3 <= e6**2*e12 <= weighted_sixth**2*e12
    return e8


def check_broad():
    # Sparse macro-interval toy: verify support overlap and its spectral estimate.
    blocks = [[i,i+1,i+2] for i in (503271,618345,742947,929912)]
    weights = {j: (-1)**j for block in blocks for j in block}
    cells = []
    block_e8 = []
    for block in blocks:
        cells.append((min(block)**3, max(block)**3))
        c = independent_scalar(block,weights,(0,0,1),4)
        block_e8.append(sum(w*w for w in c.values()))
    tuple_energy = 0
    endpoints = Counter()
    for choice in combinations_with_replacement(range(len(blocks)),4):
        orders = factorial(4) // prod(factorial(c) for c in Counter(choice).values())
        lo = sum(cells[i][0] for i in choice)
        hi = sum(cells[i][1] for i in choice)
        endpoints[lo] += orders
        endpoints[hi+1] -= orders
        mixed = Counter({0:1})
        for i in choice:
            nu = Counter()
            for j in blocks[i]:
                for s,w in mixed.items():
                    nu[s+j**3] += w*weights[j]
            mixed = nu
        tuple_energy += orders*sum(w*w for w in mixed.values())
    running = peak = 0
    for j in sorted(endpoints):
        running += endpoints[j]
        peak = max(peak,running)
    direct = independent_scalar(weights,weights,(0,0,1),4)
    e8 = sum(w*w for w in direct.values())
    assert peak == factorial(len(blocks))
    assert e8 <= peak*tuple_energy
    # These four same-size fixtures have equal local eighth energies.
    assert len(set(block_e8)) == 1
    assert tuple_energy <= len(blocks)**4*block_e8[0]
    print(f"Broad check: {len(blocks)} blocks, exact overlap {peak}, "
          f"full E8={e8}, spectral bound {peak*tuple_energy}.")


def check_primitive_average():
    B = (0,1,4,8,10,18,27,36)
    weights = dict.fromkeys(B,1)
    pairs = [(N,d) for N in range(62,125) for d in (1,2)
             if gcd(N,d) == 1 and d*max(B) <= 2*N]
    vectors = vector_sums(B,weights,3)
    by_parameter = {}
    for N,d in pairs:
        C = (3*N*N,3*N*d,d*d)
        scalar = independent_scalar(B,weights,C,3)
        joint = Counter()
        for v,w in vectors.items():
            joint[(dot(C,v),v[0])] += w
        by_parameter[N,d] = (sum(w*w for w in scalar.values())
                            - sum(w*w for w in joint.values()))
    by_sixfold = Counter()
    for u,w in vectors.items():
        for v,t in vectors.items():
            h1,h2,h3 = tuple(a-b for a,b in zip(u,v))
            if not h1:
                continue
            matches = [(N,d) for N,d in pairs
                       if 3*h1*N*N+3*h2*N*d+h3*d*d == 0]
            assert len(matches) <= 2
            for p in matches:
                by_sixfold[p] += w*t
    assert all(by_parameter[p] == by_sixfold[p] for p in pairs)
    assert sum(by_sixfold.values()) <= 2*len(B)**6
    # This fixture includes the disjoint positive cube pair of triples
    # (62,66,98) and (63,80,89), with different ordinary sums.
    assert by_sixfold[62,1] > 0
    print(f"Primitive average: {len(pairs)} pairs, nonzero sixth mass "
          f"{sum(by_sixfold.values())}, max tuple ratio multiplicity at most two.")


def main():
    cases = [
        ((1,0,0), 301, 1, {j: (-1)**j for j in (0,1,3,4,7,8,13)}),
        ((1,0,0), 311, 7, {j: 1 for j in (0,1,3,4,7,8,13)}),
        ((1,0,0), 48, 12, {j: 1 for j in (0,1,2,3,4,5,6,7)}),
        ((1,0,1), 44, 11, {j: (-1)**j for j in (0,2,3,4,7,9,12)}),
        ((1,0,0), 1, 1, {j: 1 for j in (0,1,2,3,4,5,6,7,8,9,10)}),
        ((1,-6,12), 2, 5, {j: -1 if j == 6 else 1 for j in (0,1,2,3,4,5,6,7)}),
    ]
    for args in cases:
        test(*args)
    check_broad()
    check_primitive_average()
    print("All exact counting, fiber, defect, and interpolation checks passed.")


if __name__ == "__main__":
    main()
