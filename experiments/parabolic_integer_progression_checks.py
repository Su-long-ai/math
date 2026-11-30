"""Exact finite checks for the parabolic integrality/CRT lemmas."""
from itertools import product
from math import gcd


def check_prime_power(root_prime, k):
    modulus = root_prime**k
    for target in range(modulus):
        if target == 0:
            step = root_prime**((k + 1) // 2)
            representatives = [0]
        else:
            v, unit = 0, target
            while unit % root_prime == 0:
                unit //= root_prime
                v += 1
            if v % 2:
                step, representatives = 1, []
            else:
                s = v // 2
                small = root_prime**(k - 2*s)
                step = root_prime**(k - s)
                representatives = [
                    root_prime**s * t
                    for t in range(small)
                    if t*t % small == unit % small
                ]
                assert len(representatives) <= (4 if root_prime == 2 else 2)
        exact = {x for x in range(modulus) if x*x % modulus == target}
        represented = {x for r in representatives for x in range(r, modulus, step)}
        assert exact == represented, (root_prime, k, target)


def main():
    for p, max_k in [(2, 8), (3, 5), (5, 4), (7, 3), (11, 2)]:
        for k in range(1, max_k + 1):
            check_prime_power(p, k)

    for a, b, c, denominator, u in product(range(-3, 4), range(-2, 3),
                                           range(-2, 3), range(1, 12),
                                           range(-7, 8)):
        if a:
            numerator = a*u*u+b*u+c
            disc = b*b-4*a*c
            assert ((numerator % denominator == 0) ==
                    (((2*a*u+b)**2-disc) % (4*abs(a)*denominator) == 0))

    # The carry identity is checked on actual signed scores, not residues.
    for x, y, xp, yp in product(range(1, 8), repeat=4):
        H = x+yp-y-xp
        d = x**3+yp**3-y**3-xp**3
        assert d-x**3+(x-H)**3 == 3*(yp-xp)*(yp-y)*(y+xp)

    # A transverse automatic axis forces r | 2*lambda; with a
    # nonzero leading defect, its product counterpart can instead
    # divide 2*lambda*H_v. Primitive direction is not needed here.
    for v in product(range(-2, 3), repeat=4):
        H_v = v[0]+v[1]-v[2]-v[3]
        for twice_scale, p, q in product(range(1, 13), (3, 5), (7, 11)):
            auto_p = all(twice_scale*t % p == 0
                         for t in (v[0]-v[2], v[1]-v[3]))
            auto_q = all(twice_scale*t % q == 0
                         for t in (v[0]-v[3], v[1]-v[2]))
            B = (p if auto_p else 1)*(q if auto_q else 1)
            if H_v:
                assert (twice_scale*H_v) % B == 0
                assert 4*twice_scale*max(map(abs, v)) >= B
            elif gcd(p, (v[0]-v[2])*(v[1]-v[3])) == 1 and auto_p:
                assert twice_scale % p == 0
    print("Verified exact prime-power progression covers, carry and leading-axis identities.")


if __name__ == "__main__":
    main()
