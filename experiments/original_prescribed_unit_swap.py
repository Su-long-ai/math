"""Check exact two-digit filtering on literal integer roots, not generated residues."""
from collections import Counter, defaultdict
from itertools import product
from math import tau
from cmath import exp


def phase(r, q):
    return exp(1j * tau * (r % q) / q)


def score(x, k):
    return x**3 + k*x


def swap(P, Q):
    x, a = P
    y, b = Q
    return 3 * (x - a) * (y - b) * (x + a - y - b)


def regular(P, Q, p, k):
    x, a = P
    y, b = Q
    u, r = x + a, x - a
    v, s = y + b, y - b
    t = score(x, k) + score(a, k)
    t2 = score(y, k) + score(b, k)
    assert (t - t2) % (p*p) == 0
    J = (3*v*v + 3*s*s + 4*k)*(u-v) + 6*v*s*s
    return all(v0 % p for v0 in (t, r, s, u-v, J, b*b-u*b+u*u+k))


def exercise(p, k):
    q, D = p*p, p**4
    # Vary high digits and sign while retaining genuinely distinct residues mod p^2.
    X = [j + q*((13*j*j + j) % 41 - 20) for j in range(-9, 10)]
    assert len(X) == len({x % q for x in X})
    heads = defaultdict(list)
    head_score = {}
    for P in product(X, repeat=2):
        s = sum(score(x, k) for x in P)
        heads[s % q].append(P)
        head_score[P] = s
    scores = Counter(head_score.values())
    native = defaultdict(list)
    for P, s in head_score.items():
        for tail, tail_s in head_score.items():
            native[s + tail_s, s % q].append((P, tail))
    actual_words = Counter()
    signed_words = defaultdict(complex)
    for (z, mark), owners in native.items():
        for P, L in owners:
            for Q, R in owners:
                assert head_score[P]+head_score[L] == z == head_score[Q]+head_score[R]
                assert head_score[P] % q == mark == head_score[Q] % q
                actual_words[P, Q] += 1
                signed_words[P, Q] += phase(2*(head_score[R]-head_score[L]), 101)
    assert actual_words
    digits = (0, 1, p, p+1, q-1)
    filtered = dict.fromkeys(digits, 0j)
    reconstructed = dict.fromkeys(digits, 0j)
    kept = dropped = changed_good = 0
    for P, old_t in head_score.items():
        readings = {
            (swap(P, Q) % D, Q[0] % p)
            for Q in heads[old_t % q] if regular(P, Q, p, k)
        }
        lift = {(d % q, y): d for d, y in readings}
        assert len(lift) == len(readings)
        for Q in heads[old_t % q]:
            if regular(P, Q, p, k):
                assert (swap(P, Q) % D, Q[0] % p) in readings
        for b in digits:
            modes = [] if not readings else [
                (a, c, sum(phase(-a*d, D)*phase(-c*y, p)
                           for d, y in readings) / (D*p))
                for a in range(b, D, q) for c in range(p)
            ]
            for Q in heads[old_t % q]:
                d, y = swap(P, Q) % D, Q[0] % p
                target = lift.get((d % q, y))
                expected = 0j if target is None else phase(-b*((target-d)//q), q)/q
                if regular(P, Q, p, k):
                    assert target == d
                    assert abs(expected - 1/q) < 1e-12
                assert abs(expected) <= 1/q + 1e-12
                direct = sum(phase(-b*j, q)/q for j in range(q)
                             if ((d+j*q) % D, y) in readings)
                explicit = sum(w*phase(a*d, D)*phase(c*y, p) for a,c,w in modes)
                assert abs(direct-expected) < 1e-12
                assert abs(explicit-expected) < 1e-10
                filtered[b] += signed_words[P, Q]*direct
                reconstructed[b] += signed_words[P, Q]*explicit
                if b == 1:
                    if regular(P, Q, p, k):
                        kept += actual_words[P, Q]
                        changed_good += bool((swap(P, Q)//q) % q)
                    else:
                        dropped += actual_words[P, Q]
    assert all(abs(filtered[b]-reconstructed[b]) < 1e-6 for b in digits)
    assert sum(actual_words.values()) >= sum(v*v for v in scores.values())
    return kept, dropped, changed_good


counts = [exercise(p, k) for p, k in [(5, -2), (7, 5), (11, -3)]]
assert all(sum(row[i] for row in counts) > 0 for i in range(3)), counts
print("literal true-word counts (good, discarded, nontrivial upper digits):", counts)
print("PASS: primitive and imprimitive prescribed digits, exact lift and signed Fourier reconstruction")
