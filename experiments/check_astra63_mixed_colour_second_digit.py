"""Finite checks for the shared mixed-prime exact Taylor and triangle dictionary."""
from collections import defaultdict
from itertools import combinations, product
from random import Random

A, B, C, E = 7, -11, 13, 21
p, q = 101, 13
ell = 3


def f(x):
    return ((A * x + B) * x + C) * x + E


def fd(x):
    return (3 * A * x + 2 * B) * x + C


def root(r, a, w):
    return r + p * (((a - r) * pow(p, -1, q)) % q + q * w)


rng = Random(16013)
total, nonzero_j, new_digit = 0, 0, 0
synthetic_score_kernel = set()
for _ in range(1200):
    r = rng.randrange(p)
    a = rng.randrange(q)
    l = rng.randrange(1, ell + 1)
    uu = [rng.randrange(-30, 30) for _ in range(2 * l - 1)]
    # Force the true first difference to be p times a nonzero carry frequently.
    delta_free = sum(uu[:l]) - sum(uu[l:])
    uu.append(delta_free + p * rng.randrange(-7, 8))
    xx = [root(r, a, w) for w in uu]
    tt = [(x - r) // p for x in xx]
    dt = sum(tt[:l]) - sum(tt[l:])
    d2 = (sum(t * t for t in tt[:l]) - sum(t * t for t in tt[l:])) % p
    score = sum(f(x) for x in xx[:l]) - sum(f(x) for x in xx[l:])
    assert dt % p == score % (p * p) == 0
    J, k = dt // p, score // (p * p)
    assert J % q == k % q == 0
    assert (fd(r) * J + (3 * A * r + B) * d2 - k) % p == 0
    assert (k - fd(a) * J) % (q * q) == 0
    nonzero_j += int(J != 0)
    new_digit += int(k % (q * q) != 0)
    total += 1
    synthetic_score_kernel.add(k)
assert nonzero_j > 900 and new_digit > 200

# Translate actual integer representatives; use the genuine normalized lags above.
# The finite set Y is a synthetic host for testing the injection, not a claim
# that a near-six cubic input exists at this small scale.
base = [0, 1, 7, 23, 88]
top = [0, 1, 6, 13, 29, 169, 177]
Y = {a + p * p * z for a, z in product(base, top)}
Y0 = {s for s in Y if s % (p * p) == 7}
p_reps = {}
for s in Y:
    p_reps.setdefault(s % (p * p), s)
q_reps = {}
for s in Y0:
    q_reps.setdefault(((s - 7) // (p * p)) % (q * q), s)
both = {s + t for s, t in product(p_reps.values(), q_reps.values())}
assert len({s % ((p * q) ** 2) for s in both}) == len(p_reps) * len(q_reps)
groups = defaultdict(list)
for k in synthetic_score_kernel:
    groups[k % (q * q)].append(k)
translate_count = 0
for group in groups.values():
    translated = {s + p * p * k for s, k in product(both, group)}
    assert len(translated) == len(both) * len(group)
    translate_count += len(translated)

# True cube fixtures: verify every actual two-face reading, and both expressions
# for the third coefficient of the genuine cubic. The score third difference
# is not silently set to zero on arbitrary cubes.
cube_count, triangle_eq = 0, 0
while cube_count < 400:
    r, a = rng.randrange(p), rng.randrange(q)
    if (3 * A * r + B) % p == 0:
        continue
    linear = [q * rng.randrange(1, p) for _ in range(3)]
    quadratic = [p * q * rng.randrange(-8, 9) for _ in range(3)]
    base_x = root(r, a, rng.randrange(10))
    base_t = (base_x - r) // p
    edges = list(combinations(range(3), 2))
    t = {
        v: base_t + sum(linear[i] * v[i] for i in range(3)) +
        sum(b * v[i] * v[j] for (i, j), b in zip(edges, quadratic))
        for v in product((0, 1), repeat=3)
    }
    x = {v: r + p * u for v, u in t.items()}
    assert all(z % q == a for z in x.values())
    F = {v: f(z) for v, z in x.items()}
    two_faces = []
    for (i, j), coef in zip(edges, quadratic):
        verts = [v for v in t if all(v[k] == 0 for k in range(3) if k not in (i, j))]
        dt = sum((-1) ** sum(v) * t[v] for v in verts)
        df = sum((-1) ** sum(v) * F[v] for v in verts)
        assert dt == coef and df % (p * p) == 0
        c, k = dt // p, df // (p * p)
        assert (k - fd(a) * c) % (q * q) == 0
        d = (k - fd(r) * c) % p
        assert d == 2 * (3 * A * r + B) * linear[i] * linear[j] % p != 0
        two_faces.append((c, d))
    third = sum((-1) ** (3 - sum(v)) * F[v] for v in F)
    assert third % (2 * p**3) == 0
    br = (3 * A * r + B) % p
    B3 = third // (2 * p**3) * pow(linear[0] * linear[1] * linear[2] % p, -1, p)
    expression = 2 * br * br * sum(c * pow(d, -1, p) for c, d in two_faces) + 3 * A
    assert (B3 - expression) % p == 0
    triangle_eq += int(expression % p == 0)
    cube_count += 1
assert triangle_eq != cube_count

# The leading coefficient of the cleared triangle expression is nonzero
# for every choice of 0..3 nonzero c's over a good characteristic.
for _ in range(300):
    cs = [rng.randrange(p) if rng.randrange(2) else 0 for _ in range(3)]
    ks = [rng.randrange(1, p) for _ in range(3)]
    good_L = [L for L in range(p) if all((k-c*L) % p for c, k in zip(cs, ks))]
    hits = [
        L for L in good_L
        if (2*(3*A*L+B*B-3*A*C) *
            sum(c * pow((k-c*L) % p, -1, p) for c, k in zip(cs, ks)) + 3*A) % p == 0
    ]
    assert len(hits) <= sum(bool(c) for c in cs)
print(f"{total} true mixed Taylor records, {nonzero_j} nonzero carries, {new_digit} essential q^2 digits")
print(f"{translate_count} representative translations; {cube_count} true triangles, {triangle_eq} modular zeros")

# Rationally moving direction family, including algebraic central slopes.
# For fixed J, D0, k, clear denominators implicitly by skipping poles.
trials = 0
for numerator, denominator in [
    (lambda r: 1, lambda r: 1),
    (lambda r: r, lambda r: 1),
    (lambda r: 1, fd),
    (lambda r: 3*A*r+B, fd),
    (lambda r: r*r + 3, lambda r: r*r*r - 2),
]:
    for _ in range(120):
        J, D0, k = (rng.randrange(p) for i in range(3))
        if J == D0 == 0:
            continue
        roots = 0
        for r in range(p):
            U, V = numerator(r) % p, denominator(r) % p
            br = (3*A*r+B) % p
            if not (U and V and br):
                continue
            roots += int(((fd(r)*J - k)*V*V + br*U*U*D0) % p == 0)
        assert roots <= 8  # degrees: (2+6) and (1+4)
        trials += 1
assert trials > 570
print(f"{trials} bounded-degree moving-slope polynomial checks")
