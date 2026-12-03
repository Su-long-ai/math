import random
import sympy as sp

edges = [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]

A = {e: sp.symbols(f"A{e[0]}{e[1]}") for e in edges}
B = {e: sp.symbols(f"B{e[0]}{e[1]}") for e in edges}

M = sp.zeros(6, 6)
for row, (i, j) in enumerate(edges):
    if j:
        M[row, j - 1] += A[(i, j)]
        M[row, 3 + j - 1] += B[(i, j)]
    if i:
        M[row, i - 1] -= A[(i, j)]
        M[row, 3 + i - 1] -= B[(i, j)]

def bracket(e, f):
    return A[e] * B[f] - B[e] * A[f]

ceva = (
    bracket((0,2),(1,2))
    * bracket((0,1),(1,3))
    * bracket((0,3),(2,3))
    -
    bracket((0,1),(1,2))
    * bracket((0,3),(1,3))
    * bracket((0,2),(2,3))
)

assert sp.expand(M.det() - ceva) == 0

# Existing twelve-distinct-root witness from the coupled-curl checkpoint.
kappa = 1
v = [0, -530, -6678, 7520]
pairs = [
    (2, -8),
    (-11, -20),
    (-27, -23),
    (-31, -33),
    (-3, 20),
    (-24, 7),
]

def P(x):
    return x**3 + kappa * x

roots = [z for pair in pairs for z in pair]
assert len(set(roots)) == 12

subs = {}
phys = {}
for e, (x, y) in zip(edges, pairs):
    i, j = e
    d = v[j] - v[i]
    assert P(y) - P(x) == d
    J = y - x
    Q = y*y - x*x
    assert J**4 + 3*Q**2 + 4*kappa*J**2 - 4*d*J == 0
    Ae = 4 * J * (kappa - 3*x*y)
    Be = 6 * Q
    subs[A[e]] = Ae
    subs[B[e]] = Be
    phys[e] = (J, x + y, kappa - 3*x*y)

det_witness = int(M.det().subs(subs))
assert det_witness == 133839530467113900441600

# Check the physical bracket factorization.
def D(e, f):
    Je, Se, Ue = phys[e]
    Jf, Sf, Uf = phys[f]
    return Ue * Sf - Se * Uf

rhs_phys = 24**3
for e in edges:
    rhs_phys *= phys[e][0]
rhs_phys *= (
    D((0,2),(1,2)) * D((0,1),(1,3)) * D((0,3),(2,3))
    -
    D((0,1),(1,2)) * D((0,3),(1,3)) * D((0,2),(2,3))
)
assert rhs_phys == det_witness

# Check the 3x3 direction-network determinant.
N3 = sp.Matrix([
    [-bracket((0,1),(1,2)), bracket((0,2),(1,2)), 0],
    [-bracket((0,1),(1,3)), 0, bracket((0,3),(1,3))],
    [0, -bracket((0,2),(2,3)), bracket((0,3),(2,3))],
])
assert sp.expand(N3.det() - ceva) == 0

# Generic five-slope decoder regression.
rng = random.Random(20261204)
checked = 0
for _ in range(10000):
    r01, r02, r03, r12, r13 = [sp.Rational(rng.randint(-20, 20), rng.randint(1, 9)) for _ in range(5)]
    L = (r12 - r02) * (r13 - r01)
    R = (r12 - r01) * (r13 - r03)
    if L == 0 or R == 0 or L == R or r03 == r02:
        continue
    r23 = sp.cancel((L*r03 - R*r02) / (L - R))
    lhs = (r12-r02)*(r13-r01)*(r23-r03)
    rhs = (r12-r01)*(r13-r03)*(r23-r02)
    assert sp.cancel(lhs-rhs) == 0
    checked += 1
    if checked >= 500:
        break

assert checked == 500

print("symbolic K4 determinant = tangent-Ceva factor: PASS")
print("twelve-root witness determinant:", det_witness)
print("generic five-slope decoder samples:", checked)
