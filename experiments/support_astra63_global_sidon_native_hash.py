"""Exact native-square and independent-CRT fixtures, not a test of a real cubic bound."""

from collections import Counter
from itertools import product
from math import exp, log, pi
from random import Random


ELL = 5
RANK = 3
P, Q = 137, 149  # Both primes are 2 (mod 3).
RADIX = 1 << (64 * RANK * ELL**2).bit_length()


def fsquare(v):
    # Work in F_5[X]/(X^3+X+1); a cubic is irreducible iff it has no root.
    a = [0] * 5
    for i, x in enumerate(v):
        for j, y in enumerate(v):
            a[i + j] += x * y
    for k in (4, 3):
        a[k - 3] -= a[k]
        a[k - 2] -= a[k]
    return tuple(x % ELL for x in a[:RANK])


def digits(v):
    return tuple(2 * ELL * u + w for u, w in zip(v, fsquare(v)))


def collision_edges(values, primes):
    return sum(
        count * (count - 1) // 2
        for q in primes
        for count in Counter(v % q for v in values).values()
    )


def choose_roots(words, primes, modulus, base_modulus, phi, seed):
    rng = Random(seed)
    coeff, values = [], []
    for _ in range(64):
        coeff = [
            base_modulus * RADIX**j + rng.randrange(base_modulus)
            for j in range(RANK)
        ]
        values = [sum(c * z for c, z in zip(coeff, w)) for w in words]
        if collision_edges(values, primes) <= 2 * len(words):
            break
    else:
        raise AssertionError("Deterministic hash fixture failed")
    for j in range(1, RANK):
        assert 16 * RANK * ELL**2 * sum(coeff[:j]) < coeff[j]
    inv_cube = pow(3, -1, phi)
    candidates = []
    for _ in range(32):
        offset = rng.randrange(modulus)
        valid = []
        for word, value in zip(words, values):
            score = value + offset
            if any(score % q == 0 for q in primes):
                continue
            root = pow(score, inv_cube, modulus)
            assert pow(root, 3, modulus) == score % modulus
            if 10 * root >= modulus:
                valid.append((root, score, word))
        if len(valid) > len(candidates):
            candidates = valid
    assert len(candidates) >= len(words) // 2
    # Same-score-residue conflicts independently on each of the native primes.
    used = [set() for _ in primes]
    retained = []
    for root, score, word in candidates:
        residues = [root % q for q in primes]
        if any(res in seen for res, seen in zip(residues, used)):
            continue
        for res, seen in zip(residues, used):
            seen.add(res)
        retained.append((root, score, word))
    assert len(retained) >= len(words) // 4
    return coeff, retained


def add_words(left, right, sign=1):
    return tuple(x + sign * y for x, y in zip(left, right))


def check_moments(coeff, records, primes, mod):
    n = len(records)
    roots = [x for x, _, _ in records]
    scores = [y for _, y, _ in records]
    assert len(set(roots)) == len(set(scores)) == n
    for q in primes:
        assert len({x % q for x in roots}) == len({y % q for y in scores}) == n
    assert all(10 * x >= mod and pow(x, 3, mod) == y % mod for x, y, _ in records)

    r2 = Counter()
    addresses = {}
    for _, x, wx in records:
        for _, y, wy in records:
            z = x + y
            address = add_words(wx, wy)
            assert addresses.setdefault(z, address) == address
            r2[z] += 1
    assert max(r2.values()) <= 2
    deltas = Counter(x - y for x in scores for y in scores if x != y)
    assert len(deltas) == n * (n - 1) and max(deltas.values()) == 1
    t4 = sum(m*m for m in r2.values())
    assert t4 == 2 * n * n - n

    lag = Counter()
    lag_addr = {}
    for x, k in r2.items():
        for y, m in r2.items():
            d = x - y
            vector = add_words(addresses[x], addresses[y], -1)
            assert sum(c * z for c, z in zip(coeff, vector)) == d
            assert lag_addr.setdefault(d, vector) == vector
            lag[d] += k * m
    rr = Counter()
    for x, k in r2.items():
        for y, m in r2.items():
            rr[x + y] += k * m
    t8 = sum(v*v for v in lag.values())
    assert t8 == sum(v*v for v in rr.values())
    assert t8 * len(rr) >= n**8 and t8 <= 2 * n**6

    # Physical raw marginal of the lag distribution; every coefficient is an
    # actual square count. Verify the j=1 entropy lower using Hadamard's bound.
    p_lag = {d: c*c/t8 for d, c in lag.items()}
    assert abs(sum(p_lag.values()) - 1.0) < 1e-10
    variances = [
        sum(p_lag[d] * lag_addr[d][i]**2 for d in lag)
        for i in range(RANK)
    ]
    assert all(abs(sum(p_lag[d] * lag_addr[d][i] for d in lag)) < 1e-9
               for i in range(RANK))
    collision = sum(p*p for p in p_lag.values())
    entropy_lower = exp(-0.5 * sum(log(2 * pi * exp(1) * (v + 1/12))
                                   for v in variances))
    assert collision >= entropy_lower
    # For exact cubic scores with a single common shift, equality forces
    # score minus true cube to be the same integer on all matching letters.
    exact_offsets = Counter(y-x**3 for x, y, _ in records)
    assert max(exact_offsets.values()) < n
    print(
        f"PASS mod={mod} primes={primes} roots={n} T4={t4} T8={t8} "
        f"lag_types={len(lag)} collision={collision:.9g} "
        f"entropy_lower={entropy_lower:.9g} max_true_common_offset={max(exact_offsets.values())}"
    )


def choose_tensor_hash(words, primes, modulus, phi, seed):
    """Choose a finite specimen with the independent coordinate coefficients."""
    rng = Random(seed)
    features = [
        tuple(z // (2 * ELL) for z in w) + tuple(z % (2 * ELL) for z in w)
        for w in words
    ]
    lift_scale = 128 * RANK * ELL
    inner = 16 * ELL
    coeff, intermediate = [], []
    for _ in range(64):
        high = [modulus * lift_scale * RADIX**i for i in range(RANK)]
        coeff = [inner*h + rng.randrange(modulus) for h in high]
        coeff += [h + rng.randrange(modulus) for h in high]
        intermediate = [
            sum(c * x for c, x in zip(coeff, label)) for label in features
        ]
        if collision_edges(intermediate, primes) <= 2 * len(words):
            break
    else:
        raise AssertionError("Tensor hash fixture failed")
    inv_cube = pow(3, -1, phi)
    candidates = []
    for _ in range(32):
        offset = rng.randrange(modulus)
        valid = []
        for word, value in zip(features, intermediate):
            score = value + offset
            if any(score % q == 0 for q in primes):
                continue
            root = pow(score, inv_cube, modulus)
            if 10 * root >= modulus:
                valid.append((root, score, word))
        if len(valid) > len(candidates):
            candidates = valid
    assert len(candidates) >= len(words) // 2
    used = [set() for _ in primes]
    retained = []
    for root, score, word in candidates:
        residues = [root % q for q in primes]
        if any(res in seen for res, seen in zip(residues, used)):
            continue
        for res, seen in zip(residues, used):
            seen.add(res)
        retained.append((root, score, word))
    assert len(retained) >= len(words) // 4
    return coeff, retained[:48]


def true_and_modular_eighth(records, modulus):
    actual = [x**3 for x, _, _ in records]
    artificial = [y for _, y, _ in records]
    truths = Counter(x + y for x in actual for y in actual)
    true4 = Counter()
    for x, dx in truths.items():
        for y, dy in truths.items():
            true4[x + y] += dx * dy
    artificial2 = Counter(x + y for x in artificial for y in artificial)
    artificial4 = Counter()
    native4 = Counter()
    for x, dx in artificial2.items():
        for y, dy in artificial2.items():
            artificial4[x + y] += dx * dy
            native4[(x + y) % modulus] += dx * dy
    true_native4 = Counter()
    for value, count in true4.items():
        true_native4[value % modulus] += count
    assert true_native4 == native4
    true_t8 = sum(v*v for v in true4.values())
    artificial_t8 = sum(v*v for v in artificial4.values())
    grid_t8 = sum(v*v for v in native4.values())
    assert grid_t8 >= max(true_t8, artificial_t8)
    print(f"NATIVE equals on every residue mod={modulus} true={true_t8} "
          f"synthetic={artificial_t8} modular={grid_t8}")


def main():
    assert all((t**3 + t + 1) % ELL for t in range(ELL))
    assert P % 3 == Q % 3 == 2
    words = [digits(v) for v in product(range(ELL), repeat=RANK)]
    assert len(set(words)) == ELL**RANK
    native_cases = [
        ((P,), P*P, P, P*(P-1), 6321),
        ((P, Q), P*Q, P*Q, (P-1)*(Q-1), 6322),
    ]
    for primes, modulus, base, phi, seed in native_cases:
        coeff, records = choose_roots(words, primes, modulus, base, phi, seed)
        check_moments(coeff, records, primes, modulus)
        coeff, records = choose_tensor_hash(words, primes, modulus, phi, seed+100)
        check_moments(coeff, records, primes, modulus)
        true_and_modular_eighth(records, modulus)


if __name__ == "__main__":
    main()
