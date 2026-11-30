"""Small exact tests of the index/area spacing and the exceptional norm."""
from itertools import product
from math import gcd


def det(a, b):
    return a[0]*b[1] - a[1]*b[0]


def check(p, q, s, l1, bound=143):
    # q=s=1 denotes the p-only lattice.
    def inside(u, v):
        return u % q == v % s == (u+v) % p == 0
    assert inside(*l1)
    cov = p*q*s
    g = gcd(*map(abs, l1))
    u, v = l = tuple(x//g for x in l1)
    m = next(h for h in range(1, g+1) if inside(h*u, h*v))
    c = (-q * pow(s, -1, p)) % p
    basis = ((q, s*c), (0, p*s))
    assert abs(det(*basis)) == cov
    spacing = gcd(*(abs(det(l1, b)) for b in basis))
    assert spacing == g*cov//m
    cells = {}
    for w in product(range(-bound, bound+1), repeat=2):
        if inside(*w):
            h = det(l1, w)
            assert h % spacing == 0
            cells[h] = cells.get(h, 0) + 1
    fibre_cap = 1 + (2*bound*g)//(m*max(map(abs,l1)))
    assert max(cells.values()) <= fibre_cap
    for lo in (-533, -3, 0, 104):
        for width in (0, spacing-1, spacing, spacing+57, 3*spacing):
            count = sum(n for h,n in cells.items() if lo <= h <= lo+width)
            assert count <= (1 + width//spacing)*fibre_cap
    print("D,g,m,spacing,fibre-cap:", cov,g,m,spacing,fibre_cap)
    return m


if __name__ == "__main__":
    for q,s in [(1,1),(7,11)]:
        assert check(5,q,s,(14,-44)) == 1
        assert check(5,q,s,(35,55)) == 5
    x, xp, yp, y = 17,16,1,10
    u, v, S, W = x-xp, yp-y, x+xp, yp+y
    d = x**3-xp**3+yp**3-y**3
    assert u*S*S+v*W*W == 0 and 4*d == u**3+v**3
    a,b = 1,3
    assert u%(a*a) == S%b == 0 and a*S == b*W
    print("exact zero-norm roots,level:", (x,xp,yp,y), d)
