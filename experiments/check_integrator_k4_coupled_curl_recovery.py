import sympy as sp

kappa = 1
v = [0, -530, -6678, 7520]
edges = [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
pairs = [
    (2,-8),
    (-11,-20),
    (-27,-23),
    (-31,-33),
    (-3,20),
    (-24,7),
]

def P(x):
    return x**3 + kappa*x

roots = [z for pair in pairs for z in pair]
assert len(set(roots)) == 12

rows = []
for (i,j),(x,y) in zip(edges,pairs):
    d = v[j]-v[i]
    assert P(y)-P(x) == d
    J = y-x
    Q = y*y-x*x
    assert J**4 + 3*Q**2 + 4*kappa*J**2 - 4*d*J == 0
    A = 4*J*(kappa-3*x*y)
    B = 6*Q
    row = [0]*6
    if j:
        row[j-1] += A
        row[3+j-1] += B
    if i:
        row[i-1] -= A
        row[3+i-1] -= B
    rows.append(row)

M = sp.Matrix(rows)
det = int(M.det())
assert det == 133839530467113900441600
assert det != 0
print("coupled K4 curl-gradient Jacobian determinant:", det)
