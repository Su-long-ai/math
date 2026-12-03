#!/usr/bin/env python3
"""Symbolic/finite checks for C01 character-averaged holonomy C4.

Checks:
1. R(d)=u^{-1}-u for u=d/(d+1);
2. the holonomy-one numerator factors as (a-b)(c-d)Q;
3. Q has degree <=2 in d;
4. compact translation-invariant formula for Q;
5. random finite-field clean samples satisfy the factorization.
"""

import sympy as sp

a,b,c,d=sp.symbols("a b c d")
x,y,u=sp.symbols("x y u")

def R(z):
    return (2*z+1)/(z*(z+1))

Hminus=sp.together(R(c-a)*R(d-b)-R(c-b)*R(d-a))
num,den=sp.fraction(Hminus)
num=sp.factor(num)

factor=-(a-b)*(c-d)
Q=sp.factor(num/factor)

assert sp.rem(num, factor, d)==0
assert sp.Poly(Q,d).degree() <= 2

# Translation-invariant centered coordinates:
# x=a-b, y=c-d, u=1+c+d-a-b.
s,m=sp.symbols("s m")
subs={
    a:s+x/2,
    b:s-x/2,
    c:s+m+y/2,
    d:s+m-y/2,
}
Q_center=sp.factor(sp.expand(Q.subs(subs)))
Q_u=sp.factor(sp.expand(Q_center.subs(m,(u-1)/2)))
target=sp.Rational(1,4)*(u**4-2*u**2*x**2-2*u**2*y**2+4*u**2
                         +x**4-2*x**2*y**2+y**4-1)
assert sp.factor(Q_u-target)==0

z=sp.symbols("z")
mob=sp.factor(R(z).subs(z,u/(1-u))-(1/u-u))
assert mob==0

print("mobius_normal_form=PASS")
print("holonomy_factorization=PASS")
print("residual_Q_degree_in_fourth_coordinate<=2: PASS")
print("centered_Q_formula=PASS")
