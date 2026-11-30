"""Exact checks for the nonzero true rectangle diagonal defect."""

from math import gcd


def check_square(rect, k, p, q, i, j):
    a, b, c, d = rect
    f = lambda x: x**3 + k*x
    assert a % p == b % p == i and c % p == d % p == j
    u, v, w = b-a, c-a, a+d-b-c
    assert all(x and x % p == 0 for x in (u, u+w))
    if k == 0:
        assert all(x % (p*p) for x in (u, u+w))
    assert all(x % q == 0 and x % (q*q) for x in (v, v+w))
    A, B, s, t = a+d, b+c, d-a, b-c
    E, E_mirror = s*s-t*t+w*B, t*t-s*s-w*A
    D = f(a)+f(d)-f(b)-f(c)
    assert (s-t) % q == (s+t) % p == E % (p*q) == 0
    assert (3*(b*b-c*c)) % q and B % q
    assert 4*D == w*(w*w+3*t*t+4*k)+3*A*E
    assert (s*s-t*t-E) % B == 0
    for ell in (p, q):
        assert D % ell == E % ell == w % ell == 0
        assert (3*B*(E//ell)+(3*t*t+4*k)*(w//ell)-4*(D//ell)) % ell == 0
    assert E and E_mirror
    assert all(4*D-w*(w*w+3*x*(x+w)+4*k) != 0 for x in (u, v))
    return D, w, E, a*a+d*d-b*b-c*c, u*v*(u+w)*(v+w), (3*a*a+k)%q, (3*b*b+k)%q


def fixture(k, i, j, first, second, d_expected, defect_expected, R_expected):
    p, q = 5, 11
    assert len(set(first+second)) == 8 and min(first+second) >= 1
    x = check_square(first, k, p, q, i, j)
    y = check_square(second, k, p, q, i, j)
    assert x[0] == y[0] == d_expected
    assert x[2] == defect_expected
    assert x[1] != y[1] and x[3] != y[3]
    assert (x[4], y[4]) == R_expected and x[4] != y[4]
    residues = x[5:] + y[5:]
    assert 0 not in residues and len(set(residues)) == 4
    return residues


assert fixture(0, 2, 4, (207, 272, 9, 294), (37, 292, 224, 369),
               14157550, 220, (-80694900, 532403025)) == (1, 5, 4, 9)
assert fixture(7, 1, 2, (256, 251, 47, 97), (11, 171, 187, 237),
               1773200, 55, (-8046500, 92928000))

for ell in (2, 3, 5, 7):
    for e in range(1, 9 if ell == 2 else 4):
        B = ell**e
        roots_by_value = [[] for _ in range(B)]
        for x in range(B):
            roots_by_value[(x*x) % B].append(x)
        for value, roots in enumerate(roots_by_value):
            if not roots:
                continue
            if not value:
                rho = ell**(e//2)
            else:
                j, value0 = 0, value
                while value0 % ell == 0:
                    value0 //= ell
                    j += 1
                assert j % 2 == 0
                rho = ell**(j//2)
            assert B % (rho*rho) == value % (rho*rho) == 0
            assert len({x % (B//rho) for x in roots}) <= (4 if ell == 2 else 2)
            q = 11
            assert gcd(q, B//rho) == 1
            # One independent specified q-row lifts every existing lane
            # to exactly one class at the product pitch.
            for r in {x % (B//rho) for x in roots}:
                lane = [r + (B//rho)*z for z in range(q)]
                assert sum(x % q == 3 for x in lane) == 1

variable_defects = []
for m in range(400):
    B, s, t = 57+110*m, 34, 1
    w = B-2
    A = B+w
    a, b, c, d = (A-s)//2, (B+t)//2, (B-t)//2, (A+s)//2
    u, v = b-a, c-a
    if any(x % 25 == 0 for x in (u, u+w)) or any(x % 121 == 0 for x in (v, v+w)):
        continue
    assert len({a, b, c, d}) == 4 and min(a, b, c, d) > 0
    D, w_true, E, _, _, d0, d1 = check_square((a, b, c, d), 0, 5, 11, 4, 3)
    assert D and d0 and d1 and d0 != d1 and w_true == w
    assert E == B*B-2*B+1155 and E % B == 1155 % B
    variable_defects.append(E)
assert len(set(variable_defects)) >= 100 and max(variable_defects) > 10**9

print("PASS: true nonzero defect fixtures, signs, and effective CRT pitch")
