"""Finite exact tests for the row-wide determinant, not a score-count experiment."""
from itertools import product
import sympy as s

C, l, E, u = s.symbols("C l E u")
q, x, y, a, r, k = 7, 18, 123, 123+49*3, 60, 2
f = lambda v: v**3+k*v
fp = lambda v: 3*v*v+k
K = (f(y)-f(a))//q**2
assert (f(y)-f(a)) % q**2 == 0 and fp(x) % q
F = K+fp(x)*C-fp(r)*l + 3*u*(x*C**2-r*(2*E*l+l**2)) + u**2*(C**3-(E+l)**3+E**3)
assert s.expand(q**2 * F.subs(u,q**2) - (
    f(x+q**2*C)-f(a)+f(y)-f(x)-f(r+q**2*(E+l))+f(r+q**2*E)
)) == 0
P = (-K+fp(r)*l)/fp(x)
for j in range(1,4):
    nxt = -s.Poly(s.expand(F.subs(C,P)),u).nth(j)/fp(x)
    assert s.Poly(nxt,l,E).total_degree() <= j+1
    P += u**j * nxt
assert all(s.Poly(s.expand(F.subs(C,P)),u).nth(j) == 0 for j in range(4))

degree = 2
pts = [(0,0),(0,1),(1,0),(1,1),(2,0),(0,2),(2,3),(4,4),(5,2),(3,5)]
def lift(lam,e):
    exact = s.Poly(F.subs({u:q*q,l:lam,E:e}),C)
    local = (-K+fp(r)*lam)*pow(fp(x),-1,q)%q
    for j in range(1,16):
        val = int(exact.eval(local))
        assert val%q**j == 0
        local += (-(val//q**j)*pow(fp(x),-1,q)%q)*q**j
    assert int(exact.eval(local))%q**16 == 0
    return local
monoms = [v for v in product(range(degree+1),repeat=3) if sum(v)<=degree]
det = int(s.Matrix([[lift(lam,e)**i * lam**j * e**k
                     for i,j,k in monoms] for lam,e in pts]).det())
assert det and det%q**8 == 0, det
v = 0
while det%q == 0:
    det //= q
    v += 1
print("exact score expansion; implicit degree checks; ten-evaluation v_q(det) =",v)
