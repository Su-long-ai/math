P = 47

q = [
    ((0, 4), (1, 10)),
    ((1, 10), (17, 19)),
]
d = [
    ((18, 12), (33, 32)),
    ((30, 28), (18, 12)),
]

W = [[6, 10], [27, 26]]
theta_plus = [[12, 7], [32, 5]]
theta_minus = [[46, 32], [5, 3]]

def inv(a):
    return pow(a % P, -1, P)

def epspow(a, eps):
    return a % P if eps == 1 else inv(a)

L = []
Qaff = []
for i, qi in enumerate(q):
    (x, y), (xp, yp) = qi
    rowL, rowQ = [], []
    for j, dj in enumerate(d):
        (u, v), (up, vp) = dj
        ell = (xp + yp + up + vp - x - y - u - v) % P
        assert ell != 0
        rowL.append(ell)
        rowQ.append((-W[i][j] * inv(6 * ell)) % P)
    L.append(rowL)
    Qaff.append(rowQ)

assert L == [[42, 26], [13, 44]]
assert Qaff == [[19, 15], [34, 38]]

expected = {
    (1, 1): ([[18, 20], [29, 37]], (8, 16)),
    (1, -1): ([[18, 35], [20, 4]], (25, 42)),
    (-1, 1): ([[7, 40], [39, 32]], (36, 9)),
    (-1, -1): ([[7, 23], [35, 6]], (42, 6)),
}

for signs, (matrix_expected, cross_expected) in expected.items():
    ep, em = signs
    R = []
    for i in range(2):
        row = []
        for j in range(2):
            den = epspow(theta_plus[i][j], ep) * epspow(theta_minus[i][j], em)
            row.append(Qaff[i][j] * inv(den) % P)
        R.append(row)
    assert R == matrix_expected
    cross = (R[0][0] * R[1][1] % P, R[0][1] * R[1][0] % P)
    assert cross == cross_expected
    assert cross[0] != cross[1]

print("verified A02 affine quotient is not a vertex gauge of any natural opposite B09 quotient-holonomy product")
