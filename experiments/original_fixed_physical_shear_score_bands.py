"""Finite identities only, not the physical projection or the analytic supply."""
from cmath import exp, pi
from fractions import Fraction
from math import gcd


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
                lp = power([origin // g1, step // g1], j)
                for c in (-3, 1, 4):
                    W = [4, -2, 3, 1]
                    J = add([c * g0**h * x for x in W], mul(lp, [2, 0, 1]))
                    for V, WW in (
                        (mul(gp, J), W),
                        (mul(gp, mul(lp, [2, 1])), mul(lp, [0] * h + [1, 3])),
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
