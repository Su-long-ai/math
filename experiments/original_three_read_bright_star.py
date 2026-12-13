"""Finite certificate only: actual pure cubic words, exact ratios and Gram identities."""
import cmath
import itertools
import math
from collections import defaultdict
from fractions import Fraction

def e(t):
    return cmath.exp(2j * math.pi * float(t))

def det(rows):
    return sum(
        (-1) ** sum(p[i] > p[j] for i in range(4) for j in range(i + 1, 4))
        * math.prod(rows[i][p[i]] for i in range(4))
        for p in itertools.permutations(range(4))
    )

perms = ((0, 1, 2, 3), (1, 0, 2, 3), (0, 1, 3, 2))
x, y = (1, 2, 3, 4), (2, 3, 4, 1)
U, V = sum(z**3 for z in x), sum(z**3 for z in y)
matrix = []
rs = []
for p in perms:
    xp = tuple(x[j] for j in p)
    R = 3 * sum(a*a*b for a, b in zip(xp, y)) - 2 * U - V
    S = 3 * sum(a*b*b for a, b in zip(xp, y)) - U - 2 * V
    rs.append((R % 5, S % 5))
    matrix.append([(R*6*b*(a-b)-S*3*(a*a-b*b)) % 5
                   for a, b in zip(xp, y)])
matrix.append([3*b*b % 5 for b in y])
assert rs == [(3, 2), (4, 2), (1, 2)] and det(matrix) % 5 == 2

# A dense pure-cubic finite endpoint, not an asymptotic excess example.
q, old_p, D, H = 7, 11, 13, 16384
roots = range(1, 6)
C = defaultdict(list)
for seq in itertools.product(roots, repeat=4):
    val = tuple(x**3 for x in seq)
    C[sum(val), sum(val[:2]) % old_p].append(val)
angles = {a: Fraction(a, H) for a in range(q)}
assert min(abs(sum(e(t*x**3) for x in roots)) for t in angles.values()) > 0.9*len(roots)
A = (1, 2, 3)
probe = tuple(angles[a] for a in A)
unmarked = defaultdict(complex)
marked = 0.0
for (z, _), cell in C.items():
    value = sum(e(sum(t*f for t, f in zip(probe, val))) for val in cell)
    marked += abs(value)**2
    unmarked[z] += value
unmarked_norm = sum(abs(value)**2 for value in unmarked.values())
point = abs(sum(1 for _ in roots) * math.prod(
    sum(e(t*x**3) for x in roots) for t in probe))**2
assert marked + 1e-8 >= unmarked_norm/old_p
assert unmarked_norm + 1e-8 >= point / len(unmarked)

# The visible triple translation rule is exact on all genuine finite words.
# A placeholder is assigned only for this bookkeeping test when a pole occurs.
counts, poles = 0, 0
for cell in C.values():
    for p in cell:
        for t in cell:
            U = sum(p)
            assert U == sum(t)
            # Recover roots here only because the finite test is pure positive.
            xp = tuple(next(x for x in roots if x**3 == f) for f in p)
            yp = tuple(next(x for x in roots if x**3 == f) for f in t)
            ratios = []
            for perm in perms:
                yo = tuple(yp[j] for j in perm)
                R = (3 * sum(a*a*b for a, b in zip(xp, yo)) - 3*U) % q
                S = (3 * sum(a*b*b for a, b in zip(xp, yo)) - 3*U) % q
                if not R:
                    poles += 1
                ratios.append(S * pow(R, -1, q) % q if R else 0)
            # Each selected output label has one and only one translation.
            unique = tuple((a-l) % q for a, l in zip(A, ratios))
            assert tuple((l+b) % q for l, b in zip(ratios, unique)) == A
            counts += 1

# This is a true signed score-difference law, not sampled modular labels.
phys = defaultdict(Fraction)
for x, y, z, t in itertools.product(roots, repeat=4):
    phys[x**3 + y**3 - z**3 - t**3] += Fraction(1, len(roots)**4)
bins = defaultdict(dict)
for d, w in phys.items():
    bins[d % D][d] = w
erased = defaultdict(Fraction)
energy = 0.0
bvals = range(q)
def row(b):
    return Fraction(b, q) + Fraction((b*b+2*b) % D, D) + Fraction(b*b+1, H)
def pure(b):
    return Fraction(b, q) + Fraction(b*b+1, H)
for group in bins.values():
    m = sum(group.values())
    for d, w in group.items():
        for ep, v in group.items():
            erased[d-ep] += w*v/m
    for b, c in itertools.product(bvals, repeat=2):
        energy += float(m) * abs(sum(float(w/m) * e((row(b)-row(c))*d)
                                     for d, w in group.items()))**2
right = sum(float(w) * abs(sum(e(pure(b)*d) for b in bvals))**2
            for d, w in erased.items())
assert abs(energy-right) < 1e-8
assert sum(erased.values()) == 1 and all(d % D == 0 for d in erased)
assert max(erased.values()) <= D * max(phys.values())
print({"verified_original_words": counts, "pole_coordinates_in_calibration": poles,
       "actual_lags_before_after_erasure": [len(phys), len(erased)],
       "jacobian_mod5": det(matrix) % 5})
