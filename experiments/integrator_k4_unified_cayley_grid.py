import sympy as sp

signs = [
    [-1,-1,1,1],
    [-1,1,-1,1],
    [-1,1,1,-1],
]
pairs = [(1,2),(0,2),(0,1)]

def L(vals):
    rows = []
    for m,(u,v) in enumerate(pairs):
        row = [sp.Integer(0)]*6
        for i in range(1,4):
            row[i-1] = signs[m][i]*(vals[i][u]-vals[i][v])
        row[3+u] = -sum(signs[m][i]*vals[i][u] for i in range(4))
        row[3+v] = +sum(signs[m][i]*vals[i][v] for i in range(4))
        rows.append(row)
    return sp.Matrix(rows)

def grid_det(kappa, roots):
    a = [[sp.Rational(1,3*roots[i][m]**2+kappa) for m in range(3)] for i in range(4)]
    z = [[roots[i][m]*a[i][m] for m in range(3)] for i in range(4)]
    return sp.factor(sp.Matrix.vstack(L(a), 2*L(z)).det())

# Pure cube: w=1/r.
roots0 = [
    [39,29,30],
    [32,1,3],
    [27,2,13],
    [26,4,8],
]
w = [[sp.Rational(1,r) for r in row] for row in roots0]
mode0 = sp.Matrix.vstack(L([[x*x for x in row] for row in w]), L(w))
pred0 = sp.factor(sp.Rational(8,3**6)*mode0.det())
actual0 = grid_det(0, roots0)
assert pred0 == actual0
assert actual0 == sp.Rational(231102402684067,127242913993127106969600)

# kappa=1: zeta=(1+c r)/(1-c r), c^2=-3.
roots1 = [
    [2,-11,-27],
    [-8,-3,-31],
    [-24,-20,-33],
    [7,20,-23],
]
c = sp.sqrt(-3)
zeta = [[sp.simplify((1+c*r)/(1-c*r)) for r in row] for row in roots1]

# Verify the one-root coefficient identities entrywise.
for i in range(4):
    for m in range(3):
        r = sp.Integer(roots1[i][m])
        q = zeta[i][m]
        assert sp.simplify(
            sp.Rational(1,3*r*r+1) - (q + 1/q + 2)/4
        ) == 0
        assert sp.simplify(
            sp.Rational(r,3*r*r+1) - (q - 1/q)/(4*c)
        ) == 0

mode1 = sp.Matrix.vstack(
    L(zeta),
    L([[sp.simplify(1/x) for x in row] for row in zeta]),
)
scale1 = (-sp.Rational(1,4)/c)**3
pred1 = sp.simplify(scale1*mode1.det())
actual1 = grid_det(1, roots1)
assert sp.simplify(pred1-actual1) == 0
assert actual1 == sp.Rational(
    -1727118389671658379,
    2695007264179313371030614781,
)

print("unified Cayley-grid critical identities: PASS")
print("pure-cube grid determinant:", actual0)
print("kappa=1 grid determinant:", actual1)
