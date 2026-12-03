#!/usr/bin/env python3
"""C03 checkpoint 16: two-arm first-line and second-lift difference regression."""

from fractions import Fraction


def P(x):
    return x**3 + 2*x**2 + x


def dd(x, y):
    if x == y:
        # polynomial divided difference continued to the diagonal
        return 3*x*x + 4*x + 1
    return (P(x) - P(y)) // (x - y)


def check_instance(x0, w0, x1, w1, a, p0, p1, U0, U1, zs):
    C0 = x0 + a*w0 - p0*U0
    C1 = x1 + a*w1 - p1*U1
    if C0 != C1:
        return None
    C = C0

    vals = []
    for z in zs:
        y = C - a*z
        V0_num = dd(z, w0) - a*dd(x0, y)
        V1_num = dd(z, w1) - a*dd(x1, y)
        W = V0_num - V1_num
        vals.append((z, y, W))

    # W is affine in z, with predicted slope A[(w0-w1)+a^2(x0-x1)];
    # here leading cubic coefficient A=1.
    pred = (w0-w1) + a*a*(x0-x1)
    if len(vals) >= 2:
        obs = vals[1][2] - vals[0][2]
        dz = vals[1][0] - vals[0][0]
        assert obs == pred * dz
    return pred, vals


def main():
    # Nonresonant equal-slope coincident-line fixture.
    p0, p1, a = 13, 17, 2
    x0, w0 = 8, 3
    x1, w1 = 5, 7
    # choose U0, then solve U1 from coincident-line condition
    U0 = 1
    rhs = x0-x1 + a*(w0-w1)
    num = p0*U0 - rhs
    assert num % p1 == 0
    U1 = num // p1
    out = check_instance(x0,w0,x1,w1,a,p0,p1,U0,U1,[1,2,4])
    assert out is not None
    pred, vals = out
    assert pred != 0

    # Search a small exact resonant fixture with coincident first lines.
    found = None
    for a in range(2,5):
        for r in range(1,8):
            x1, w1 = 2, 40
            x0 = x1 + r
            w0 = w1 - a*a*r
            for p0 in (11,13,17):
                for p1 in (19,23,29):
                    for U0 in range(-20,21):
                        rhs = x0-x1 + a*(w0-w1)
                        num = p0*U0-rhs
                        if num % p1:
                            continue
                        U1=num//p1
                        out=check_instance(x0,w0,x1,w1,a,p0,p1,U0,U1,[1,2,3])
                        if out and out[0]==0:
                            found=(a,r,p0,p1,U0,U1,out[1])
                            break
                    if found: break
                if found: break
            if found: break
        if found: break
    assert found is not None
    Ws={row[2] for row in found[-1]}
    assert len(Ws)==1

    print("C03 two-arm resonance regression: PASS")
    print("nonresonant_predicted_W_slope =", pred)
    print("resonant_fixture =", found[:-1])
    print("resonant_constant_W =", next(iter(Ws)))


if __name__ == "__main__":
    main()
