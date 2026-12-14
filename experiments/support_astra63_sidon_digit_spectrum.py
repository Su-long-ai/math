"""Finite integer checks for the Sidon digit projected spectrum countermodel."""
from collections import Counter
from itertools import combinations, combinations_with_replacement, product
from math import prod


def block(b):
    """Pairs of genuine integer digits, including the true standard remainders."""
    return [(2 * b * j + j * j % b,
             2 * b * (j ** 3 % b) + j ** 6 % b) for j in range(b)]


def energy(counts):
    return sum(c * c for c in counts.values())


def add_words(counts, alphabet, mod=None, weights=None):
    out = Counter()
    if weights is None:
        weights = [1] * len(alphabet)
    for (r, z), count in counts.items():
        for ((a, b), weight) in zip(alphabet, weights):
            v = (r + a) % mod if mod is not None else r + a
            out[v, z + b] += count * weight
    return +out if all(v >= 0 for v in out.values()) else out


def score_words(values, k):
    c = Counter({0: 1})
    for _ in range(k):
        d = Counter()
        for a, count in c.items():
            for b in values:
                d[a+b] += count
        c = d
    return c


def crt(values, moduli):
    total = prod(moduli)
    return sum(x * (total // q) * pow(total // q, -1, q)
               for x, q in zip(values, moduli)) % total


def test_sidon_and_polynomial_labels():
    for b in (5, 11, 17):
        digits = block(b)
        for column in (0, 1):
            z = [d[column] for d in digits]
            sums = [x+y for x, y in combinations_with_replacement(z, 2)]
            assert len(set(sums)) == len(sums)
            assert energy(score_words(z, 2)) == 2*b*b-b
        assert all(z // (2*b) == j**3 % b and z % (2*b) == j**6 % b
                   for j, (_, z) in enumerate(digits))


def test_finite_four_coordinate_gate():
    b = 11
    digits = block(b)
    m = 607
    # Directly check the bounded lists used in the finite-field argument;
    # this does not try to test the asymptotic Weil estimate.
    for i, j, k, ell in product(range(b), repeat=4):
        R = digits[i][0] + digits[j][0] - digits[k][0] - digits[ell][0]
        Z = digits[i][1] + digits[j][1] - digits[k][1] - digits[ell][1]
        if R % m or Z:
            continue
        assert (i*i + j*j - k*k - ell*ell) % b == R % b
        assert (i**6+j**6-k**6-ell**6) % b == 0
        assert abs((i+j-k-ell)-R/(2*b)) < 2
        c = sum((digits[t][1] // (2*b))*sign
                for t, sign in ((i,1),(j,1),(k,-1),(ell,-1)))
        assert abs(c) < 2


def test_true_convolutions_and_crt():
    b, radix = 5, 1024
    moduli = (127, 131)
    digit = block(b)
    idx = list(product(range(b), repeat=2))
    a = [(crt([digit[i][0], digit[j][0]], moduli),
          digit[i][1]+radix*digit[j][1]) for i, j in idx]
    assert len(set(x for x, _ in a)) == len(a)
    assert len(set(z for _, z in a)) == len(a)
    assert all(x % moduli[0] == digit[i][0] and
               x % moduli[1] == digit[j][0]
               for (x, _), (i, j) in zip(a, idx))
    assert max(z for _, z in digit)*4 < radix

    global_joint = Counter({(0, 0): 1})
    global_signed = Counter({(0, 0): 1})
    local_joint = [Counter({(0, 0): 1}) for _ in moduli]
    weights = [(-1)**(i+j) for i, j in idx]
    for k in range(1, 5):
        global_joint = add_words(global_joint, a)
        global_signed = add_words(global_signed, a, weights=weights)
        local_joint = [add_words(c, digit, mod) for c, mod
                       in zip(local_joint, moduli)]
        local_score = score_words([z for _, z in digit], k)
        true_score = Counter()
        for (x, z), c in global_joint.items():
            true_score[z] += c
        separated = Counter({x+radix*y: c*d for x, c in local_score.items()
                             for y, d in local_score.items()})
        assert true_score == separated
        assert energy(true_score) == energy(local_score)**2
        assert energy(global_signed) <= energy(global_joint)
        assert energy(global_joint) <= prod(energy(c) for c in local_joint)
        # Stronger exact CRT domination on every raw-residue and score row.
        for (x, z), c in global_joint.items():
            z0, z1 = z % radix, z // radix
            assert c <= (local_joint[0][x % moduli[0], z0] *
                         local_joint[1][x % moduli[1], z1])
    # A true one-axis chord already violates polynomial divisibility.
    x0, z0 = a[0]
    x1, z1 = a[b]
    assert (x1-x0) % moduli[1] == 0
    assert (z1-z0) % moduli[1] != 0
    return energy(true_score)


def test_same_carry_rectangle():
    digits = block(5)
    moduli = (127, 131)
    M = prod(moduli)
    A = [crt([a,0], moduli) for a, _ in digits]
    B = [crt([0,a], moduli) for a, _ in digits]
    count = 0
    for rows in combinations(range(len(A)), 3):
        for cols in combinations(range(len(B)), 3):
            i = sorted(rows, key=A.__getitem__)
            j = sorted(cols, key=B.__getitem__)
            i = i[:2] if A[i[1]]+B[j[1]] < M else i[1:]
            j = j[:2] if A[sorted(rows, key=A.__getitem__)[1]]+B[j[1]] < M else j[1:]
            c = [(A[x]+B[y])//M for x, y in product(i, j)]
            assert len(set(c)) == 1
            x, b, d, e = [(A[h]+B[k]) % M for h, k in product(i,j)]
            h, k = b-x, d-x
            assert h and k and e == x+h+k
            cube_defect = x**3-b**3-d**3+e**3
            assert cube_defect == 3*h*k*(2*x+h+k)
            assert cube_defect
            score_defect = (digits[i[0]][1] + 1024*digits[j[0]][1]
                            - digits[i[0]][1] - 1024*digits[j[1]][1]
                            - digits[i[1]][1] - 1024*digits[j[0]][1]
                            + digits[i[1]][1] + 1024*digits[j[1]][1])
            assert score_defect == 0
            count += 1
    return count


if __name__ == "__main__":
    test_sidon_and_polynomial_labels()
    test_finite_four_coordinate_gate()
    T = test_true_convolutions_and_crt()
    rects = test_same_carry_rectangle()
    print(f"PASS: exact two-digit T8={T}, {rects} same-carry rectangles; "
          "Sidon, four-coordinate carry gate, and integer/modular joint counts.")
