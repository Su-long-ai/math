"""Exact symbolic checks for stationary-twelfth partial footprints."""
from itertools import combinations_with_replacement, product
import sympy as S

moves = (1, 2, 3, 4, 6, 8)
def orders(d):
    return {
        tuple(sorted(d - m for m in word))
        for word in combinations_with_replacement(moves, 4)
        if all(m <= d for m in word) and 4*d - sum(word) <= d
    }
assert orders(9) == {(1,1,1,1), (1,1,1,3), (1,1,1,5), (1,1,1,6), (1,1,3,3)}
assert orders(10) == {(2,2,2,2), (2,2,2,4)}
assert not orders(11)
pairs = {(0,0), (1,1), (2,0)}
assert {
    tuple(sorted(word)) for word in product(pairs, repeat=3)
    if sum(3*a+e for a,e in word) == 12
} == {((0,0),(2,0),(2,0)), ((1,1),(1,1),(1,1))}
for bi, bk, bl in product(range(3), repeat=3):
    if bi+bk+bl == 3 and bi == 1 and bk <= 1 and bl in (0, 2):
        assert (bi,bk,bl) == (1,0,2)
for coeffs in product(range(4), repeat=4):
    valid = all(sum(a == b for a,b in (
        (coeffs[j], coeffs[k]) for j in range(4) for k in range(j+1,4)
        if i not in (j,k))) >= 2 for i in range(4))
    assert valid == (len(set(coeffs)) == 1)
for e, expected in [(3, {(1,1,1)}), (4, {(0,2,2)}), (5, {(1,1,3)})]:
    assert {
        q for q in combinations_with_replacement(range(4), 3)
        if sum(q) == e and all((e-m) % 2 == 0 for m in q)
    } == expected

x, d, k, H, M, V = S.symbols('x d k H M V')
z, s, t, C, v, B = S.symbols('z s t C v B')
g = lambda u: u**3 + k*u
D = d-x
a = 3*D
b = -3*D**2+k*V
coeff = g(x)-H+D**3+k*(M-V)*D/2
disc = S.Poly(S.expand((b*b-4*a*coeff)/9), x)
rhs = -3*D**4-6*k*M*D**2+12*D*(H-x**3-k*x)+k*k*V*V
assert S.expand(disc.as_expr()-rhs/9) == 0
assert S.expand(disc.nth(2) - (-2*d*d+4*k/3-2*k*M/3)) == 0
assert S.expand(disc.nth(1) - 4*(d**3-H+k*d*(M-1))/3) == 0

p = S.Poly(S.cancel(z**3*(g(z-s)+g(C/z-t)+B+g(s)+g(t))), z)
expected = z**6-3*s*z**5+(3*s*s+k)*z**4+B*z**3+(3*t*t+k)*C*z*z-3*t*C*C*z+C**3
assert S.expand(p.as_expr()-expected) == 0
square = S.Poly(S.expand((z**3-3*s*z*z/2-3*t*v*z/2+v**3)**2), z)
assert S.expand(p.nth(4)-square.nth(4)-(3*s*s+4*k+12*t*v)/4) == 0
assert S.cancel((p.nth(2)-square.nth(2)).subs(C,v*v)/v**2-(3*t*t+4*k+12*s*v)/4) == 0
assert S.expand((3*s*s+4*k+12*t*v)-(3*t*t+4*k+12*s*v)-3*(s-t)*(s+t-4*v)) == 0
w = S.symbols('w')
assert S.div(g(w)-g(-t), w+t, w)[0] == w*w-w*t+t*t+k
assert S.discriminant(w*w-w*t+t*t+k, w) == -3*t*t-4*k

pab, pba, pca, pcb, q1, q2, q3, q4 = S.symbols('pab pba pca pcb q1 q2 q3 q4')
xa, xb, xc, xd = s, -s, t, -t
polys = [
    xa*(pab*xc*xd+q1*xb*xd+q2*xb*xc),
    xb*(pba*xc*xd+q1*xa*xd+q2*xa*xc),
    xc*(pca*xb*xd+pcb*xa*xd+q3*xa*xb),
]
assert [S.Poly(a,s,t).coeff_monomial(s*t*t) for a in polys] == [-pab,pba,pca-pcb]
assert S.factor(xa**3+xb**3+xc**3+xd**3) == 0
print("D9/D10 order lists, infinity partitions, square sextic, Hesse discriminant, and S-line coefficient checks passed.")
