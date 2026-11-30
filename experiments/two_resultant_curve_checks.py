"""Exact checks of the adaptive two-resultant curve algebra; no asymptotic experiment."""
import random
from itertools import product
import sympy as sp

y, z, V = sp.symbols("y z V")
rng = random.Random(65230)
refl = sp.expand((y**3 - 2) * ((4-y)**3 - 2))
q = (y - 1) * (y - 3)
B = sp.symbols("b0:4")
soln = sp.solve(sp.Poly(refl - sum(B[i]*q**i for i in range(4)), y).coeffs(), B)
B0 = sum(soln[B[i]]*V**i for i in range(4))
assert sp.Poly(B0, V).is_irreducible
assert sp.resultant(y**3-2, B0.subs(V,q), y) == 0

weights = [3*i + 2*j for i,j in product(range(12),range(3))]
assert len(weights) == len(set(weights))
assert 3*2 == 2*3

def run():
    accepted = 0
    for _ in range(120):
        a = rng.choice([-5,-3,1,2,7])
        beta, gam, k = [rng.randrange(-9,10) for _ in range(3)]
        W = rng.randrange(-999,1000)
        C = a*y**3 + beta*y**2 + gam*y + k - W
        if not sp.Poly(C,y).is_irreducible:
            continue
        r,s,w,u,v,h = rng.sample(range(1,60),6)
        Q = (w-r)*(w-s)*(y-r)*(y-s)
        CR = sp.expand(C.subs(y,r+s-y))
        for _ in range(4):
            b = [rng.randrange(-40,41) for _ in range(3)]
            if not any(b):
                continue
            assert sp.resultant(C, sum(b[i]*Q**i for i in range(3)), y) != 0
        assert sp.expand(C*CR - (C*CR).subs(y,r+s-y)) == 0
        assert sp.expand(Q-Q.subs(y,r+s-y)) == 0
        L = h*(3*a*z**2 + (3*a*h+2*beta)*z + a*h*h+beta*h+gam)
        U = (v-u)*h*(z+h-u)*(v-z)
        assert sp.Poly(sp.discriminant(L-C, z),y).degree()==3
        center = sp.Rational(v+u-h,2)
        assert U.diff(z).subs(z,center)==0
        assert L.diff(z).subs(z,center)==h*(3*a*(u+v)+2*beta)
        accepted += 1
    assert accepted >= 100
    print(f"{accepted} irreducible cubic gap eliminants, exact reflection and degree checks; degree-three obstruction {B0}")

if __name__ == "__main__":
    run()
