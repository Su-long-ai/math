from fractions import Fraction

def P(x):
    return x**3

def Q2(u, v):
    return u*u + u*v + v*v

def phi(c, d):
    x, y = c
    z, w = d
    num = ((x-y)*Q2(z,w) - (z-w)*Q2(x,y)) * (P(z)-P(x))
    den = (z-x)*Q2(w,y) - (w-y)*Q2(z,x)
    assert den != 0
    return Fraction(num, den)

v = [0, 91000, 19656, 110656]

edges = {
    (0, 1): (-45, -5),
    (2, 3): (-40, 30),
    (0, 2): (-27, -3),
    (1, 3): (-24, 18),
    (1, 2): (-14, -42),
    (0, 3): (-36, 40),
}

roots = [x for pair in edges.values() for x in pair]
assert len(roots) == 12
assert len(set(roots)) == 12

# Every selected edge realizes the correct physical score difference.
for (i, j), (ri, rj) in edges.items():
    assert P(rj) - P(ri) == v[j] - v[i]

# Recover the genuine translate blocks from both ends of every edge.
blocks = {}
for (i, j), (ri, rj) in edges.items():
    bi = v[i] - P(ri)
    bj = v[j] - P(rj)
    assert bi == bj
    blocks[(i, j)] = bi

assert blocks == {
    (0, 1): 91125,
    (2, 3): 83656,
    (0, 2): 19683,
    (1, 3): 104824,
    (1, 2): 93744,
    (0, 3): 46656,
}

t0 = blocks[(2, 3)] - blocks[(0, 1)]
t1 = blocks[(1, 3)] - blocks[(0, 2)]
t2 = blocks[(1, 2)] - blocks[(0, 3)]
assert (t0, t1, t2) == (-7469, 85141, 47088)

# Check all twelve hollow nonincidences against the selected support A.
cube_support = {P(x) for x in roots}
holes = []
for (i, j), b in blocks.items():
    for k in range(4):
        if k in (i, j):
            continue
        score = v[k] - b
        holes.append(score)
        assert score not in cube_support

assert holes == [
    -71469, 19531,
    -83656, 7344,
    71317, 90973,
    -104824, -85168,
    -93744, 16912,
    44344, -27000,
]

# Matching 01|23 source roots and first root-disjoint parallel rectangle.
a0, a1 = edges[(0, 1)]
a2, a3 = edges[(2, 3)]

h = P(a1) - P(a0)
d23 = P(a3) - P(a2)
assert h == d23 == 91000
delta1 = d23 - h
assert delta1 == 0

c02 = (a0, a2)
c13 = (a1, a3)
e02 = edges[(0, 2)]
e13 = edges[(1, 3)]

def score(c):
    x, y = c
    return P(y) - P(x)

assert score(c02) == score(c13) == 27125
assert score(e02) == score(e13) == 19656
assert score(e02) - score(c02) == t0
assert score(e13) - score(c13) == t0

p1 = phi(c02, e02)
p2 = phi(c13, e13)
p3 = phi(c02, c13)
p4 = phi(e02, e13)

assert p1 == Fraction(-143003070, 1837)
assert p2 == Fraction(5274115, 592)
assert p3 == Fraction(-1736000, 11)
assert p4 == Fraction(-27027, 8)

H = p1 * p2 / (p3 * p4)
assert H == Fraction(-1036507437, 796843840)
assert H != 1

print("roots =", roots)
print("positions =", v)
print("blocks =", blocks)
print("switches =", (t0, t1, t2))
print("holes =", holes)
print("delta1 =", delta1)
print("source scores =", (score(c02), score(c13)))
print("target scores =", (score(e02), score(e13)))
print("phi =", (p1, p2, p3, p4))
print("H_B09 =", H)
print("PASS: genuine hollow C4 has delta1=0 but H_B09 != 1")
