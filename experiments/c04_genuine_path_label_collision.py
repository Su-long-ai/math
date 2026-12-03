"""Abstract weighted regression for C04 checkpoint 46.

Checks the exact support theorem:
if each relative-label colour class has bipartite degree <=D, then
sum_h rho(h)^2 <= D * j * p.
"""

from collections import defaultdict


def check():
    left_w = [1.0, 0.5, 0.25, 0.125]
    right_w = [0.8, 0.4, 0.2, 0.1]

    # Joint labels; each absolute label has multiplicity <=2.
    gl = [(0, 1), (1, 2), (0, 1), (2, 3)]
    gr = [(1, 2), (2, 4), (1, 2), (3, 6)]

    # Actual retained support only; deliberately not Cartesian complete.
    edges = [(0, 0), (0, 1), (1, 1), (1, 3), (2, 2), (3, 0), (3, 3)]

    def rel(a, b):
        # Toy direct-product group Z_5 x Q^x represented symbolically:
        # additive difference and rational multiplicative ratio.
        return ((b[0] - a[0]) % 5, b[1] / a[1])

    rho = defaultdict(float)
    deg_l = defaultdict(lambda: defaultdict(int))
    deg_r = defaultdict(lambda: defaultdict(int))

    p_mass = 0.0
    for i, j in edges:
        h = rel(gl[i], gr[j])
        w = left_w[i] * right_w[j]
        rho[h] += w
        p_mass += w
        deg_l[h][i] += 1
        deg_r[h][j] += 1

    D = 0
    for h in rho:
        D = max(
            D,
            max(deg_l[h].values(), default=0),
            max(deg_r[h].values(), default=0),
        )

    j_mass = sum(w * w for w in left_w) + sum(w * w for w in right_w)
    collision = sum(v * v for v in rho.values())

    assert collision <= D * j_mass * p_mass + 1e-12
    print("PASS:", collision, "<=", D * j_mass * p_mass)


if __name__ == "__main__":
    check()
