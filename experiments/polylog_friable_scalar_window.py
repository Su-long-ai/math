"""Exact checks for scalar addresses, binary slices and Laurent sign filters."""
from fractions import Fraction as Q
from math import comb, gcd, lcm


def H(h):
    return h//2 if h % 4 == 2 else h


def red(z, m):
    return z.numerator * pow(z.denominator, -1, m) % m


def address(z, h, r):
    # Determine one base-H digit at a time, including composite H.
    b = H(h)
    u = 0
    for j in range(r-1):
        m = b**(j+2)
        choices = [u + d*b**j for d in range(b)
                   if pow(1+b, u+d*b**j, m) == red(z, m)]
        assert len(choices) == 1
        u, = choices
    return u


def digits(u, D):
    z = abs(u)
    d = [int(z)]
    z -= d[0]
    for _ in range(D):
        z *= 2
        d.append(int(z))
        z -= d[-1]
    return [x if u >= 0 else -x for x in d]


def mul(f, g):
    out = [0]*(len(f)+len(g)-1)
    for i, a in enumerate(f):
        for j, b in enumerate(g):
            out[i+j] += a*b
    return out


def power(f, n):
    out = [1]
    for _ in range(n):
        out = mul(out, f)
    return out


def val(f, z):
    return sum(a*z**i for i, a in enumerate(f))


def check_digits():
    checks = 0
    for a in (-17, -4, 0, 8, 25):
        for D in (2, 5, 13, 25):
            u = Q(a, 7)
            d = digits(u, D)
            assert abs(val(d, Q(1, 2))-u) <= Q(1, 2**D)
            for k in range(7):
                for n in (0, 2, 11):
                    for j in range(4):
                        s = n**j*val(power(d, k)[:D+1], Q(1, 2))
                        M = D+20
                        assert abs(n**j*u**k-s) <= Q((k+1)*M**(j+k), 2**D)
                        checks += 1
    return checks


def scalar(h, r):
    b = H(h)
    ratios = [Q(-x, h-x) for x in range(1, h) if gcd(x, h) == 1]
    assert len(ratios) >= 2
    z = ratios[0]
    us = [address(z**n, h, r) for n in range(r+1)]
    assert all(u == n*us[1] % b**(r-1) for n, u in enumerate(us))
    if r >= 4:
        support = [Q(1)] + ratios
        assert len({address(t, h, r) for t in support}) == len(support)
    checks = 0
    # A signed finite difference kills all polynomials below the indicated
    # degree in the *unreduced* address n*us[1]. Check the reduced one too.
    for k in range(r):
        c = [(-1)**n*comb(r, n)*n**k for n in range(r+1)]
        m = r-k
        for j in range(m):
            assert sum(w*comb(u, j) for w, u in zip(c, us)) % b**(m-j) == 0
            checks += 1
        for a in range(-4, 5):
            assert red(sum(w*z**(a*n) for n, w in enumerate(c)), b**m) == 0
            checks += 1
    return checks


def laurent(lam, s):
    # The coefficients of Z^s P(Z) in ascending powers of Z.
    f = [(-1)**i*comb(s+i-1, i)/(1+lam)**(s+i) for i in range(s)]
    t = mul(power([1, 1], s), f)[:s]
    y = [Q(0)]*s
    for i, a in enumerate(t):
        for j, b in enumerate(power([-1, 1], i)):
            y[j] += a*b
    P = mul(power([lam, 1], s), y)
    assert len(P) == 2*s
    for i in range(s):
        assert sum(a*comb(j, i) for j, a in enumerate(P)) == comb(s, i)
        assert sum(a*comb(j, i)*(-lam)**(j-i)
                   for j, a in enumerate(P) if j >= i) == 0
    return P


def dual(h, r, s):
    b = H(h)
    m = b**r
    lam = Q(1)
    eps = Q(1, 8)
    # These rational units lie in the required clusters without rounding.
    rows = [Q(1), Q(9*h+1, 10*h+1), Q(10*h+1, 9*h+1),
            Q(1-5*h, 1+5*h), Q(1-6*h, 1+6*h)]
    assert all(abs(z-(1 if z > 0 else -lam)) <= eps for z in rows)
    P = laurent(lam, s)
    us = [address(z, h, r) for z in rows]
    checks = 0
    for theta in (Q(1, 3), Q(4, 5), Q(-2, 7)):
        coeff = [0]*r
        B = 0
        direct = [Q(0)]*len(rows)
        for a, qa in zip(range(-s, s), P):
            D = lcm(*((z**a).denominator for z in rows))
            assert gcd(D, b) == 1
            ma = round(theta*qa*m/D)
            ba = pow(1+b, a, m)
            for j in range(r):
                coeff[j] += ma*D*(ba-1)**j
            for i, z in enumerate(rows):
                q = D*z**a
                B = max(B, abs(q))
                direct[i] += ma*q/m
        assert all(c % b**j == 0 for j, c in enumerate(coeff))
        for i, (z, u) in enumerate(zip(rows, us)):
            F = Q(sum(c*comb(u, j) for j, c in enumerate(coeff)), m)
            assert (F-direct[i]).denominator == 1
            model = val(P, z)/z**s
            assert abs(direct[i]-theta*model) <= s*B/m
            target = theta*(z > 0)
            assert abs(F-target-round(F-target)) <= abs(theta)*abs(model-(z > 0))+s*B/m
            checks += 1
    return checks


if __name__ == "__main__":
    moduli = (3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 36, 42)
    print("integer digit-slice bounds:", check_digits())
    print("scalar congruences and powers:", sum(scalar(h, r) for h in moduli for r in range(2, 9)))
    for num in (1, 3, 7):
        for s in range(1, 12):
            laurent(Q(num, 3), s)
    print("Laurent jet fixtures:", 33)
    print("rounded modular phase checks:", sum(dual(h, 12, s)
          for h in (12, 15, 16, 18, 25, 30, 42) for s in range(1, 5)))
