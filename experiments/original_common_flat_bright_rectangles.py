#!/usr/bin/env python3
"""Literal cubic-angle box/Jensen and elementary CRT/fibre calibrations."""
from cmath import exp, pi
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import permutations, product


def e(x):
    return exp(2j*pi*float(x % 1))


def safe(a, b):
    assert abs(a-b) <= 2e-8 * max(1, abs(a), abs(b)), (a, b)


def true_box():
    roots = [2, 5, 9, 10, 14, 19, 27, 30, 41, 43]
    mask = [1, 1, 0, 1, 1, 0, 1, 1, 1, 1]
    s = [a**3 for a in roots]
    weights = Counter(a+b for a,b in product(s, repeat=2))
    masked = Counter(a+b for a,b in product([x for x,w in zip(s,mask) if w],repeat=2))
    R, q, E, H = 17, 5, 3, 13
    L = 4*max(s)+13
    n = len(roots)
    cells = {}
    for b,g in product(range(q), range(E)):
        if (b+2*g)%7 == 0:
            continue
        a = (b+q*g+2)%R
        choices = []
        for t in range(-H//2,H//2+1):
            d = Q(a,R)+Q(b,q)+Q(g,E)+Q(t,L)
            z = sum(w*e(d*y) for y,w in masked.items())/n**2
            choices.append((abs(z),t,d,z))
        absz,t,d,z = max(choices)
        cells[(b,g)] = (a,t,d,z.conjugate()/absz,absz)

    rectangles = []
    for b0,b1,g0,g1 in product(range(q),range(q),range(E),range(E)):
        inds = [(b0,g0),(b1,g1),(b0,g1),(b1,g0)]
        if not all(ij in cells for ij in inds):
            continue
        p,q0,r,s0 = [cells[ij] for ij in inds]
        hh = (p[0]+q0[0]-r[0]-s0[0])%R
        tt = p[1]+q0[1]-r[1]-s0[1]
        delta = p[2]+q0[2]-r[2]-s0[2]
        assert (delta-Q(hh,R)-Q(tt,L))%1 == 0
        prefactor = p[3]*q0[3]*(r[3]*s0[3]).conjugate()
        rectangles.append((delta,prefactor,(b0,g0),(b1,g1),(hh,tt)))

    def box_at(y):
        return sum(c*e(y*d) for d,c,*_ in rectangles)

    unmasked = 0
    masked_box = 0
    for y,c in weights.items():
        value = box_at(y)
        assert abs(value.imag)<2e-8 and value.real>=-2e-8
        unmasked += c/n**2*value.real
        masked_box += c/n**2*(masked[y]/c)**4*value.real
    via_spectral = sum(c*sum(w*e(d*y) for y,w in weights.items())/n**2
                       for d,c,*_ in rectangles)
    safe(unmasked,via_spectral)
    mean = sum(z[4] for z in cells.values())/(q*E)
    assert unmasked+1e-8 >= masked_box >= (q*E)**2*mean**4-1e-8

    anchors = Counter((anchor,remainder) for _,_,anchor,_,remainder in rectangles)
    (anchor,rem), num = anchors.most_common(1)[0]
    b0,g0 = anchor
    assert num >= 1
    for d,_,a,(b1,g1),r in rectangles:
        if a==anchor and r==rem:
            lhs = cells[b1,g1][2]
            rhs = cells[b1,g0][2]+cells[b0,g1][2]-cells[anchor][2]+Q(rem[0],R)+Q(rem[1],L)
            assert (lhs-rhs)%1 == 0
    print(dict(true_roots=n, selected=len(cells), exact_rectangle_count=len(rectangles),
               anchor_matches=num, masked_box=round(masked_box,5),
               native_bound=round((q*E)**2*mean**4,5)))


def finite_ledger():
    primes = (3,5,7,11,17)
    for d in (0,1,7,15,65,211):
        ram = {q: q*(d%q == 0)-1 for q in primes}
        for q in primes:
            safe(ram[q],sum(e(Q(b*d,q)) for b in range(1,q)))
        s0 = sum(ram[a]*ram[b]*ram[c]*ram[t] for a,b,c,t in permutations(primes,4))
        assert abs(s0) <= sum(abs(c) for c in ram.values())**4

    R = 43
    fibers = {}
    for q in primes:
        fibers[q] = defaultdict(set)
        for a in range(R):
            if (a+q)%7:
                fibers[q][(a*a+3*q*a+1)%q].add(a)
    for q1,q2,q3,q4 in permutations(primes,4):
        for A,B,C in product(fibers[q1].values(), fibers[q2].values(), fibers[q3].values()):
            opts = Counter((a+b-c)%R for a,b,c in product(A,B,C))
            via = [sum(opts[d] for d in D) for D in fibers[q4].values()]
            assert sum(via) <= len(A)*len(B)*len(C)
            assert sum(via) == sum(opts[d] for d in set.union(*fibers[q4].values()))
    print("exact ordered-prime Ramanujan factors and rich-pair extension partitions verified")


if __name__ == "__main__":
    true_box()
    finite_ledger()
