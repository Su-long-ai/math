#!/usr/bin/env python3
"""Exact physical A04 covariance atom with nonzero paired B04 voltage.

P(X)=X^3+X, p=11.

Two within-row transitions have the same nonzero quotient-lift carry K.
The A04 covariance switch produces opposite exact crossed levels and
zero-sum quotient lifts, exactly as required.

Both crossed B09 transitions lie on the nonzero paired-phase chart.
Nevertheless their voltage coordinates v=1/(alpha-1) are different, and
neither natural signed two-edge multi-level voltage vanishes mod p.

This is a regression against treating the A01/A04 covariance identity
itself as a universal B04 zero-voltage projector.
"""

P = lambda x: x**3 + x
p = 11


def centered_residue(a):
    r = a % p
    return r if r <= (p - 1) // 2 else r - p


def chord(x, y):
    omega = P(x) - P(y)
    g = centered_residue(omega)
    k = (omega - g) // p
    return {
        "x": x, "y": y, "omega": omega,
        "g": g, "k": k, "j": x - y,
    }


def inv(a):
    a %= p
    assert a
    return pow(a, p - 2, p)


def b09_phases(src, tgt):
    x, y = src["x"], src["y"]
    z, w = tgt["x"], tgt["y"]
    j = (x - y) % p
    jp = (z - w) % p
    g = src["omega"] % p
    h = tgt["omega"] % p
    delta = (g - h) % p
    alpha = j * inv(jp) % p
    lam = ((1 - delta * inv(g)) * alpha - inv(alpha)) % p

    k = (z - x) % p
    kp = (w - y) % p
    rho = (P(z) - P(x)) % p
    assert k and kp and rho and (rho + delta) % p
    beta = k * inv(kp) % p
    mu = (beta * (1 + delta * inv(rho)) - inv(beta)) % p

    paired_sum = ((x - w) * (y - z) * (x + w - y - z)) % p
    voltage = jp * inv(j - jp) % p
    return alpha, lam, mu, delta, paired_sum, voltage


def main():
    # Row g=3.
    c = chord(22, 25)
    cp = chord(9, 18)

    # Row h=5.
    d = chord(8, 7)
    dp = chord(4, 3)

    roots = [
        c["x"], c["y"], cp["x"], cp["y"],
        d["x"], d["y"], dp["x"], dp["y"],
    ]
    assert len(set(roots)) == 8

    assert c["g"] == cp["g"] == 3
    assert d["g"] == dp["g"] == 5

    K1 = c["k"] - cp["k"]
    K2 = d["k"] - dp["k"]
    assert K1 == K2 == 12

    # A04 covariance switch: (c,d) and (d',c').
    t_plus = c["omega"] - d["omega"]
    t_minus = dp["omega"] - cp["omega"]
    assert t_plus == -5150
    assert t_minus == 5150
    assert t_plus == -t_minus

    delta_centered = centered_residue(c["g"] - d["g"])
    kp = (t_plus - delta_centered) // p
    km = (t_minus + delta_centered) // p
    assert delta_centered == -2
    assert kp == -468 and km == 468
    assert kp + km == 0

    ph_plus = b09_phases(c, d)
    ph_minus = b09_phases(dp, cp)

    # (alpha, lambda, mu, delta, paired_sum, voltage)
    assert ph_plus == (8, 10, 2, 9, 2, 8)
    assert ph_minus == (6, 6, 4, 2, 9, 9)

    # Both transitions are fully nonzero in the local paired-phase chart.
    assert ph_plus[1] and ph_plus[2] and ph_plus[4]
    assert ph_minus[1] and ph_minus[2] and ph_minus[4]

    v_plus = ph_plus[5]
    v_minus = ph_minus[5]
    assert v_plus != v_minus
    assert (v_plus + v_minus) % p != 0

    # The exact multi-level B04 all-unity voltage on the two-edge pair
    # can use either traversal orientation.  Since t_minus=-t_plus,
    # the two natural signed combinations are proportional to v+ - v-
    # and v+ + v-.  Both are nonzero here.
    assert (t_plus * v_plus + t_minus * v_minus) % p != 0
    assert (t_plus * v_plus - t_minus * v_minus) % p != 0

    print("PASS: physical generic covariance atom has no automatic zero-voltage projector.")
    print("v_plus=", v_plus, "v_minus=", v_minus,
          "t_plus mod p=", t_plus % p)


if __name__ == "__main__":
    main()
