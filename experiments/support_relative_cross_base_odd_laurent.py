#!/usr/bin/env python3
"""Exact two-branch odd Laurent coefficients for the all-value port map."""
import sympy as S

eta,r,t,k,L,W,K,u=S.symbols("eta r t k L W K u")
mod=eta**2+S.Rational(1,3)
reduce=lambda x:S.rem(S.expand(x),mod,eta)
odd=lambda x:S.Poly(reduce(x),eta).coeff_monomial(eta)
iszero=lambda x:reduce(x)==0
eta_inv=-3*eta
s0=reduce(S.Rational(2,3)*W*eta_inv)
s1=reduce((S.Rational(4,3)*(L-k)-s0**2)*eta_inv/2)
s2=reduce((S.Rational(4,3)*K-2*s0*s1)*eta_inv/2)
j=1/u
s=eta/u+s0+s1*u+s2*u**2
B=(j+2*r)*s*s/4+(r-j)*t*s/2-j**3/4-j*k-j*t*t/2+k*r+r**3/4-r*t*t/4
b=reduce(-3*u**3*B)
B1,B2,B3=[S.expand(b).coeff(u,i) for i in [1,2,3]]
lB1=B1;lB2=B2-B1**2/2;lB3=B3-B1*B2+B1**3/3
xi3=reduce(((1+eta)/2)**3)
assert iszero(xi3-eta/3)
A=(r+t)/2
# log(nu) can be computed modulo the terms independent of the target
# from log(-f(X)) and -log(g); log of the jQ_i-r_i Q_c factor is even.
odd1=-odd(lB1)
odd2=-odd(lB2)
odd3=9*(A**3+k*A)-odd(lB3)
print(S.factor(odd1))
print(S.factor(odd2))
print(S.factor(odd3.subs(W,0)))
assert S.expand(odd1+S.Rational(3,2)*t)==0
assert S.expand(odd2-S.Rational(9,4)*r*t - S.Rational(3,2)*W*t)==0
target=S.Rational(3,8)*(10*t**3+9*r*t**2+6*r**2*t+3*r**3+12*k*r)
assert S.expand(odd3.subs(W,0)-target-(S.Rational(3,2)*L+S.Rational(15,2)*k)*t)==0
