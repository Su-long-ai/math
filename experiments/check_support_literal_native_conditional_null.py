#!/usr/bin/env python3
"""Check literal one-source paired and deep-boundary jets."""
import sympy as S

u,k,x,y,d,e,lam,mu,R,S0,kappa,z = S.symbols("u k x y d e lam mu R S0 kappa z")
F=lambda q:q**3+kappa*q
T=(S0+F(k*u)-F(u))*((x-u)/((k-1)*u+d)+(y-lam*u)/((mu*k-lam)*u+e)-1)
main=-(k**3-1)*(mu*k*k-lam)/((k-1)*(mu*k-lam))
assert S.factor(S.limit(T/u**3,u,S.oo)-main)==0
second=(k**3-1)*(x/(k-1)+d/(k-1)**2+y/(mu*k-lam)+lam*e/(mu*k-lam)**2)
assert S.factor(S.limit((T-main*u**3)/u**2,u,S.oo)-second)==0

# Repeated primitive infinity, two deeper blowups.
# At D=z/u^2 the shared kappa correction in the two rho expansions
# affects their difference only to lower order; the C-dependent shift does not affect H's leading value.
c0=S.symbols("c0")
D=z/u**2
H=(S0+F(u+D)-F(u))*((x-u)/(D+d)+(y-lam*u)/(lam*D+c0/u**2+e)-1)
assert S.factor(S.limit(H/u,u,S.oo)+(1/d+lam/e)*(S0+3*z))==0

# Common roots of leading paired jet and Mellin's extra gap k-s,
# in the first exceptional at two distinct primitive branches.
w=S.symbols("w")
def mod3(poly):
    return S.rem(S.Poly(poly,w),S.Poly(w**2+w+1,w)).as_expr()
assert mod3((1-w)+(w)*(1-w*w))==0 # ratio (1-w)/(1-w²)=-w
assert mod3((w*w)*(w*w)-w)==0    # eta=w², eta²=w, and w²=eta
print("absolute two-dimensional leading and resonant deep literal coefficient verified")
