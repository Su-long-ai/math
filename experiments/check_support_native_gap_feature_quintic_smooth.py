# Finite exact Jacobian audit for the non-axis quintic feature residual.
import sympy as s
k, z = s.symbols('k z')
V = k * z * (k-z)
F4 = k**4 + z**4
F5 = k**5 + 2*z**5
H = 113 + F4 + V*F5
assert H.subs({k:1,z:2}) == 0
assert [F4.subs({k:0,z:1}),F4.subs({k:1,z:0}),F4.subs({k:1,z:1})] == [1,1,2]
gb = s.groebner([H,H.diff(k),H.diff(z)],k,z,modulus=7)
assert [p.as_expr() for p in gb.polys] == [1]
L = s.Poly((V*F5).subs(z,1),k, modulus=7)
assert s.gcd(L,L.diff()).degree() == 0
assert L.degree() == 7 # the homogeneous degree-eight form has a simple infinity root
print({"prime":7,"affineJacobianIdeal":"unit","binaryInfinityDistinct":8,
       "trueFixtureGaps":[1,2],"smoothProjectiveDegree":8,"genus":21})
