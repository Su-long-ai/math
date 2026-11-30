"""Finite exact algebra checks for the true mixed CRT path."""
from collections import Counter, defaultdict
from itertools import product

p, q = 5, 11


def root(r, s):
    return next(z for z in range(1, p*q + 1) if z % p == r and z % q == s)


x, xp, y = root(2, 7), root(3, 7), root(2, 4)
closed_yp, open_yp = root(3, 4), root(3, 6)
for yp, closed in ((closed_yp, True), (open_yp, False)):
    d = x**3-y**3-xp**3+yp**3
    H = x-y-xp+yp
    Q = x*x-y*y-xp*xp+yp*yp
    raw = (x-y)*(yp-xp)*(x-xp)*(yp-y)
    assert len({x,y,xp,yp}) == 4
    assert d != 0 and raw != 0
    assert (x-y) % p == 0 and (yp-xp) % p == 0
    assert (x-y) % q and (yp-xp) % q
    assert (x-xp) % q == 0 and (x-xp) % p
    assert (d % q == 0) == ((yp-y) % q == 0) == closed
    assert raw % (p*p*q) == 0
    assert 12*raw == H**4+3*Q**2-4*H*d
    if closed:
        assert raw % (p*p*q*q) == 0
        assert all((x**k-y**k-xp**k+yp**k) % (p*q) == 0 for k in range(11))
    else:
        assert H % q != 0

A = {root(r,s) for r,s in product((1,2,3,4), (1,3,4,6,7))}
bands = defaultdict(Counter)
p_chords = Counter()
for a,b in product(A, repeat=2):
    if a != b and (a-b) % p == 0:
        bands[a % q][a**3-b**3] += 1
        p_chords[a**3-b**3] += 1
bank = Counter()
for row in bands.values():
    for a,b in product(row, repeat=2):
        bank[a-b] += row[a]*row[b]
direct = Counter()
same_top = Counter()
for a,b,c,e in product(A, repeat=4):
    if a == b or c == e or (a-b) % p or (c-e) % p or (a-c) % q:
        continue
    d = a**3-b**3-c**3+e**3
    direct[d] += 1
    if a == c:
        same_top[d] += 1
    else:
        assert len({a,b,c,e}) == 4
    if a != c and d % q == 0:
        assert (e-b) % q == 0
assert bank == direct and all(d % p == 0 for d in direct)
B = max(sum(t % p == r for t in A) for r in range(p))
assert all(w <= B*(p_chords[d] if d != 0 else len(A)) for d,w in same_top.items())
print("True open/closed factorization, exact path coefficient, and repeat budget verified.")
