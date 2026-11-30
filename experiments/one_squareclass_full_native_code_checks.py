"""Exact mask, squareclass label and norm checks for the one-class code."""
from math import gcd, isqrt, prod
from sympy import factorint

from native_resultant_shift_curvature_checks import check as check_previous


BLOCKS = (
    (243483087, 1599900428, 484218236, 1587148863),
    (483771116, 1586816223, 242511567, 1600064372),
)
PRIMES = ((41, 61), (37, 223))


def signed_class(value):
    return (-1 if value < 0 else 1) * prod(
        p for p, exponent in factorint(abs(value)).items() if exponent % 2
    )


def support_inside(value, mask):
    while (common := gcd(value, mask)) > 1:
        value //= common
    return value == 1


def signed_moment(xs, polynomial):
    a, b, c, e = map(polynomial, xs)
    return a + b - c - e


def check():
    for f_coefs in ((1, 0, 0, 0), (2, 5, -3, 7)):
        alpha, beta, gamma, zeta = f_coefs
        f = lambda x: alpha * x**3 + beta * x*x + gamma*x + zeta
        D = 3 * alpha
        k = 9 * alpha * gamma - 3 * beta**2
        for block, (q, s) in zip(BLOCKS, PRIMES):
            a, b, c, e = block
            d0 = signed_moment(block, f)
            h0 = signed_moment(block, lambda x: x)
            R0 = (a-c)*(a-e)*(b-c)*(b-e)
            moved = tuple(D*x + beta for x in block)
            H = signed_moment(moved, lambda x: x)
            Q = signed_moment(moved, lambda x: x*x)
            d = signed_moment(moved, lambda x: x**3 + k*x)
            assert H == D*h0 and d == 27*alpha**2*d0
            N = H*(4*d - H**3 - 4*k*H)//3
            W = (H**3 - 3*k*H - d)**2 + 12*k*H**4
            assert 3*N == H*(4*d - H**3 - 4*k*H)
            assert 4*D**4*R0 == Q*Q-N
            A = R0+q*s*h0
            E = signed_class(A)
            z = isqrt(A//E)
            assert E*z*z == A
            assert Q*Q-E*(2*D*D*z)**2 == N-4*q*s*D**3*H != 0
            if f_coefs[0] != 1:
                continue  # This branch checks arbitrary affine scaling algebra only.
            assert gcd(N*W, q*s) == 1
            K = abs(6*D*d0)*prod((2, 3, 5, 7, 11, 13, 17, 19, 23))
            assert support_inside(gcd(N*W, A), K)
            U_class = signed_class(N)  # W is already an exact nonzero square here.
            product_class = U_class*E // gcd(U_class, E)**2
            assert (product_class % q, product_class % s) == (0, 0)
            assert E % (q*q) and E % (s*s)
            assert support_inside(abs(U_class), K*abs(product_class))
            assert support_inside(abs(E), K*abs(product_class))
    print("Full native class support and both unscaled/affinely moved norm identities checked.")


if __name__ == "__main__":
    check_previous()
    check()
