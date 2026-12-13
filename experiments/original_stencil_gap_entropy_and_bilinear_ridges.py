"""Finite calibration only: common-field rank and gap menus."""
from itertools import combinations


def cubic(a, p):
    return (a**3 + 2 * a + 3) % p


def eval_word(word, tap, p):
    out = 0
    for digit in reversed(word):
        out = (out * tap + digit) % p
    return out


def augmented_column_is_dependent(p, taps, model):
    """Test consistency of the ridge linear system over F_p."""
    basis = {}
    for a in range(p):
        for b in range(p):
            word = model(a, b, p)
            row = {i * p + eval_word(word, tap, p): 1 for i, tap in enumerate(taps)}
            value = cubic(a, p)
            while row:
                pivot = min(row)
                factor = row[pivot]
                if pivot not in basis:
                    unit = pow(factor, -1, p)
                    basis[pivot] = ({j: x * unit % p for j, x in row.items()}, value * unit % p)
                    break
                other, rhs = basis[pivot]
                for j, x in other.items():
                    residue = (row.get(j, 0) - x * factor) % p
                    if residue:
                        row[j] = residue
                    else:
                        row.pop(j, None)
                value = (value - factor * rhs) % p
            else:
                if value:
                    return False
    return True


def nonlinear(a, b, p):
    del p
    return (a, b, b * b, a * b)


def planar(a, b, p):
    del p
    return (a, 0, 0, a * b + 3 * b * b + 2 * b)


def earlier_linear_read(a, b, p):
    return (a, b, b * b, cubic(a, p))


def equal_constant_gaps(p, model):
    return {
        tuple((x - y) % p for x, y in zip(model(a, b, p), model(a, c, p)))
        for a in range(p)
        for b in range(p)
        for c in range(p)
        if b != c
    }


for p in (17, 23, 29):
    taps = tuple(range(1, 11))
    assert len({tap**3 % p for tap in taps}) == 10
    negative = next(
        stencil for stencil in combinations(taps, 4)
        if not augmented_column_is_dependent(p, stencil, nonlinear)
    )
    for stencil in combinations(taps[:6], 4):
        assert augmented_column_is_dependent(p, stencil, planar)
        assert augmented_column_is_dependent(p, stencil, earlier_linear_read)
    new_gaps = equal_constant_gaps(p, nonlinear)
    old_gaps = equal_constant_gaps(p, earlier_linear_read)
    assert len(new_gaps) == p * p * (p - 1)
    assert len(old_gaps) == p * (p - 1)
    print(
        f"p={p}: nonlinear rank gap at {negative}; 30 positive stencil "
        f"controls; equal-constant gap counts {len(new_gaps)} vs {len(old_gaps)}"
    )
