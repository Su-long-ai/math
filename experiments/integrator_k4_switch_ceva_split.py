import sympy as sp

edges = [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
J = sp.symbols("J01 J02 J03 J12 J13 J23")
Q = sp.symbols("Q01 Q02 Q03 Q12 Q13 Q23")
variables = list(J) + list(Q)
idx = {e:i for i,e in enumerate(edges)}

def maps(kappa):
    d = {}
    x = {}
    for e in edges:
        i = idx[e]
        j, q = J[i], Q[i]
        d[e] = (j**4 + 3*q**2 + 4*kappa*j**2)/(4*j)
        x[e] = (q/j - j)/2

    g = [
        d[(0,1)] + d[(1,2)] - d[(0,2)],
        d[(0,1)] + d[(1,3)] - d[(0,3)],
        d[(0,2)] + d[(2,3)] - d[(0,3)],
    ]

    v = [sp.Integer(0), d[(0,1)], d[(0,2)], d[(0,3)]]
    b = {}
    for e in edges:
        i, j = e
        b[e] = v[i] - (x[e]**3 + kappa*x[e])

    t = [
        b[(2,3)] - b[(0,1)],
        b[(1,3)] - b[(0,2)],
        b[(1,2)] - b[(0,3)],
    ]

    cj = [
        J[1]-J[3]+J[4]-J[2],
        J[0]+J[3]+J[5]-J[2],
        J[0]+J[4]-J[5]-J[1],
    ]
    cq = [
        Q[1]-Q[3]+Q[4]-Q[2],
        Q[0]+Q[3]+Q[5]-Q[2],
        Q[0]+Q[4]-Q[5]-Q[1],
    ]

    fixed_position = g + v[1:] + cj + cq
    switched = g + t + cj + cq
    return fixed_position, switched

witnesses = [
    (
        0,
        [(39,32),(29,2),(30,8),(3,13),(1,4),(27,26)],
        sp.Integer(-131292933458184),
        sp.Rational(168473651556684843, 385),
        sp.Rational(-12163284351793, 3649395666840),
    ),
    (
        1,
        [(2,-8),(-11,-20),(-27,-23),(-31,-33),(-3,20),(-24,7)],
        sp.Integer(-254602357939440),
        sp.Rational(21493028849247304272, 3565),
        sp.Rational(-7107483085068553, 300151258615775),
    ),
]

for kappa, pairs, expected_f, expected_g, expected_ratio in witnesses:
    subs = {}
    for i, (x, y) in enumerate(pairs):
        subs[J[i]] = y-x
        subs[Q[i]] = y*y-x*x

    F, G = maps(kappa)
    det_f = sp.factor(sp.Matrix(F).jacobian(variables).subs(subs).det())
    det_g = sp.factor(sp.Matrix(G).jacobian(variables).subs(subs).det())

    assert det_f == expected_f
    assert det_g == expected_g
    assert sp.factor(det_g/det_f) == expected_ratio
    assert det_f != 0 and det_g != 0 and expected_ratio != 0

    print("kappa =", kappa)
    print("  fixed-position determinant =", det_f)
    print("  switched determinant =", det_g)
    print("  switch-coordinate factor =", expected_ratio)

print("K4 switch/Ceva critical split witnesses: PASS")
