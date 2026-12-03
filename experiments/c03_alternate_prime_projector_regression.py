#!/usr/bin/env python3
"""Finite regression for C03 checkpoint 02."""

import cmath


def P(x: int) -> int:
    return x**3 + x


def ep(p: int, z: int) -> complex:
    return cmath.exp(2j * cmath.pi * (z % p) / p)


def projector(p: int, d: int) -> complex:
    return sum(ep(p, xi * d) for xi in range(p)) / p


def main() -> None:
    p = 13
    x, y, xp, yp = 1, 2, 11, 12
    u, v, up, vp = 3, 5, 8, 10

    outer = (x, v, up, yp)
    inner = (y, u, vp, xp)
    assert set(outer).isdisjoint(set(inner))

    U0hat = (x, yp)
    V0hat = (y, xp)
    U1hat = (up, v)
    V1hat = (vp, u)
    assert set(U0hat + U1hat) == set(outer)
    assert set(V0hat + V1hat) == set(inner)

    T = lambda q: P(q[0]) + P(q[1])
    d0 = T(U0hat) - T(V0hat)
    d1 = T(U1hat) - T(V1hat)
    assert (d0, d1) == (390, -390)
    assert d0 % p == 0 and d1 % p == 0

    assert abs(projector(p, d0) - 1) < 1e-12
    assert abs(projector(p, d1) - 1) < 1e-12
    assert abs(projector(p, d0 + 1)) < 1e-12

    xi = 7
    outer_phase = ep(p, xi * T(U0hat))
    inner_phase = ep(p, xi * T(V0hat))
    direct = ep(p, xi * d0)
    assert abs(outer_phase * inner_phase.conjugate() - direct) < 1e-12
    assert abs(abs(outer_phase) - 1) < 1e-12
    assert abs(abs(inner_phase) - 1) < 1e-12

    print("C03 alternate-prime Fourier projector regression: PASS")
    print("d0,d1 =", d0, d1)


if __name__ == "__main__":
    main()
