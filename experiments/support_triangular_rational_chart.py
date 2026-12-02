#!/usr/bin/env python3
"""Exact nonhomogeneous three-column strip, and its crossed-cut failure."""
from fractions import Fraction
from itertools import combinations
from math import gcd, isqrt

def prime(p):
    return p > 1 and all(p % d for d in range(2, isqrt(p) + 1))

def exact_strip():
    G, H = 16129, 6469
    slope_x, slope_y = (15, 16, 34), (2, 9, 33)
    N = 3367
    L = (48*G*G-187*H*H, -96*G*G+374*G*H-374*H*H, 48*G*G-192*G*H+187*H*H)
    assert 5*L[0]**2-48*L[1]**2+187*L[2]**2 == 0
    alpha = (30*L[0]**2-144*L[1]**2)//6
    beta = 30*L[0]**2-13*alpha
    kappa = 3*N*alpha
    assert kappa > 0
    P = lambda z: z**3+kappa*z
    f = lambda z: N*(z**3-3*beta*z)
    assert all(x**3-y**3 == N and x*y*l*l == alpha*(x-y)+beta
               for x,y,l in zip(slope_x,slope_y,L))
    def roots(v):
        return tuple((x*v+l*y*y, y*v+l*x*x) for x,y,l in zip(slope_x,slope_y,L))
    const = tuple(P(x)-P(y) for x,y in roots(0))
    native = (48383,3191,6469)
    assert native == ((96*G-187*H)//7,G-2*H,H)
    pairs = tuple(combinations(range(3),2))
    t = tuple(const[i]-const[j] for i,j in pairs)
    top = 418479623050755
    step = 41849739547
    js = (100,101,102)
    values = tuple(step*j for j in js)
    switch = (20357,24371,24443)
    assert len(set(native+switch)) == 6 and all(prime(p) for p in native+switch)
    for i,p in enumerate(native):
        assert t[i] % p == 0 and t[i] % (p*p) != 0
        assert all(z % p for j,z in enumerate(t) if j != i)
    allroots = tuple(z for v in (top,)+values for chord in roots(v) for z in chord)
    assert len(set(allroots)) == 24 and min(allroots) > 0
    assert all(P(z)%7 == 1 for z in allroots) and kappa % 7 == 0
    for p in native+switch:
        for score in (lambda x:x, lambda x:3*x*x+kappa, P):
            assert len({score(z)%p for z in allroots}) == len(allroots)
    top_roots = roots(top)
    ratio_sets = [set() for _ in pairs]
    max_tu_gcd = max_gap_gcd = 0
    frozen_checks = 0
    for v,q in zip(values,switch):
        row = roots(v)
        assert all(P(x)-P(y) == f(v)+c for (x,y),c in zip(row,const))
        assert all(P(x)-P(y) == f(top)+c for (x,y),c in zip(top_roots,const))
        u = f(top)-f(v)
        assert u != 0 and u%q == 0 and u%(q*q) != 0 and (top-v)%q
        assert all(u%p and z%q for p,z in zip(native,t))
        for k,(i,j) in enumerate(pairs):
            x0,y0 = top_roots[i]
            x1,y1 = top_roots[j]
            a,b = row[i]
            c,d = row[j]
            pp,nn = (x0,y1,b,c),(y0,x1,a,d)
            assert sum(map(P,pp)) == sum(map(P,nn))
            assert sum(pp) != sum(nn)
            for proj in (lambda x:x, lambda x:x*x, P):
                pos = {proj(x)+proj(y) for x,y in combinations(pp,2)}
                neg = {proj(x)+proj(y) for x,y in combinations(nn,2)}
                assert not (pos & neg)
                frozen_checks += 36
            # Mod 7 every positive triple has score 3, which is not a cube.
            assert all(sum(map(P,tr)) % 7 == 3 for tr in combinations(pp,3))
            for (x,y),(xx,yy) in ((top_roots[i],top_roots[j]),(row[i],row[j])):
                g,g2 = x-y,xx-yy
                assert g*g2 != 0
                max_gap_gcd = max(max_gap_gcd,gcd(g,g2))
                assert g*(x+y)**2 != g2*(xx+yy)**2
            ratio_sets[k].add(Fraction(a-b,c-d))
            max_tu_gcd = max(max_tu_gcd,gcd(t[k],u))
            # The inherited eight-root primitive cut fails even within
            # just one foreground column after regrouping across rows.
            assert gcd(x0-a,y0-b) % abs(top-v) == 0
            assert P(x0)-P(a) and P(b)-P(y0)
            assert gcd(P(x0)-P(a),P(b)-P(y0)) % abs(top-v) == 0
    assert all(len(s)==len(js) for s in ratio_sets)
    assert max_gap_gcd <= 150 and max_tu_gcd <= 1_000_000
    print("3x4 real strip; native",native,"switched",switch)
    print("distinct roots 24; all 9 genuine frozen faces:",frozen_checks,
          "tests; maximum foreground gap gcd",max_gap_gcd,"axis gcd",max_tu_gcd)
    print("all three nonzero norm ratios vary; all 9 faces fail crossed paired-divisor")
def rational_chart_checks():
    # R(x)=(x^3-x)/D is integral at many nontrivial different local roots.
    checked = 0
    for D in range(2,63):
        points = [(x,(x**3-x)//D) for x in range(-35,36) if (x**3-x)%D == 0]
        for (x0,y0),(x,y) in combinations(points,2):
            d = abs(x-x0)//gcd(x-x0,D)
            assert gcd(x-x0,y-y0)%d == 0
            checked += 1
    # (x+1) divides x^2+2 on the integer-value domain only through the resultant 3.
    for x in range(-800,801):
        if x != -1 and (x*x+2)%(x+1) == 0:
            assert 3%(x+1) == 0
    print("integer divisor-chart checks",checked)
def conic_checks():
    # Parabola with degree 2 in both physical projections, but integral
    # linear parameter w = y-2x. Divisibility survives arbitrary top.
    points = [(w,w*w+w,2*w*w+3*w) for w in range(1,70)]
    for (w0,x0,y0),(w,x,y) in combinations(points,2):
        assert w == y-2*x and w0 == y0-2*x0
        assert (x-x0)%(w-w0) == (y-y0)%(w-w0) == 0
    checked = 0
    for a,b,c,d,e,f in ((1,0,-2,0,0,-1),(1,0,-1,0,0,-15),
                        (1,1,1,0,0,-7),(1,1,-1,3,2,-1)):
        delta, EE, F0 = b*b-4*a*c, 2*b*d-4*a*e, d*d-4*a*f
        target = EE*EE-4*delta*F0
        assert delta != 0 and target != 0
        for x in range(-70,71):
            for y in range(-70,71):
                if a*x*x+b*x*y+c*y*y+d*x+e*y+f == 0:
                    W = 2*a*x+b*y+d
                    assert (2*delta*y+EE)**2-delta*(2*W)**2 == target
                    checked += 1
    print("implicit conic norm checks",checked)

def normalization_checks():
    # A singular top on a polynomial parametrization, with no rational
    # preimage: x=100+t^2+1, y=100+t(t^2+1), top=(100,100).
    # At fixed moving denominator b, a^2+b^2 is the exact gcd tag.
    tested = 0
    for b in range(1,24):
        for a in range(1,90):
            if gcd(a,b) != 1:
                continue
            J = a*a+b*b
            assert gcd(b*J,a*J) == J
            # A two-pole chart (x,y)=(t+1/t,t-1/t); after clearing
            # t=a/b, integrality of the first forces |ab|=1.
            if J % (a*b) == 0:
                assert a*b == 1
            tested += 1
    print("normalization and singular-top checks", tested)

if __name__ == "__main__":
    rational_chart_checks()
    exact_strip()
    conic_checks()
    normalization_checks()
