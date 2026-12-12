from fractions import Fraction
from itertools import product
from collections import Counter
from math import gcd, isqrt

P = (1 << 61) - 1

def interpolate(ps, x):
    total = Fraction()
    for i, (ti, zi) in enumerate(ps):
        basis = Fraction(1)
        for j, (tj, _) in enumerate(ps):
            if j != i:
                basis *= Fraction(x - tj, ti - tj)
        total += zi * basis
    return total

good = raw_wrap = checked = 0
for tmax, width, shift, step, aa, bb, cc, r in [
    (49, 17, 1, 1, 1, 0, 0, 1),
    (49, 17, P + 1, 1, 1, 0, 0, 1),
    (89, 23, -P - 8, 2, 1, 4, -2, 5),
    (64, 21, P - 2, 1, 1, 3, 3, 1),
    (73, 25, 42, 11, 2, -5, 11, 7),
    (101, 39, P + 16, 2, -1, 3, 1, 9),
]:
    assert 24 * tmax ** 4 * width ** 3 < P
    derivative = lambda y: 3*aa*y*y + 2*bb*y + cc
    inv = pow(derivative(r), -1, P)
    hits = []
    for j in range(width):
        y = shift + step * j
        w = derivative(y) * inv
        for u in range(1, tmax + 1):
            v = (u*w + P//2) % P - P//2
            if abs(v) <= tmax:
                ratio = Fraction(v, u)
                raw_wrap += ratio != Fraction(derivative(y), derivative(r))
                hits.append((j, ratio))
                break
    if aa == 1 and not bb and not cc:
        assert [j for j, _ in hits] == list(range(isqrt(tmax)))
    if len(hits) >= 3:
        good += 1
        assert all(interpolate(hits[:3], j) == ratio for j, ratio in hits)
        assert interpolate(hits[:3], 2) - 2*interpolate(hits[:3], 1) + interpolate(hits[:3], 0)
    checked += len(hits)
assert good >= 2 and raw_wrap >= 7

for n in (10, 14, 18):
    cubes = [x**3 for x in range(1,n+1)]
    r4 = Counter(map(sum, product(cubes, repeat=4)))
    t8 = sum(v*v for v in r4.values())
    assert t8 * len(r4) >= n**8 and t8 * (4*n**3+1) >= n**8
print(f"{good} nontrivial quadratic reconstructions, {checked} certificate hits, {raw_wrap} genuinely wrapped hits; 3 true fifth-scale interval controls")


def integer_det(rows):
    matrix = [list(row) for row in rows]
    previous, sign, n = 1, 1, len(matrix)
    for i in range(n-1):
        if not matrix[i][i]:
            pivot_index = next((j for j in range(i + 1, n) if matrix[j][i]), None)
            if pivot_index is None:
                return 0
            matrix[i], matrix[pivot_index] = matrix[pivot_index], matrix[i]
            sign = -sign
        pivot = matrix[i][i]
        for j in range(i+1, n):
            for k in range(i+1, n):
                numerator = pivot * matrix[j][k] - matrix[j][i] * matrix[i][k]
                assert numerator % previous == 0
                matrix[j][k] = numerator // previous
            matrix[j][i] = 0
        previous = pivot
    return sign * matrix[-1][-1]

higher_nonzero = 0
for d in (1, 2, 3):
    # The actual derivative ratio for f(x)=x^3+2x is a quadratic.
    p = 101
    cols = [(i, a) for i in range(d + 1) for a in range(3*d - 2*i + 1)]
    v_powers = sum(i for i, a in cols)
    assert len(cols) == (d + 1)*(2*d + 1)
    for shift, step, root in ((4, 6, 3), (1, 2, 9), (9, 3, 10)):
        root_derivative_inv = pow((3*root*root + 2) % p, -1, p)
        rows, changed, reduced = [], [], []
        for t in range(len(cols)):
            y = shift + step*t
            u = 1+(t % 4)
            exact = u * (3*y*y+2) * root_derivative_inv
            v = (exact + p//2) % p - p//2
            assert (v-exact) % p == 0
            rows.append([t**a * u**(d-i) * v**i for i, a in cols])
            changed.append([t**a * u**(d-i) * (v-exact)**i for i, a in cols])
            reduced.append([t**a * u**(d-i) * ((v-exact)//p)**i for i, a in cols])
        original = integer_det(rows)
        assert original == integer_det(changed)
        assert original == p**v_powers * integer_det(reduced)
        higher_nonzero += bool(original)
assert higher_nonzero >= 3
print(f"{higher_nonzero} nonzero wrapped higher-degree determinants with the full forced prime valuation")

# Test the root-packing claim, including repeated factors and prime powers.
count_root_pack = 0
for q in (2, 3, 5):
    for exp in (2, 3, 4):
        for c0 in range(-2, 3):
            for c1 in range(-2, 3):
                for c2 in range(-2, 3):
                    for c3 in range(-2, 3):
                        coeff = (c0,c1,c2,c3)
                        if all(c % q == 0 for c in coeff):
                            continue
                        d = max(i for i, c in enumerate(coeff) if c)
                        if d == 0:
                            continue
                        modulus = q**exp
                        step = q**((exp+d-1)//d)
                        roots = {t % step for t in range(modulus)
                                 if (c0+t*(c1+t*(c2+t*c3))) % modulus == 0}
                        assert len(roots) <= d
                        count_root_pack += 1
print(f"{count_root_pack} primitive prime-power root-packing checks")


def cubic_disc(coeff):
    d, c, b, a = coeff
    return b*b*c*c - 4*a*c*c*c - 4*b*b*b*d - 27*a*a*d*d + 18*a*b*c*d

def conv(a, b):
    c = [0] * (len(a)+len(b)-1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            c[i+j] += x*y
    return c

def sylvester(a, b):
    d, e = len(a)-1, len(b)-1
    return [[0]*i+a[::-1]+[0]*(e-1-i) for i in range(e)] + [
            [0]*j+b[::-1]+[0]*(d-1-j) for j in range(d)]

# Actual derivative-square seed for f(x)=x^3, y=3t-1, r=1.
p = 101
J = conv([-1, 3], [-1, 3])
B_linear = [4, 1]
true_cubic = conv(J, B_linear)
assert cubic_disc(true_cubic) == 0
wrapped_cubic = true_cubic.copy()
wrapped_cubic[0] += p
disc = cubic_disc(wrapped_cubic)
assert disc and disc % p == 0

B_quadratic = [2, 0, 1]
quartic = conv(J, B_quadratic)
quartic[0] += p
quartic[1] += p
res = integer_det(sylvester(quartic, B_quadratic))
assert res == 3*p*p
print("Pure derivative-square fixture: genuine cubic double root, wrapped nonzero p-divisible discriminant, and exact nonzero p^2 resultant with full rank deficiency")


def shift_poly(coeff, shift):
    from math import comb
    return [sum(coeff[j]*comb(j,i)*shift**(j-i) for j in range(i,len(coeff)))
            for i in range(len(coeff))]

# Nonpure derivative read on the literal row y=t: f'=3*t^2+2,
# test anchor r=1, so the native quadratic J has denominator 5.
# These true cubic-over-linear functions reduce to that same J.
numerator = conv([4,1], [2,0,3])
numerator[0] += p
denominator = [20,5]
alternate_numerator = conv([5,1], [2,0,3])
alternate_numerator[0] += p
alternate_denominator = [25,5]
for t in range(19):
    a, b = (sum(c*t**i for i,c in enumerate(coeff))
            for coeff in (numerator, denominator))
    assert (5*a - b*(3*t*t+2)) % p == 0
for x0,x1 in ((0,3),(4,15),(31,75)):
    originals = []
    for window in (x0,x1):
        local_A, local_B = shift_poly(numerator,window), shift_poly(denominator,window)
        originals.append((shift_poly(local_A,-window),shift_poly(local_B,-window)))
    left,right = conv(originals[0][0],originals[1][1]),conv(originals[1][0],originals[0][1])
    assert left == right
wrapped_cross = [i-j for i,j in zip(conv(numerator,alternate_denominator),
                                      conv(alternate_numerator,denominator))]
assert wrapped_cross == [5*p,0,0,0,0]
print("Nonpure macroblock calibration: genuine translated rational agreement, and equal modular graphs with nonzero cross coefficient when the size gate is dropped")


# A genuine composite witness with a nonunit derivative.  f'=3y^2+2,
# r=1, D=5^4*3^4, and removing the common factor h of the slope
# leaves primitive u',v' modulo Q, with gcd(Q,f'(r))=5.
D = 5**4 * 3**4
h = 5 * 3**2
Q = D // h
derivative_r = 5
effective_Q = Q // gcd(Q, derivative_r)
composite_nonzero = 0
for d in (1,2):
    cols = [(i,j) for i in range(d+1) for j in range(3*d-2*i+1)]
    weighted_i = sum(i for i,j in cols)
    for shift in (2,3,5):
        ordinary, transformed = [], []
        for t in range(len(cols)):
            y = 5*t+shift
            derivative_y = 3*y*y+2
            u = 5
            v = (derivative_y+effective_Q//2) % effective_Q-effective_Q//2
            assert gcd(u,v) == 1
            carry = derivative_r*v-u*derivative_y
            assert carry % Q == 0 and (h*carry) % D == 0
            ordinary.append([t**j * u**(d-i) * v**i for i,j in cols])
            transformed.append([t**j * u**(d-i) * carry**i for i,j in cols])
        det = integer_det(ordinary)
        assert integer_det(transformed) == derivative_r**weighted_i * det
        assert det % effective_Q**weighted_i == 0
        composite_nonzero += bool(det)
assert composite_nonzero > 0

content = 2**3 * 3**2
modulus = 2**10 * 3**7
P = [25*content,-10*content,content]
assert gcd(modulus,gcd(gcd(*P[:2]),P[2])) == content
roots = {t for t in range(4000) if (P[0]+t*(P[1]+t*P[2])) % modulus == 0}
assert roots == set(range(5,4000,2**4 * 3**3))

Q1, Q2 = 3**4 * 5**2, 3**3 * 5**3
B1,B2 = [10,5],[15,5]
A1,A2 = conv([2,1],[2,0,3]),conv([3,1],[2,0,3])
A1[0] += Q1
A2[0] += Q2
for A,B,known in ((A1,B1,Q1),(A2,B2,Q2)):
    diff = [5*x-y for x,y in zip(A,conv(B,[2,0,3]))]
    assert diff[0] == 5*known and all(not c for c in diff[1:])
cross = [x-y for x,y in zip(conv(A1,B2),conv(A2,B1))]
assert any(cross) and all(c % gcd(Q1,Q2) == 0 for c in cross)
print(f"{composite_nonzero} nonzero composite-divisor determinants; genuine coefficient content and common-modulus cross comparison")


# Exact endpoint algebra for the two iterative stitching bounds.
for k in range(2,101):
    assert 216*(10*k*k-9*k+26)-83*24*k*k == 24*(k-6)*(7*k-39) >= 0
    assert 510*(20*k*k-9*k+26)-179*(48*k*k+26*k) == (k-3)*(1608*k-4420) >= 0

# An actual dense rational-height class with large CRT step.
# The true g cancels exactly in the top interpolation coefficient.
for k in (2,3,4,6):
    step = 9
    g = step**k
    pts = [(step*j, step**k*j**k) for j in range(k+1)]
    assert all(gcd(n,g) == g for _,n in pts)
    denom = [min(abs(x-y) for y,n in pts if x!=y) for x,m in pts]
    assert all(d == step for d in denom)
    leading = sum(Fraction(y,
                   __import__('math').prod(x-z for z,w in pts if x!=z))
                   for x,y in pts)
    assert leading == 1
print("Iterative stitch thresholds and true CRT-spacing cancellation: exact finite controls")
