"""Exact arithmetic fixtures for notes/marked-classes-exact-versus-congruence.md.
No numerical evidence here asserts the asymptotic inverse or its residual.
Run directly with Python 3.8+ (standard library only).
"""
from fractions import Fraction as Fr
from itertools import combinations
from math import comb, gcd

A = (484, 1587, 243, 1600)
B = (4389228, -557271, -6356119, 0)
SIGNS = (1, 1, -1, -1)
PAIRS = ((0, 2), (1, 3), (0, 3), (1, 2))
D0 = 341175620251648000000


def roots(t, g):
    return tuple(ai * t + bi * g for ai, bi in zip(A, B))


def affine_table():
    coeffs = [sum(e * comb(3, j) * ai**j * bi**(3-j)
                  for e, ai, bi in zip(SIGNS, A, B)) for j in range(4)]
    assert coeffs == [D0, 0, 0, 0]
    assert sum(e * ai for e, ai in zip(SIGNS, A)) == 228
    seen = set()
    for i, j in PAIRS:
        t = Fr(B[j] - B[i], A[i] - A[j])
        vals = roots(t, 1)
        assert vals[i] == vals[j]
        absvals = {abs(v) for v in vals}
        assert len(absvals) == 3 and 0 not in absvals
        assert not (seen & absvals)
        seen |= absvals
        print("contact", i+1, j+1, "t/G =", t, "; values =", *vals)
    own = tuple(z % 433 for z in roots(36, 1))
    assert own == (11, 409, 409, 11) and D0 % 433 == 0
    print("own 433:", own)


def crt(r1, m1, r2, m2):
    assert gcd(m1, m2) == 1
    return (r1 + m1 * (((r2-r1) * pow(m1, -1, m2)) % m2)) % (m1*m2)


def step(w, t):
    return (t+w)**3-t**3


def lifted_carry():
    p, q, s, u, v = 5, 11, 17, 11, 34
    H = u+v
    # Independent integer d in the prescribed CRT level, not the missing F.
    d = 70305 + 3*p*q*s*71239
    assert d % p == 0 and gcd(d, q*s) == 1
    N = H * (4*d-H**3) // 3
    assert 3*N == H*(4*d-H**3)
    xp_q, y_s = 1, 7
    def centres(ell):
        return [i for i in range(1, ell) if
                (3*H*i*i-(4*d-H**3)) % ell == 0 and (i-H)*(i+H)%ell]
    wq, ws = centres(q)[0], centres(s)[0]
    y_q = ((wq - H)*pow(2, -1, q)) % q
    xp_s = ((ws - H)*pow(2, -1, s)) % s

    yq2 = [y_q+j*q for j in range(q)
           if (step(u, xp_q)+step(v, y_q+j*q)-d) % (q*q) == 0]
    xps2 = [xp_s+j*s for j in range(s)
            if (step(u, xp_s+j*s)+step(v, y_s)-d) % (s*s) == 0]
    assert len(yq2) == len(xps2) == 1
    xp0 = crt(xp_q, q, xps2[0], s*s)
    xp = next(xp0+j*q*s*s for j in range(1, p+1)
              if ((xp0+j*q*s*s)*(xp0+j*q*s*s+u)) % p)
    x = xp + u
    y0 = crt(crt(yq2[0], q*q, y_s, s), q*q*s, x % p, p)
    mod = p*(q*s)**2
    carries = []
    for j in range(12):
        y = y0+j*p*s*q*q
        yp = y+v
        F = step(u, xp)+step(v, y)
        assert (F-d) % mod == 0
        C = (F-d)//mod
        assert 4*(d+C*mod)-u**3-v**3 == 3*(u*(2*xp+u)**2+v*(2*y+v)**2)
        assert (x-y)%p == (yp-xp)%p == 0
        assert gcd(x*xp*y*yp, p*q*s) == 1
        assert len({z*z % (q*s) for z in (x, xp, y, yp)}) == 4
        assert N % q == (H*(2*y+v))**2 % q
        assert N % s == (H*(2*xp+u))**2 % s
        carries.append(C)
    assert 0 not in carries and len(set(carries)) == 12
    print("p,q,s =", p,q,s, "; prescribed d =", d, "; H =", H,
          "; roots (x,x',y,y') =", (x, xp, y0, y0+v),
          "; first actual F =", d+carries[0]*mod, "; mod =", mod,
          "; twelve distinct nonzero carries =", carries)


if __name__ == "__main__":
    affine_table()
    lifted_carry()
