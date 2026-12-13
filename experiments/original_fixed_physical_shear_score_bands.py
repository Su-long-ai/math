"""Finite identities only, not the physical projection or the analytic supply."""
from cmath import exp, pi
from fractions import Fraction
from math import gcd, isqrt
from collections import Counter


def trimmed(a):
    a = list(a)
    while a and a[-1] == 0:
        a.pop()
    return a


def add(a, b):
    return trimmed(
        (a[i] if i < len(a) else 0) + (b[i] if i < len(b) else 0)
        for i in range(max(len(a), len(b)))
    )


def mul(a, b):
    c = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            c[i + j] += x * y
    return trimmed(c)


def power(a, k):
    out = [1]
    for _ in range(k):
        out = mul(out, a)
    return out


def val(a, x):
    out = 0
    for b in reversed(a):
        out = out * x + b
    return out


trials = 0
for lam in (1, -2):
    for origin, step in ((37, 12), (31, 9), (53, 18)):
        g0 = gcd(origin - lam, step)
        g1 = gcd(origin, step)
        for h in (1, 2, 3):
            gp = power([(origin - lam) // g0, step // g0], h)
            for j in (1, 2, 3):
                lp = power([origin, step], j)
                for c in (-3, 1, 4):
                    W = [4, -2, 3, 1]
                    J = add([c * g0**h * x for x in W], mul(lp, [2 * g0**h, 0, g0**h]))
                    for V, WW in (
                        (mul(gp, J), W),
                        (mul(gp, mul(lp, [2 * g0**h, g0**h])), mul(lp, [0] * h + [1, 3])),
                        ([], mul(lp, [1, 2, 3])),
                    ):
                        for s in range(1, 18):
                            p_s = origin + step * s
                            G_s = (p_s - lam) ** h
                            assert (val(V, s) - c * G_s * val(WW, s)) % (p_s**j * G_s) == 0
                        t = max(len(V), len(WW)) - 1
                        vt = V[t] if t < len(V) else 0
                        wt = WW[t] if t < len(WW) else 0
                        assert vt % ((step // g0) ** h) == 0
                        assert c * g0**h * wt % ((step // g1) ** j) == 0
                        trials += 1
print(f"{trials} sheared divisibility and highest pair index controls")


def turn(x):
    return exp((2j * pi) * float(x % 1))


def fejer(delta, period, order):
    return abs(sum(turn(Fraction(t * delta, period)) for t in range(order))) ** 2 / order


for p, h, j, c in ((5, 1, 1, 1), (7, 1, 2, -2), (5, 2, 1, 3), (11, 1, 1, -4)):
    G = (p - 1) ** h
    Pj = p**j
    assert gcd(G, Pj) == 1
    scores = [x**3 + 2 * x + 7 for x in range(8, 13)]
    weights = [1, 1j, -1, 1j, -1j]
    omega = 181
    H = 59
    period = omega * H
    u = [z // omega for z in scores]
    order = 6
    lhs = 0.0
    for alpha in range(Pj):
        for nu in range(G):
            for tau in range(1 - order, order):
                total = sum(
                    w * turn(
                        Fraction(alpha * (z - c * G * uz), Pj)
                        + Fraction(nu * z, G) + Fraction(tau * z, period)
                    )
                    for w, z, uz in zip(weights, scores, u)
                )
                lhs += (1 - abs(tau) / order) * abs(total) ** 4
    rhs = 0j
    words = [
        (
            a + b,
            u[i] + u[k],
            weights[i] * weights[k],
        )
        for i, a in enumerate(scores)
        for k, b in enumerate(scores)
    ]
    for z, uz, wz in words:
        for y, uy, wy in words:
            diff = z - y
            if (diff - c * G * (uz - uy)) % (Pj * G) == 0:
                rhs += wz * wy.conjugate() * fejer(diff, period, order)
    rhs *= Pj * G
    assert abs(lhs - rhs) <= 1e-8 * max(1, abs(lhs))
    print(f"tilted Fejer moment exact by orthogonality: p={p}, h={h}, j={j}, c={c}")

group, target = 7, 5
phi = [0, 1, 4, 1, 3, 0, 4]
sample = [0, 1, 4, 6]
for wanted in range(target):
    total = 0j
    for t in range(target):
        g = [turn(Fraction(t * z, target)) for z in phi]
        coeffs = [
            sum(g[x] * turn(Fraction(-nu * x, group)) for x in range(group)) / group
            for nu in range(group)
        ]
        assert abs(sum(abs(z) ** 2 for z in coeffs) - 1) < 1e-9
        for x in sample:
            K = sum(g[(x + y) % group] * g[y].conjugate() for y in range(group)) / group
            K_fourier = sum(abs(z)**2 * turn(Fraction(nu * x, group)) for nu, z in enumerate(coeffs))
            assert abs(K - K_fourier) < 1e-9
            total += turn(Fraction(-t * (phi[x] + wanted), target)) * K
    count = sum(
        (phi[(x + y) % group] - phi[x] - phi[y]) % target == wanted
        for x in sample for y in range(group)
    )
    assert abs(total - target * count / group) < 1e-8
print("cyclic autocorrelation Wiener 1 and signed defect averaging verified")

# Exact floor of sqrt(2)u with signed labels, avoiding float boundary tests.
for width in (1300, 8192, 17031):
    for m in (7, 17, 31, 46, 101):
        bins = Counter()
        for u in range(-width, width + 1):
            root = isqrt(2 * u * u)
            v = root if u >= 0 else -1 - root
            bins[(u % m, v % m)] += 1
        assert max(bins.values()) <= 10 * (1 + (2 * width + 1) / (m * m))
print("two real-scale spacing cap: 15 signed interval/period checks")

# Pair classes are disjoint, so their joint squared Fourier budget is a
# subcount of the unrestricted fourth budget (including nontrivial repeats).
for mod in (20, 36, 75):
    z_scores = [x ** 3 + 2 * x + 1 for x in range(7, 13)]
    labels = [0, 2, 1, 0, 2, 3]
    all_pairs = Counter()
    partition = [Counter() for _ in range(7)]
    for i, x in enumerate(z_scores):
        for k, y in enumerate(z_scores):
            residue = (x + y) % mod
            all_pairs[residue] += 1
            partition[labels[i] + labels[k]][residue] += 1
    joint = sum(v * v for group in partition for v in group.values())
    unrestricted = sum(v * v for v in all_pairs.values())
    assert joint <= unrestricted
    numerically = 0.0
    for group in partition:
        for a in range(mod):
            value = sum(count * turn(Fraction(a * residue, mod)) for residue, count in group.items())
            numerically += abs(value) ** 2
    assert abs(numerically - mod * joint) < 1e-8
print("disjoint true pair classes: exact squared budgets on three moduli")
