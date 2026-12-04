# Exact symbolic regression for
# notes/c4-psi-does-not-cut-source-mu-rank.md

import sympy as sp

a0,a1,a2,a3,x02,y02,x13,y13 = sp.symbols(
    "a0 a1 a2 a3 x02 y02 x13 y13"
)
vars_ = [a0,a1,a2,a3,x02,y02,x13,y13]

def P(x):
    return x**3

def Q(u,v):
    return u**2 + u*v + v**2

def mu(x,y,z,w):
    return (
        (z-x)*Q(w,y) - (w-y)*Q(z,x)
    ) / ((z-x)*Q(z,x))

D02 = P(x02)-P(y02)-P(a0)+P(a2)
D13 = P(x13)-P(y13)-P(a1)+P(a3)
h = P(a1)-P(a0)

A02 = (x02-y02)-(a0-a2)
Psi02 = -A02*(a0-y02)*(a2-x02)

A13 = (x13-y13)-(a1-a3)
Psi13 = -A13*(a1-y13)*(a3-x13)

M1 = mu(a0,a2,a1,a3)
M2 = mu(a0,a3,a1,a2)

fixture = {
    a0:39, a1:32, a2:27, a3:26,
    x02:29, y02:2, x13:1, y13:4,
}

values = [
    sp.factor(f.subs(fixture))
    for f in (D02,D13,h,Psi02,Psi13,M1,M2)
]
assert values == [
    -15255, -15255, -26551, 1110, 6300,
    sp.Rational(10956,26551),
    sp.Rational(18542,26551),
]

functions = [D02,D13,h,Psi02,Psi13,M1,M2]
J = sp.Matrix([
    [sp.diff(f,v) for v in vars_]
    for f in functions
]).subs(fixture)

assert J[:5,:].rank() == 5
assert J[:6,:].rank() == 6
assert J[:7,:].rank() == 7

print("values =", values)
print("rank constraints =", J[:5,:].rank())
print("rank + M1 =", J[:6,:].rank())
print("rank + M1,M2 =", J[:7,:].rank())
print("PASS")
