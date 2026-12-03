#!/usr/bin/env python3
"""Exact regression for target-side B09 quotient at infinity.

For a fixed source chord c=(x,y), j=x-y, and moving target
d=(A,A-q) for P_k(t)=t^3+k*t, verify:
  theta(q) = R/C + Theta1/q + O(q^-2)
and classify when theta is constant as a rational function of q.
"""

import sympy as sp

A, x, y, q, k = sp.symbols("A x y q k")
j = x - y
C = x**2 + x*y + y**2 + k
R = A**2 + A*x + x**2 + k

Qd = A**2 + A*(A-q) + (A-q)**2 + k
lam = sp.cancel(Qd/C - q/j)

Pwy = (A-q)**2 + (A-q)*y + y**2 + k
mu = sp.cancel(
    ((A-x)*Pwy - (A-q-y)*R) / ((A-x)*R)
)

theta = sp.cancel(lam/mu)

# coefficients of the two quadratic polynomials in q
ln, ld = sp.fraction(lam)
mn, md = sp.fraction(mu)
lp = sp.Poly(ln, q)
mp = sp.Poly(mn, q)
assert lp.degree() == 2
assert mp.degree() == 2

# Constant theta means the quadratic coefficient triples are proportional.
a2, a1, a0 = lp.all_coeffs()
b2, b1, b0 = mp.all_coeffs()
# Account for constant denominators ld, md.
K = sp.cancel((a2/ld)/(b2/md))
f1 = sp.factor(sp.cancel(a1/ld - K*b1/md))
f0 = sp.factor(sp.cancel(a0/ld - K*b0/md))

expected_f1_num = sp.factor(
    (A-y) * (2*A*x - 2*A*y + k + x**2 + 2*x*y)
)
expected_f0_num = sp.factor(
    (y-A) * (3*A**2 - A*x + A*y + k + x**2 - x*y)
)

f1_num = sp.factor(sp.fraction(f1)[0])
f0_num = sp.factor(sp.fraction(f0)[0])
assert sp.cancel(f1_num / expected_f1_num).free_symbols <= {x,y,k}
assert sp.cancel(f0_num / expected_f0_num).free_symbols <= {x,y,k}

H1 = 2*A*(x-y) + k + x**2 + 2*x*y
H0 = 3*A**2 - A*x + A*y + k + x**2 - x*y
res = sp.factor(sp.resultant(H1, H0, A))
assert res == 3*(k + 3*x**2)*(k + x**2 + 2*y**2)

# Direct leading limits.
theta_inf = sp.factor(sp.limit(theta, q, sp.oo))
assert theta_inf == sp.factor(R/C)
Theta1 = sp.factor(sp.limit(q*(theta-theta_inf), q, sp.oo))
expected_Theta1 = sp.factor(
    -(A-y)*R*(2*A*(x-y)+k+x**2+2*x*y)
    / ((A-x)*(x-y)*C)
)
assert sp.factor(Theta1-expected_Theta1) == 0

print("outer_target_quotient_asymptotic=PASS")
print("theta_inf =", theta_inf)
print("Theta1 =", Theta1)
print("nontrivial_constant_theta_resultant =", res)
