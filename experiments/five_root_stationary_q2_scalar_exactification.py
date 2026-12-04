#!/usr/bin/env python3
"""Exact regression for scalar-assisted q^2 ordinary-defect recovery.

Four physical roots in one q^2-cell give H=q^2*h0.  For an integral cubic P,
Taylor expansion implies
    Delta/q^2 == P'(r)*h0 (mod q^2).
If P'(r) is a q-unit and q^4 exceeds the physical H-height, h0 is recovered
as an exact integer.

The regression also checks the depressed-cubic rooted completion identity.
"""


def P(x):
    return 2*x**3 + 3*x**2 + 5*x + 7


def dP(x):
    return 6*x**2 + 6*x + 5


def centered_residue(z, m):
    z %= m
    if z > m//2:
        z -= m
    return z


def main():
    q = 11
    q2 = q*q
    r = 5
    ks = [1, 2, 3, 5]
    x, w, y, z = [r + q2*k for k in ks]

    H = x + w - y - z
    Delta = P(x) + P(w) - P(y) - P(z)

    assert H % q2 == 0
    assert Delta % q2 == 0
    assert dP(r) % q != 0

    h0 = H // q2
    recovered_mod = (Delta // q2) * pow(dP(r), -1, q2) % q2
    recovered = centered_residue(recovered_mod, q2)
    assert recovered == h0

    # Integral depression: X=3a*x+b for a=2,b=3.
    # F(X)=X^3 + kappa*X and its signed scalar is 27*a^2*Delta.
    a, b, c = 2, 3, 5
    kappa = 3*(3*a*c - b*b)
    X, W, Y, Z = [3*a*t+b for t in (x,w,y,z)]

    def F(t):
        return t**3 + kappa*t

    Hx = X + W - Y - Z
    scalar = F(X) + F(W) - F(Y) - F(Z)
    assert Hx == 3*a*H
    assert scalar == 27*a*a*Delta

    lhs = scalar - F(X) + F(X-Hx)
    rhs = 3*(Y+Z)*(W-Y)*(W-Z)
    assert lhs == rhs

    print(
        "PASS stationary q^2 scalar exactification:",
        f"H/q^2={h0}, recovered={recovered}, q^4={q**4}",
    )


if __name__ == "__main__":
    main()
