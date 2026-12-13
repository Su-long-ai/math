#!/usr/bin/env python3
"""Finite physical calibration of joint bright-graph inversion, not an asymptotic proof."""
from cmath import exp, pi
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product


def e(x):
    return exp(2j*pi*float(x % 1))


def evaluate(roots, weights, p, q, h, offset):
    score = [x**3 for x in roots]
    n = len(roots)
    lattice = max(score) + 73
    omega = Fraction(lattice, h)
    pair = Counter(a+b for a,b in product(score, repeat=2))
    wpair = defaultdict(complex)
    for (a,aw),(b,bw) in product(zip(score,weights), repeat=2):
        wpair[a+b] += aw*bw
    cells = Counter()
    for s, count in pair.items():
        cells[(s%q, int(Fraction(s)/omega))] += count
    cell_energy = sum(k*k for k in cells.values())

    def actual(a,b,t):
        return offset+Fraction(a,p)+Fraction(b,q)+Fraction(t,lattice)

    def f(angle):
        return sum(w*e(angle*s) for (s,w) in zip(score, weights))

    chosen = []
    for a in range(p):
        options = [(abs(f(actual(a,b,t))),b,t) for b in range(q) for t in range(-h,h+1)]
        _,b,t = max(options)
        z = f(actual(a,b,t))**2/n**2
        assert abs(z) > 0.02
        normalizer = z.conjugate()/abs(z)
        chosen.append((a,b,t,normalizer,abs(z)))

    phase_average = 0.0
    via_orthogonality = 0j
    expected = 0.0
    cycles = Counter()

    for s, count in pair.items():
        for t0 in range(p):
            z = sum(normalizer*e(Fraction(a*t0,p)+(actual(a,b,t)-offset)*s)
                    for a,b,t,normalizer,_ in chosen)
            phase_average += count/(n*n*p)*abs(z)**4

    def nuhat(b,t):
        return sum(count*e((Fraction(b,q)+Fraction(t,lattice))*s)
                   for s,count in pair.items())/n**2

    for x,y,z,w in product(chosen, repeat=4):
        a = (x[0]+y[0]-z[0]-w[0])%p
        if a:
            continue
        b = (x[1]+y[1]-z[1]-w[1])%q
        t = x[2]+y[2]-z[2]-w[2]
        cycles[(b,t)] += 1
        via_orthogonality += x[3]*y[3]*(z[3]*w[3]).conjugate()*nuhat(b,t)
        expected += x[4]*y[4]*z[4]*w[4]
    assert abs(via_orthogonality-phase_average) < 1e-8
    assert phase_average+1e-9 >= expected
    assert all(count <= cycles[(0,0)] for count in cycles.values())
    assert sum(cycles.values()) == p**3

    # All Fourier-coordinate defects, not separate β and τ marginals.
    joint = sum(abs(nuhat(b,t))**2 for b in range(q) for t in range(-4*h,4*h+1))
    assert joint <= 80*q*h*cell_energy/n**4
    eta = min(value**0.5 for _,_,_,_,value in chosen)
    large = {d for d in cycles if abs(nuhat(*d)) >= eta**8/2}
    assert sum(cycles[d] for d in large) + 1e-10 >= eta**8*p**3/2
    print(dict(n=n, p=p, q=q, h=h, actual_cells=len(cells), joint_budget=round(joint, 5),
               joint_defects=len(cycles), native_cycles=p**3, full_energy=cycles[(0,0)],
               masked_min_ratio=round(eta,5), jensen=round(phase_average,5),
               rhs=round(expected,5)))


if __name__ == "__main__":
    evaluate([2,5,7,10,13,17,19,21],[1,1j,-1j,1,1,0,1j,1],5,7,9,Fraction(1,200003))
    evaluate([4,7,11,12,15,20,23,26,30,38],[1,1,0,1,-1,1,1j,1,1,1],7,11,10,Fraction(0))
    evaluate([3,4,8,14,19,23,27,28,33,40],[1]*10,11,13,8,Fraction(1,1000003))
