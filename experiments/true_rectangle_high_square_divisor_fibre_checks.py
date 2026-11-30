"""Exact finite checks of native square-pitch score congruences.

Run: python experiments/true_rectangle_high_square_divisor_fibre_checks.py
The script checks both proved local pitches, CRT transport, and two actual
derivative-singular folded squares. It does not test asymptotic fibre bounds.
"""

from collections import defaultdict
from fractions import Fraction
from math import ceil, gcd


def vp(x, p):
    assert x != 0
    a = 0
    while x % p == 0:
        a += 1
        x //= p
    return a


def phi(x, k):
    return x**3 + 4*k*x


def local_pitch(p, e, k, fixed_k):
    if fixed_k:
        assert k != 0
        c = vp(3, p) + Fraction(vp(4*k, p), 2)
        return p**max(0, ceil(e-c/2))
    return p**ceil(Fraction(2*e, 3))


def check_local_classes():
    cases = 0
    for p in (2, 3, 5, 7, 11, 13):
        for e in range(1, 4 if p <= 5 else 3):
            modulus = p**(2*e)
            for k in (0, 1, -1, 3, 8, -9, -25, -36, -75, 121):
                checks = (False,) if k == 0 else (False, True)
                for fixed_k in checks:
                    pitch = local_pitch(p, e, k, fixed_k)
                    classes = defaultdict(set)
                    for x in range(modulus):
                        classes[phi(x, k) % modulus].add(x % pitch)
                    assert max(map(len, classes.values())) <= 3
                    cases += 1
    return cases


def check_crt(factors, D, k, q, b_mod_q, fixed_k):
    rho = 1
    pitch = q
    disc = -256*k**3 - 432*D**2
    assert disc != 0
    for p, e in factors:
        rho *= p**e
        pitch *= (p**(2*e) if disc % p
                  else local_pitch(p, e, k, fixed_k))
    assert gcd(q, rho) == 1
    solutions = [x for x in range(q*rho*rho)
                 if x % q == b_mod_q and (phi(x, k)-4*D) % (rho*rho) == 0]
    assert solutions
    classes = {x % pitch for x in solutions}
    assert len(classes) <= 3**len(factors)
    assert all(x % q == b_mod_q for x in classes)


def check_actual_square(roots, k, expected_D):
    p, q, rho = 7, 11, 5
    a, b, c, d = roots
    A, B = a+d, b+c
    s, t = d-a, b-c
    w = A-B
    f = lambda x: x**3 + k*x
    D = f(a)+f(d)-f(b)-f(c)
    assert min(roots) > 0 and len(set(roots)) == 4
    assert all(vp(u, p) == 1 for u in (b-a, d-c))
    assert all(vp(u, q) == 1 for u in (c-a, d-b))
    derivatives = [(3*x*x+k) % q for x in (b, c)]
    assert all(derivatives) and len(set(derivatives)) == 2
    assert D == expected_D and w != 0 and s != 0
    assert B % (rho*rho) == 0 and s % rho == 0 and B % q != 0
    assert (3*A*A+4*k) % rho == 0  # The marked prime is genuinely singular.
    assert 4*D-phi(A, k)+phi(B, k) == 3*A*s*s-3*B*t*t != 0
    assert (phi(A, k)-4*D) % (rho*rho) == 0
    check_crt(((5, 1),), D, k, q, B % q, k != 0)


def main():
    cases = check_local_classes()
    check_actual_square((370, 258, 117, 390), 0, 91_196_875)
    check_actual_square((375, 319, 56, 385), -75, 77_134_750)

    # Mixed bad/good primes and higher powers, with an actual integer point.
    factors = ((2, 3), (3, 1), (5, 1), (7, 1))
    A = 60
    for k in (0, 3, -75):
        D = phi(A, k)//4
        assert 4*D == phi(A, k)
        check_crt(factors, D, k, 11, A % 11, k != 0)
    print(f"PASS: {cases} local pitches, mixed CRT, and both native fixtures")


if __name__ == "__main__":
    main()
