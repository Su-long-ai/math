import sympy as sp

edges = [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
match_of = {
    (0,1):0, (2,3):0,
    (0,2):1, (1,3):1,
    (0,3):2, (1,2):2,
}
signs = [
    [-1,-1,1,1],
    [-1,1,-1,1],
    [-1,1,1,-1],
]
other_columns = [(1,2),(0,2),(0,1)]

def grid_matrix(kappa, pairs):
    roots = [[None]*3 for _ in range(4)]
    for e,(x,y) in zip(edges,pairs):
        m = match_of[e]
        i,j = e
        roots[i][m] = sp.Integer(x)
        roots[j][m] = sp.Integer(y)

    assert all(all(v is not None for v in row) for row in roots)

    a = [
        [sp.Rational(1, 3*roots[i][m]**2 + kappa) for m in range(3)]
        for i in range(4)
    ]
    z = [
        [roots[i][m]*a[i][m] for m in range(3)]
        for i in range(4)
    ]

    rows = []

    for m,(u,v) in enumerate(other_columns):
        row = [sp.Integer(0)]*6
        for i in range(1,4):
            row[i-1] = signs[m][i]*(a[i][u]-a[i][v])
        row[3+u] = -sum(signs[m][i]*a[i][u] for i in range(4))
        row[3+v] = +sum(signs[m][i]*a[i][v] for i in range(4))
        rows.append(row)

    for m,(u,v) in enumerate(other_columns):
        row = [sp.Integer(0)]*6
        for i in range(1,4):
            row[i-1] = 2*signs[m][i]*(z[i][u]-z[i][v])
        row[3+u] = -2*sum(signs[m][i]*z[i][u] for i in range(4))
        row[3+v] = +2*sum(signs[m][i]*z[i][v] for i in range(4))
        rows.append(row)

    return roots, sp.Matrix(rows)

fixtures = [
    (
        0,
        [(39,32),(29,2),(30,8),(3,13),(1,4),(27,26)],
        [
            [39,29,30],
            [32,1,3],
            [27,2,13],
            [26,4,8],
        ],
        sp.Rational(231102402684067, 127242913993127106969600),
    ),
    (
        1,
        [(2,-8),(-11,-20),(-27,-23),(-31,-33),(-3,20),(-24,7)],
        [
            [2,-11,-27],
            [-8,-3,-31],
            [-24,-20,-33],
            [7,20,-23],
        ],
        sp.Rational(-1727118389671658379, 2695007264179313371030614781),
    ),
]

for kappa,pairs,expected_grid,expected_det in fixtures:
    roots, M = grid_matrix(kappa,pairs)
    assert [[int(x) for x in row] for row in roots] == expected_grid
    det = sp.factor(M.det())
    assert det == expected_det
    assert det != 0
    print("kappa =", kappa)
    print("grid =", expected_grid)
    print("det =", det)

print("switch-critical 4x3 incidence-grid witnesses: PASS")
