#!/usr/bin/env python3
"""Exact coefficient certificate for the all-forward-tangent opposite-edge cut."""
import sympy as S

j, x, y, d, e, a, b = S.symbols("j x y d e a b")
rr = [a, b, x, y]
sign = [-1, 1, 1, -1]
U = S.Poly(sum(w*r*S.prod(j-k for k in rr if k != r)
               for w, r in zip(sign, rr)), j).as_expr()
Up = S.diff(U, j)
V = 0
for r, t, D in ((a, b, d), (b, a, e)):
    l = (j-t)/(r-t)
    Vr = D * U.subs(j, r)
    Vpr = D * Up.subs(j, r) + (2*D/r+r*r) * U.subs(j, r)
    V += l**2 * ((1-2*(j-r)/(r-t))*Vr+(j-r)*Vpr)
V = S.cancel(V)
assert S.Poly(V, j).degree() == 3
for r, D in ((a, d), (b, e)):
    assert S.cancel(V.subs(j, r)-D*U.subs(j,r)) == 0
    assert S.cancel(S.diff(V, j).subs(j,r)-D*Up.subs(j,r)
                    -(2*D/r+r*r)*U.subs(j,r)) == 0
N = j*(S.diff(V, j)*U-V*Up)-2*V*U-j**3*U**2
pf = -x*(x-a)**2*(x-b)**3*(x-y)
pg = -y*(y-a)**3*(y-b)**2*(x-y)
F = S.Poly(S.cancel((a-b)**2*N.subs(j,x)/pf), x,y,a,b,d,e)
G = S.Poly(S.cancel((a-b)**2*N.subs(j,y)/pg), x,y,a,b,d,e)
flead = (a-b)**2*(x**4+b*x**3-(x**3+b*x**2)*y)
glead = (a-b)**2*(-y**4-a*y**3+(y**3+a*y**2)*x)
Ftail = F-S.Poly(flead, *F.gens)
Gtail = G-S.Poly(glead, *G.gens)
assert all(power[0] <= 2-power[1] and power[1] <= 1
           for power,c in Ftail.terms() if c)
assert all(power[1] <= 2-power[0] and power[0] <= 1
           for power,c in Gtail.terms() if c)
print("exact Hermite identities; factored collision factors; exact leading/no-shift terms")
print("F and G terms:",len(F.terms()),len(G.terms()))
