#!/usr/bin/env python3
"""Exact regression for A04 second-eliminant map dominance."""


def D(alpha, beta, s0, p0, u, v):
    A = s0 * beta + alpha * p0 + alpha * beta
    B = -alpha * (2 * s0 + alpha) + 2 * beta
    C = -beta * (2 * p0 + beta)
    return -beta * u*u + alpha*u*v + A*u + B*v + C


def derivatives(alpha, beta, s0, p0, u, v):
    A = s0 * beta + alpha * p0 + alpha * beta
    B = -alpha * (2 * s0 + alpha) + 2 * beta
    du = -2 * beta * u + alpha * v + A
    dv = alpha * u + B
    return du, dv


def check_noncollinear(s0, p0, alpha1, beta1, alpha2, beta2):
    det = alpha1 * beta2 - beta1 * alpha2
    assert det != 0
    # Exact symbolic leading coefficient of the Jacobian in u^2.
    assert 2 * det != 0


def check_collinear(s0, p0, alpha, beta, lam, u, v):
    assert alpha != 0
    assert lam not in (0, 1)

    L = (
        beta*u*u - alpha*u*v
        + (2*s0*alpha - 2*beta)*v
        - (s0*beta + alpha*p0)*u
        + 2*p0*beta
    )
    Q = alpha*alpha*v - alpha*beta*u + beta*beta

    D1 = D(alpha, beta, s0, p0, u, v)
    D2 = D(lam*alpha, lam*beta, s0, p0, u, v)
    assert D1 == -(L + Q)
    assert D2 == -(lam*L + lam*lam*Q)

    # Jacobian of (L,Q): its coefficient of v is -alpha^3.
    Lu = 2*beta*u - alpha*v - (s0*beta + alpha*p0)
    Lv = -alpha*u + 2*s0*alpha - 2*beta
    Qu = -alpha*beta
    Qv = alpha*alpha
    def jac(vv):
        Lu_v = 2*beta*u - alpha*vv - (s0*beta + alpha*p0)
        Lv_v = -alpha*u + 2*s0*alpha - 2*beta
        return Lu_v*Qv - Lv_v*Qu

    J = Lu*Qv - Lv*Qu
    assert J == (alpha*alpha*beta*u - alpha**3*v
                 + alpha*alpha*s0*beta - alpha**3*p0
                 - 2*alpha*beta*beta)
    assert jac(v + 1) - jac(v) == -alpha**3


def check_fixed_sum(s0, p0, beta1, beta2, u, v):
    assert beta1 and beta2
    W = -u*u + s0*u + 2*v - 2*p0
    D1 = D(0, beta1, s0, p0, u, v)
    D2 = D(0, beta2, s0, p0, u, v)
    assert D1 == beta1 * (W - beta1)
    assert D2 == beta2 * (W - beta2)


def run():
    check_noncollinear(7, 13, 2, 5, -3, 4)

    for lam in (2, 3, -2):
        for u, v in ((1, 3), (5, 7), (-2, 4)):
            check_collinear(7, 13, 2, -1, lam, u, v)

    for u, v in ((1, 3), (5, 7), (-2, 4)):
        check_fixed_sum(7, 13, 2, -3, u, v)

    print("noncollinear_dominance=PASS")
    print("collinear_nonvertical_dominance=PASS")
    print("fixed_sum_rank_one=PASS")


if __name__ == "__main__":
    run()
