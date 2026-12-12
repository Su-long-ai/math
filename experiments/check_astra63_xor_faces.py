"""Finite exact and spectral checks for the XOR/cross-shore positive supplier."""
from collections import defaultdict
from itertools import combinations, permutations, product
from cmath import exp
from math import lcm, pi, prod, isclose

PLUS = (0, 3, 5, 6)
MINUS = (1, 2, 4, 7)
PR = (2, 3, 5, 7)
QBANK = (2, 3)


def unpack(a, b):
    s = [0] * 8
    for i, x in zip(PLUS, a):
        s[i] = x
    for i, x in zip(MINUS, b):
        s[i] = x
    return s


def marks(s):
    u, v, w, x = [s[j] - s[j + 1] for j in (0, 2, 4, 6)]
    assert u - v - w + x == 0
    r = s[0] - s[2] - s[4] + s[6]
    return (u - v, u - w, r, -v - w), (s[0] - s[2], s[1] - s[3])


def quartets(scores, increasing=False):
    out = defaultdict(list)
    selection = combinations(scores, 4) if increasing else product(scores, repeat=4)
    for a in selection:
        out[sum(a)].append(a)
    return out


def exact(scores):
    n4 = n5 = n8 = 0
    groups = quartets(scores)
    t8 = sum(len(b) ** 2 for b in groups.values())
    for bk in groups.values():
        for a, b in product(bk, repeat=2):
            s = unpack(a, b)
            t, (da, db) = marks(s)
            for i, j in combinations((0, 1, 3), 2):
                if t[2] == t[i] == t[j] == 0:
                    assert len({abs(s[m] - s[m + 1]) for m in (0, 2, 4, 6)}) == 1
            assert (da - db) == t[0]
            if any(ti % p for ti, p in zip(t, PR)):
                continue
            n4 += 1
            n5 += sum(p * q for p, q in product(QBANK, repeat=2) if da % p == db % q == 0)
            all_pairs = (da, db, s[4] - s[6], s[5] - s[7])
            n8 += prod(sum(q for q in QBANK if d and d % q == 0) for d in all_pairs)
            if all(all_pairs) and t[0] == t[2] == 0:
                assert len(set(all_pairs)) == 1
            if t[2] == t[3] == 0:
                assert len({s[0]+s[6],s[2]+s[4],s[1]+s[7],s[3]+s[5]}) == 1
    return t8, n4, n5 / len(QBANK) ** 2, n8 / len(QBANK) ** 4


def spectral(scores):
    p1, p2, p3, p4 = PR
    base = lcm(*PR, *QBANK)
    # Exact cyclic orthogonality: no nonzero possible signed sum is a multiple of N.
    N = base * (4 * (max(scores) - min(scores)) // base + 1)
    F = [sum(exp(2j * pi * ((h * x) % N) / N) for x in scores) for h in range(N)]
    qoffs = [u * (N // q) for q in QBANK for u in range(q)]
    # There is no score repetition in this numerical alphabet. Thus the
    # zero-difference binary coefficient at two different angles is F(a-b).
    bank_size = len(QBANK)
    qnorm = len(qoffs)
    def w(a,b):
        return (sum(F[(a+t) % N] * F[(b+t) % N].conjugate() for t in qoffs)
                - qnorm * F[(a-b) % N]) / bank_size
    floor = sum(w(h,h).real ** 4 for h in range(N)) / N
    sums = [0., 0., 0.]
    for th in range(N):
        for i0, i1, j0, j1, v in product(range(p1), range(p1), range(p2), range(p2), range(p4)):
            st00 = th + i0 * (N // p1) + j0 * (N // p2)
            st01 = th + i0 * (N // p1) + j1 * (N // p2) + v * (N // p4)
            st10 = th + i1 * (N // p1) + j0 * (N // p2) + v * (N // p4)
            st11 = th + i1 * (N // p1) + j1 * (N // p2)
            g4 = g5 = g8 = 0j
            for k in range(p3):
                h = k * (N // p3)
                a, b, c, d = st00+h, st01+h, st10+h, st11+h
                lower = F[c % N].conjugate() * F[d % N]
                g4 += F[a % N] * F[b % N].conjugate() * lower
                g5 += sum(F[(a+t) % N] * F[(b+t) % N].conjugate() for t in qoffs) * lower
                g8 += w(a,b) * w(d,c)
            sums[0] += abs(g4 / p3) ** 2
            sums[1] += abs(g5 / (p3 * len(QBANK))) ** 2
            sums[2] += abs(g8 / p3) ** 2
    denominator = N * p1 ** 2 * p2 ** 2 * p4
    return [s / denominator for s in sums] + [floor]


scores = [x**3 + 2*x for x in range(1, 7)]
t8, j4, j5, j8 = exact(scores)
s4, s5, s8, floor = spectral(scores)
assert isclose(j4, s4, rel_tol=2e-10, abs_tol=2e-8), (j4, s4)
assert isclose(j5, s5, rel_tol=2e-10, abs_tol=2e-8), (j5, s5)
assert isclose(j8, s8, rel_tol=2e-10, abs_tol=2e-8), (j8, s8)
assert prod(PR) * min(j4, j5) >= t8
assert prod(PR) * s8 >= floor - 1e-5, (prod(PR)*s8, floor)
print("cyclic orthogonality/positivity:", {"T8": t8, "J4": j4, "J5": j5, "J8_centered": j8, "centered_floor": round(floor,5)})


def proper(s):
    if len(set(s)) != 8:
        return False
    signed = [x if j in PLUS else -x for j, x in enumerate(s)]
    return not any(sum(c) == 0 for k in range(1, 5) for c in combinations(signed, k))


# An actual fifth-scale family: A=[1,N], f=x^3. Cauchy on its true four sums
# gives T8 >= N^8/(4N^3+1) uniformly in N. Find a strict arithmetic witness at
# one finite parameter, then verify that the fourth observation is not automatic.
witness = None
scores2 = [x**3 for x in range(1, 21)]
for bk in quartets(scores2, increasing=True).values():
    for a0, b0 in combinations(bk, 2):
        if set(a0).intersection(b0):
            continue
        for a, b in product(permutations(a0), permutations(b0)):
            s = unpack(a, b)
            t, ds = marks(s)
            if not all(t) or not all(ds):
                continue
            if any(ti % p for ti, p in zip(t[:3], PR[:3])) or t[3] % PR[3] == 0:
                continue
            if proper(s):
                witness = (s, t, ds)
                break
        if witness:
            break
    if witness:
        break
assert witness is not None
print("fifth-scale A=[1,20], genuine proper word with 3 marks and rejected XOR:", witness)
