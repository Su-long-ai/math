#!/usr/bin/env python3
"""Regression for the all-unity W^-8 commutator wedge."""

from fractions import Fraction as F

def inverse_coeff(q):
    # q=(c,e,f,g,h,i), coefficients W^-2,W^-4,...,W^-8
    c,e,f,g,h,i=q
    return (-c, -e, -2*c*c-f, -g, -6*c*e-h, -7*c**3-7*c*f-i)

def commutator_low(q1,q2):
    """Universal W^-7 and W^-8 coefficients of F1^-1 F2^-1 F1 F2."""
    c1,e1,f1,_,_,_=q1
    c2,e2,f2,_,_,_=q2
    k7 = 2*(c1*e2-c2*e1)
    k8 = -3*(c1*c1*c2-c1*c2*c2-c1*f2+c2*f1)
    return k7,k8

# Universal inverse coefficients sanity.
q=(F(2,3),F(5,7),F(11,13),F(17,19),F(23,29),F(31,37))
iq=inverse_coeff(q)
assert iq[0] == -q[0]
assert iq[2] == -2*q[0]**2-q[2]

# B04 proportional W^-4 coefficient kills W^-7.
Dc=F(7,5)
c1=F(3,4); c2=F(11,6)
e1=-Dc*c1; e2=-Dc*c2
eta1=F(5,9); eta2=F(13,10)
f1=eta1-c1*c1
f2=eta2-c2*c2
q1=(c1,e1,f1,F(0),F(0),F(0))
q2=(c2,e2,f2,F(0),F(0),F(0))
k7,k8=commutator_low(q1,q2)
assert k7 == 0
assert k8 == 3*(c1*eta2-c2*eta1)

# Physical shape identity xi = alpha(alpha-1+2L)/(alpha-1)^2.
j=F(8); r=F(5); h=j-r; BD=F(7)
alpha=j/r; L=BD/r
xi_phys=j*(h+2*BD)/(h*h)
xi_shape=alpha*(alpha-1+2*L)/(alpha-1)**2
assert xi_phys == xi_shape

# rho,xi recover L once alpha is selected.
rho=alpha-1/alpha
L_rec=F(1,2)*(xi_shape*(alpha-1)**2/alpha-(alpha-1))
assert L_rec == L

print("B04_commutator_W^-7_cancellation=PASS")
print("B04_commutator_W^-8_wedge=PASS")
print("second_jet_shape_identity=PASS")
print("rho_xi_shape_recovery=PASS")
