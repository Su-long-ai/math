"""Finite actual cubic checks for weighted angular cells and Gaussian receiver.

The interval endpoints are rational; the true circle additive energy is
integrated exactly piecewise. The Gaussian readback compares primal phase
sums against separately evaluated dual sums for actual cubic chord labels.
Neither test asserts an asymptotic large-band supply.
"""
from collections import Counter
from fractions import Fraction as R
from itertools import product
from math import cos, exp, pi, sin, sqrt
import json


def e(x):
    y = 2*pi*(x % 1)
    return complex(cos(y), sin(y))


def true_cells(n, scores):
    cells = [(0, R(0), R(1, 8)), (0, R(1, 4), R(3, 8)),
             (1, R(1, 4), R(1, 2)), (n-1, R(1, 4), R(7, 8)),
             (n-3, R(3, 4), R(7, 8))]
    regions = [((u+a)/n, (u+b)/n) for u, a, b in cells]
    # Every angle in these subintervals has true positive real F >= |A|/2.
    assert all(max(abs(x-t) for x in pair) * max(map(abs, scores)) < R(1, 6)
               for (u, _, _), pair in zip(cells, regions)
               for t in (int(u > n/2),))
    alpha = Counter()
    for u, a, b in cells:
        alpha[u] += b-a
    return regions, alpha


def exact_circle_energy(regions):
    breakpoints = {R(0), R(1)}
    terms = []
    for (a,b), (c,d), wrap in product(regions, regions, range(-1, 3)):
        for w, sign in ((a+c-wrap, 1), (b+c-wrap, -1),
                        (a+d-wrap, -1), (b+d-wrap, 1)):
            terms.append((w, sign))
            if 0 < w < 1:
                breakpoints.add(w)
    bp = sorted(breakpoints)

    def conv(t):
        return sum(s*max(t-u, 0) for u,s in terms)
    ans = R(0)
    for a,b in zip(bp, bp[1:]):
        x,y = conv(a), conv(b)
        ans += (b-a)*(x*x+x*y+y*y)/3
    return ans


def test_cells(scores):
    n = 4096
    regions, alpha = true_cells(n, scores)
    w = {u: float(t)**0.75 for u,t in alpha.items()}
    conv = Counter()
    for u,v in product(w, repeat=2):
        conv[(u+v) % n] += w[u]*w[v]
    energy_disc = sum(x*x for x in conv.values())
    carry = sum(x*conv[(u+j) % n] for j in (-1,0,1) for u,x in conv.items())
    energy = exact_circle_energy(regions)
    assert 0 < float(energy)*n**3 <= carry + 1e-11 <= 3*energy_disc + 1e-10
    return dict(actual_high_intervals=len(regions), cells=len(w), angular_energy=float(energy),
                scaled_energy=float(energy)*n**3, three_carry_weighted_upper=carry)


def gaussian(scores, scale, freq):
    n = 4096
    r = len(scale)
    q = 1009
    phase0 = 2/q
    ts = sorted({x-y for x,y in product(scores, repeat=2)})
    primal_box = [range(-int(7/s), int(7/s)+1) for s in scale]
    dual_box = [range(-int(25*s)-3, int(25*s)+4) for s in scale]
    pg = [[exp(-pi*r*(z*s)**2) for z in rng] for s,rng in zip(scale,primal_box)]
    oldj = 1
    for w in pg:
        oldj *= sum(w)

    def dual1(t, b, s, rng):
        v = b*t/n
        v -= round(v)
        return sum(exp(-pi*((a-v)/s)**2/r) for a in rng)
    dual0 = [dual1(0,b,s,rng) for b,s,rng in zip(freq,scale,dual_box)]
    dual = {}
    res = 0
    shells = set()
    for t in ts:
        x,y = 1+0j,1.0
        rsq = 0.0
        for b,s,pr,du,prw,de in zip(freq,scale,primal_box,dual_box,pg,dual0):
            x *= sum(a*e(b*z*t/n) for a,z in zip(prw,pr))/sum(prw)
            y *= dual1(t,b,s,du)/de
            rsq += ((b*t/n-round(b*t/n))/s)**2
        assert exp(-pi*rsq/r) <= y+1e-12
        assert y <= 2**(r/2)*exp(-pi*rsq/(2*r))+1e-12
        res = max(res, abs(x-y))
        dual[t] = y
        shells.add(int(sqrt(rsq)/r))
    total = 0.0
    for idx in product(*(range(len(z)) for z in primal_box)):
        weight, site = 1.0, phase0
        for i,j in enumerate(idx):
            weight *= pg[i][j]
            site += freq[i]*primal_box[i][j]/n
        total += weight*abs(sum(e(site*x) for x in scores))**2
    rhs = oldj*sum((e(phase0*(x-y))*dual[x-y]).real for x,y in product(scores, repeat=2))
    assert res < 3e-12 and abs(total-rhs) < 3e-11*oldj
    return dict(actual_score_differences=len(ts), dual_shells=sorted(shells),
                gaussian_max_error=res, mean_square_error=abs(total-rhs)/oldj)


if __name__ == "__main__":
    results = []
    for b in (0, 2):
        s = [x**3+b*x for x in (1, 2, 4, 5, 6)]
        answers = dict(cubic_linear_coefficient=b, real_cells=test_cells(s),
                       phase_checks=gaussian(s, (0.11, 0.31), (17, 173)))
        assert len(answers["phase_checks"]["dual_shells"]) >= 2
        results.append(answers)
    print(json.dumps(results, indent=2))
