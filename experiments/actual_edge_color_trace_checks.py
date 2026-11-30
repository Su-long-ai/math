"""Four-edge chronology versus independent actual edge colors on multigraphs."""
from itertools import product
import numpy as np


def run():
    rng = np.random.default_rng(83017)
    for run in range(18):
        p, q, n = int(rng.integers(2, 4)), int(rng.integers(2, 4)), 5
        e = []
        for _ in range(n):
            X = np.zeros((p+q, p+q), dtype=complex)
            i, j = int(rng.integers(p)), p + int(rng.integers(q))
            X[i, j] = np.exp(2j*np.pi*int(rng.integers(17))/17)
            X[j, i] = np.conj(X[i, j])
            e.append(X)
        square_sum = np.sum([X@X for X in e], axis=0)
        assert np.allclose(square_sum, np.diag(np.diag(square_sum)))
        V = np.trace(square_sum @ square_sum).real
        H = np.sum(e, axis=0)
        centered = 0
        color_total = 0
        for ages in product(range(4), repeat=n):
            mats = [np.zeros_like(H) for i in range(4)]
            for i, color in enumerate(ages):
                mats[color] += e[i]
            color_total += np.trace(mats[0] @ mats[1] @ mats[2] @ mats[3])
            centered += np.trace(np.linalg.matrix_power(mats[0]-H/4, 4))
        actual = sum(np.trace(e[i] @ e[j] @ e[k] @ e[l])
                     for i, j, k, l in product(range(n), repeat=4)
                     if len({i, j, k, l}) == 4)
        assert abs(actual - color_total * 4**4/4**n) < 1e-9
        assert abs(actual.imag) < 1e-9
        assert centered.real/4**n <= 3*V + 1e-9
    print("18 actual multigraphs: exact chronological edge-color expansion and variance bound")


if __name__ == '__main__':
    run()
