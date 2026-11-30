"""Exact regressions for a scaling-symmetric two-pole curve and a true Pell chart."""
from sympy import symbols, expand, simplify, resultant, Poly, I, sqrt
t,s,z,w,xi = symbols('t s z w xi')
x,y,u = t+t**(-2), -t+t**(-2), -xi*t**(-2)
assert expand((x**3+y**3+u**3).subs(xi**3,2)) == 6
for v in (x,y,u):
    # Character of each affine Laurent exponent under t -> primitive cubic-root times t.
    assert all(term.as_powers_dict().get(t,0) % 3 == 1 for term in v.expand().as_ordered_terms())
assert x-y == 2*t
# Reparametrize the Pell conic from three real measured marks:
# s=y/(x+1), z maps infinity,0,1 to (1,0),(3,2),(17,12).
ratio = 2/(4-z)
px = (1+2*ratio**2)/(1-2*ratio**2)
py = 2*ratio/(1-2*ratio**2)
assert simplify(px**2-2*py**2) == 1
assert simplify(px.subs(z,0)) == 3 and simplify(py.subs(z,0)) == 2
assert simplify(px.subs(z,1)) == 17 and simplify(py.subs(z,1)) == 12
assert px.limit(z,+float('inf')) == 1 and py.limit(z,+float('inf')) == 0
F0=(4*w-z)**2-8*w**2
F1=(4*w-z)**2+8*w**2
F2=4*w*(4*w-z)
assert resultant(F0.subs(w,1), F1.subs(w,1),z) != 0
assert Poly(F0.subs(w,1),z).discriminant() == 32
print("unequal pole order cubic symmetry, rational Pell three-mark chart and two-pole norm passed")
