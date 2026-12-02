#!/usr/bin/env python3
"""Exact regression for A04 opposite-row covariance switching."""


def centered(m, p):
    r = m % p
    return r if r <= (p - 1) // 2 else r - p


def row_lift(score, p):
    g = centered(score, p)
    assert (score - g) % p == 0
    return g, (score - g) // p


def check_covariance_switch(p, g, h, a, ap, b, bp, K,
                            zc, zcp, zd, zdp):
    assert p % 2 == 1
    assert g != h
    assert a - ap == K
    assert b - bp == K

    wc = g + p * a
    wcp = g + p * ap
    wd = h + p * b
    wdp = h + p * bp

    assert row_lift(wc, p) == (g, a)
    assert row_lift(wcp, p) == (g, ap)
    assert row_lift(wd, p) == (h, b)
    assert row_lift(wdp, p) == (h, bp)

    delta = centered(g - h, p)
    m = (g - h - delta) // p

    cross_plus = wc - wd
    cross_minus = wdp - wcp
    row_plus, k_plus = row_lift(cross_plus, p)
    row_minus, k_minus = row_lift(cross_minus, p)

    assert row_plus == delta
    assert row_minus == -delta
    assert k_plus == a - b + m
    assert k_minus == bp - ap - m
    assert k_plus + k_minus == 0

    covariance = zc * zcp.conjugate() * zd.conjugate() * zdp
    switched = (zc * zd.conjugate()) * (zdp * zcp.conjugate())
    assert abs(covariance - switched) < 1e-10


def check_same_orientation(p, g, h, a, ap, b, bp, K):
    assert a - ap == K and b - bp == K
    wc, wcp = g + p*a, g + p*ap
    wd, wdp = h + p*b, h + p*bp
    delta = centered(g - h, p)
    m = (g - h - delta) // p

    cross1 = wc - wdp
    cross2 = wd - wcp
    row1, k1 = row_lift(cross1, p)
    row2, k2 = row_lift(cross2, p)
    assert row1 == delta and row2 == -delta
    assert k1 + k2 == 2*K


def run():
    p = 31
    check_covariance_switch(
        p=p, g=7, h=-5, a=10, ap=6, b=3, bp=-1, K=4,
        zc=1+2j, zcp=2-1j, zd=-1+3j, zdp=2+4j
    )
    check_covariance_switch(
        p=p, g=-14, h=12, a=-3, ap=-8, b=9, bp=4, K=5,
        zc=2+1j, zcp=-1+2j, zd=3-2j, zdp=1-4j
    )
    check_same_orientation(p, 7, -5, 10, 6, 3, -1, 4)
    print("opposite_rows_zero_sum_lifts=PASS")
    print("same_orientation_lift_sum=PASS")
    print("rank_one_coefficient_switch=PASS")


if __name__ == "__main__":
    run()
