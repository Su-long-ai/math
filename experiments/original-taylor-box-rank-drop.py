"""Finite arithmetic checks of the local Taylor rank-drop receiver."""
from fractions import Fraction
from itertools import combinations
from math import factorial, prod


def cubic(x):
    return x**3 - 7*x


def det(rows):
    """Integer determinant by Bareiss with exact division."""
    a = [list(r) for r in rows]
    n = len(a)
    sign, prev = 1, 1
    for j in range(n - 1):
        if not a[j][j]:
            pivot = next((k for k in range(j + 1, n) if a[k][j]), None)
            if pivot is None:
                return 0
            a[j], a[pivot] = a[pivot], a[j]
            sign = -sign
        value = a[j][j]
        for k in range(j + 1, n):
            for ell in range(j + 1, n):
                numerator = a[k][ell]*value - a[k][j]*a[j][ell]
                assert numerator % prev == 0
                a[k][ell] = numerator // prev
            a[k][j] = 0
        prev = value
    return sign*a[-1][-1]


def matrix_minors(rows, col_prefix):
    cs = len(rows[0][1]) + col_prefix
    return (
        det([tuple(h**i for i in range(col_prefix)) + z for h, z in subrows])
        for subrows in combinations(rows, cs)
    )


def score(weights, z):
    return sum(a*b for a, b in zip(weights, z))


def normalize(data):
    offsets = [min(z[i] for _, z in data) for i in range(len(data[0][1]))]
    rows = [(h, tuple(v-off for v, off in zip(z, offsets))) for h, z in data]
    sizes = [1+max(z[i] for _, z in rows) for i in range(len(offsets))]
    return offsets, rows, sizes


def genuine_quad_fixture(rank, N=10**17, H=16):
    weights = (N+1, N) + tuple(mult*N for mult in range(2, rank))
    relation = (1, 1) + tuple(range(2, rank))
    assert len(weights) == len(relation) == rank
    data = []
    for h in range(1, H+1):
        u = h**3-7*h
        extra = (h % 3, (h*h//2) % 5)[:rank-2]
        v = 3*N*h+3*h*h-u-sum(a*b for a,b in zip(relation[2:], extra))
        data.append((h, (u, v, *extra)))
    offsets, rows, sizes = normalize(data)
    a = cubic(N)+score(weights, offsets)
    C = score(relation, offsets)
    K = max(Fraction(abs(weights[i]), prod(sizes[:i]+sizes[i+1:])) for i in range(rank))
    assert K > factorial(rank+3) * H**6
    assert K < N*H**3 and K < N*N*H  # lower degree determinant estimates don't suffice
    assert any(matrix_minors(rows, 1)), "the complete actual coordinate roster must have full affine rank"
    assert any(matrix_minors(rows, 2)), "the quadratic dependence must not already be affine in h"
    minors = list(matrix_minors(rows, 3))
    assert minors and not any(minors)
    for h, z in rows:
        assert cubic(N+h) == a + score(weights, z)
        q_h = 3*N*h+3*h*h-C
        assert q_h == score(relation, z)
        for i in range(rank):
            exact_modified_score = relation[i]*cubic(N+h) - weights[i]*q_h
            reduced = relation[i]*a + sum(
                (relation[i]*weights[j]-weights[i]*relation[j])*z[j]
                for j in range(rank) if j != i
            )
            assert exact_modified_score == reduced

    if rank == 2:
        # Each of the four-row overlaps is independent, and all consecutive
        # five-row minors vanish; one quadratic relation spans many R=4 bins.
        assert rows[-1][0] - rows[0][0] > 3*4
        for j in range(len(rows)-3):
            four = rows[j:j+4]
            assert any(det([(1,h,h*h,z[i]) for h,z in four]) for i in (0,1))
        for j in range(len(rows)-4):
            assert rows[j+4][0] - rows[j][0] == 4
            assert list(matrix_minors(rows[j:j+5], 3)) == [0]
    print(f"rank={rank}, real rows={len(rows)}, verified integer minors={len(minors)}, "
          f"polynomial-degree=2, exact coordinate eliminations={rank * len(rows)}")


def no_tilt_control(N=110, H=16, modulus=7):
    rows = [
        (h, (cubic(N+h) % modulus, cubic(N+h)//modulus))
        for h in range(1, H+1)
    ]
    assert all(cubic(N+h) == u+modulus*v for h,(u,v) in rows)
    assert any(matrix_minors(rows, 3)), "true cubic membership without tilt should not force a rank drop"
    print(f"no-tilt control: {len(rows)} real modular-digit rows; full local mixed rank")


def saturated_shear_checks():
    # These are deliberately not tilt-exit fixtures: their nonzero minors
    # distinguish a genuine normalized basis identity from two zeros.
    count_nonzero = 0
    count = 0
    for c in (47,59,101,-127):
        for D in (3,5,6):
            basis = [
                (a,i,j)
                for a in range(3)
                for i in range(D//3 + 1)
                for j in range(D//3 + 1)
                if a+3*(i+j) <= D
            ]
            s = len(basis)
            for origin in (100,121,180):
                old_rows, new_scaled_rows = [], []
                for h in range(s):
                    value = cubic(origin+h)
                    u = value % abs(c)
                    v = (value-u)//c
                    assert value == u+c*v
                    old_rows.append(tuple(h**a * u**i * v**j for a,i,j in basis))
                    # c^j times h^a u^i (z'_r)^j; z'_r=h^3/c.
                    new_scaled_rows.append(tuple(h**(a+3*j) * u**i for a,i,j in basis))
                old = det(old_rows)
                new = det(new_scaled_rows)
                assert new == old*c**sum(j for _,_,j in basis)
                count_nonzero += bool(old)
                count += 1
    assert count_nonzero >= 12
    print(f"saturated shear exact determinant identities={count}, nonzero originals={count_nonzero}")


if __name__ == "__main__":
    for r in (2, 3, 4):
        genuine_quad_fixture(r)
    no_tilt_control()
    saturated_shear_checks()
