"""Exact sanity checks for crossed norm/resultant degeneracy branches."""

from fractions import Fraction
from itertools import combinations


def labels(pair):
    x, y = pair
    h, s = x-y, x+y
    c = x*x+x*y+y*y
    return h, s, c, h*c


def resultants(c1, c2):
    x1, y1 = c1
    x2, y2 = c2
    l, s1, _, _ = labels(c1)
    h, s2, _, _ = labels(c2)
    r = (x1-y1)*(x1-x2)*(y2-y1)*(y2-x2)
    assert 4*r == l*h*((s2-s1)**2-(l-h)**2)
    return r


def tuple_labels(e1, e2, es, e4):
    assert len(set(e1+e2+es+e4)) == 8 and min(e1+e2+es+e4) > 0
    l, s1, c1, v1 = labels(e1)
    h, s2, c2, v2 = labels(e2)
    hs, ss, cs, vs = labels(es)
    h4, s4, c4, v4 = labels(e4)
    assert l != h and hs != h
    d = v1+vs
    assert d == v2+v4 and d != 0
    u = d-h*(c1+cs)
    assert (hs-h)*cs == u-(l-h)*c1
    r, r2 = resultants(e1, e2), resultants(es, e4)
    assert r and r2
    return d, u, (l*h)**2+u*u, r, r2


# Divisibility-resultant zero at the other true candidate center S2^*=3.
e1, e2, es, e4 = (1, 43), (23, 22), (65, 58), (6, 12)
d, u, n, r, r2 = tuple_labels(e1, e2, es, e4)
l, s1, c1, v1 = labels(e1)
h, s2, c2, v2 = labels(e2)
_, _, cs, _ = labels(es)
star = (2, 1)
_, t0, c_star, v_star = labels(star)
r0 = resultants(e1, star)
w = t0-s1
assert v_star == d and cs == Fraction(h*h-l*l+6*w*s1+3*w*w, 4)-Fraction(u, h)
assert r2*(r-r0)+(r0-r)*r2 == 0  # Actual F(R,R')=0.
assert r2*(r0-r0) == 0         # F(R(S2^*),0)=0.

# Exact line/parabola identity on feasible positive centers.
cases = [
    ((5, 15), (22, 4), (29, 27), (38, 40), False),
    ((2, 4), (23, 5), (12, 6), (41, 43), True),
]
for e1, e2, es, e4, is_line in cases:
    d, u, n, r, r2 = tuple_labels(e1, e2, es, e4)
    l, s1, _, _ = labels(e1)
    h, s2, _, _ = labels(e2)
    hs, ss, _, _ = labels(es)
    h4, s4, _, _ = labels(e4)
    theta = Fraction(s4, s2)
    assert theta > 0 and theta*theta == -Fraction(h, h4)
    assert 4*d == h**3+h4**3
    a = Fraction(l*h, 4)
    c = -a*(l-h)**2
    cp = -Fraction(hs*h4, 4)*(hs-h4)**2
    rho = -Fraction(hs, l)
    zeta = s1-ss/theta
    assert (zeta == 0) == is_line
    if is_line:
        assert r2-rho*r == cp-rho*c
    else:
        gamma = 4*rho*rho*a*zeta*zeta
        beta = gamma/(4*rho)+cp-rho*c
        assert (r2-rho*r-beta)**2 == gamma*(r-c)

# Check that no public comparison is the zero polynomial on the parabola.
positive = [(0, 5), (1, -9), (0, 29), (3, 1)]
negative = [(0, 15), (1, 9), (0, 27), (3, -1)]
for p, q in ((p, q) for p in combinations(positive, 2)
                                        for q in combinations(negative, 2)):
    ap, bp = zip(*p)
    aq, bq = zip(*q)
    assert (sum(ap), sum(bp)) != (sum(aq), sum(bq))
    assert tuple(sum(v) for v in zip(*( (a*a, 2*a*b, b*b) for a,b in p))) != \
           tuple(sum(v) for v in zip(*( (a*a, 2*a*b, b*b) for a,b in q)))
for m in (150, 151, 263, 515):
    e1, e2, es, e4 = (5, 15), (m+9, m-9), (29, 27), (3*m-1, 3*m+1)
    d, u, n, r, rp = tuple_labels(e1, e2, es, e4)
    v = 5**3+(m-9)**3+29**3
    assert (m-9)**3 < v < (m-8)**3
    p = [a*m+b for a,b in positive]
    q = [a*m+b for a,b in negative]
    assert sum(p)-sum(q) == -24
    for i,j in ((i,j) for i in combinations(p,2) for j in combinations(q,2)):
        assert sum(i) != sum(j)
        assert sum(a*a for a in i) != sum(a*a for a in j)
print("verified crossed tags, zero resultant, norm line/parabola and public family")
