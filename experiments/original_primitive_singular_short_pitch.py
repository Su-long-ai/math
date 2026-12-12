"""One exact proper eight-root test of the primitive singular-pitch strip."""
from math import gcd, lcm

f = lambda x: x**3
lp = lambda x: 3 * x**2
bp = lambda x: 3 * x
moments = lambda xs: tuple(xs[0]**j + xs[3]**j - xs[1]**j - xs[2]**j for j in (1, 2, 3))
signed = lambda xs: xs[0] + xs[3] - xs[1] - xs[2]

m, d0, K, N = 90, 150, 31, 90 * 95000
D = d0 // gcd(m, d0)
P = lcm(m, d0)
G = m**2  # Primitive g(t)=t**3 on the actual terminal palette x=mt.
assert D == 5 and P == 450 and d0 * K**3 < N
t0 = 100005
other = 6 * (t0 + 25) // 5 - 30
row_t = (t0, t0 + 20, t0 + 30, t0 + 50)
comp_t = (other, other + 10, other + 50, other + 60)
row, comp = tuple(m*t for t in row_t), tuple(m*t for t in comp_t)
r = row[0]
assert len(set(row + comp)) == 8
assert all(N <= x < 2*N for x in row + comp)
assert gcd(d0, bp(r) * lp(r)) == d0
assert all(gcd(lp(y) // G, D) == 1 for y in comp)
assert signed(tuple(map(f, row))) == signed(tuple(map(f, comp)))
h, q, cp = moments(tuple((x-r)//P for x in row))
assert signed(tuple(map(f, row))) == P*lp(r)*h + P**2*bp(r)*q + P**3*cp
H = 1 + (row[-1] - row[0]) // P
assert H == 11 and (H-1)*P == (K-1)*d0
assert (N // P) > H**3

gprime = lambda x: lp(x) // G
# On a fixed-score complement, y needs its actual residue class modulo D.
C = f(comp[0]) - signed(tuple(map(f, row)))
assert (C//(m*G)) % D == comp_t[0]**3 % D
assert C % (m*G) == 0

# Primitive strip lattice is strictly finer than the unnormalised one:
# division by G is needed before taking the congruence.
assert D // gcd(D, lp(comp[0]), lp(r)) == 1
assert D // gcd(D, gprime(comp[0]), gprime(r)) == D
assert all((gprime(comp[0])*u - gprime(r)*v) % D == 0
           for u, v in ((0, 0), (5, 1), (-5, 2)))
assert (gprime(comp[0]) - gprime(r)) % D != 0

# All three quantitative parameters (4) are small despite singular r.
assert m * H**3 <= N
assert H**3 * gcd(bp(r), P) <= N
assert m * H**2 * gcd(D, gprime(r)) <= N

print("PASS: exact eight-root singular fixture; G=8100, D=5, primitive determinant 5 vs raw 1")
