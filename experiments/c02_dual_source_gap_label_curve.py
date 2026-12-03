#!/usr/bin/env python3
"""Exact symbolic regression for the C02 dual source-gap label-curve theorem."""

import sympy as sp

j, X, Y, z, w, k = sp.symbols("j X Y z w k")
r = z - w

def P(u):
    return u**3 + k*u

def Q(a,b):
    return a*a + a*b + b*b + k

def zeta(A, gap):
    y = A-gap
    D = P(z)-P(w)
    return sp.cancel((P(A)-P(y)-D)*r/(gap-r))

def theta(A, gap):
    y = A-gap
    lam = Q(z,w)/Q(A,y) - r/gap
    mu = Q(w,y)/Q(z,A) - (w-y)/(z-A)
    return sp.cancel(lam/mu)

# Voltage pole residue.
zX = zeta(X,j)
numz, denz = sp.fraction(zX)
qz, rz = sp.div(sp.Poly(numz,j), sp.Poly(denz,j))
assert sp.factor(rz.as_expr()) == -3*(z-X)*(X+w)*r**2

# Quotient phase reduced factors.
thX = sp.factor(theta(X,j))
nT,dT = map(sp.factor,sp.fraction(thX))
facN = sp.factor_list(nT)[1]
facD = sp.factor_list(dT)[1]
N = [f for f,e in facN if f.has(j)][0]
Dq = [f for f,e in facD if sp.Poly(f,j).degree()==2]
Aq = 3*X**2 - 3*X*j + j**2 + k
Bq = [f for f in Dq if sp.factor(f-Aq) != 0][0]

assert sp.factor(sp.resultant(N,j,j)) == -(3*X**2+k)*r
assert sp.factor(sp.resultant(N,Aq,j)) == (3*X**2+k)*Q(z,w)**2

# Full quadratic cancellation against Aq is exactly Q(z,w)=0.
lcN = sp.Poly(N,j).LC()
assert sp.factor(N - lcN*Aq) == j*Q(z,w)

# Reflection voltage classification.
zYref = zeta(Y,2*r-j)
zdiff = sp.factor(sp.together(zYref-zX).as_numer_denom()[0].subs(Y,2*r-X))
F = sp.expand((X-r)**2-w*z)
assert sp.factor(zdiff - 6*r**2*F) == 0

# Quotient-phase derivative on Y=2r-X, l=2r-j.
thYref = theta(Y,2*r-j).subs(Y,2*r-X)
Rth = sp.factor(sp.cancel(thYref/thX))
dnum = sp.factor(sp.together(sp.diff(Rth,j)).as_numer_denom()[0])
factors = sp.factor_list(dnum)[1]
param = [sp.factor(f) for f,e in factors if not f.has(j)]
H = [f for f,e in factors if f.has(j)][0]

U = z-2*w-X
B = X**2+4*X*w-5*X*z+k+4*w**2-10*w*z+7*z**2
assert any(sp.factor(f/U) in (1,-1) for f in param)
assert any(sp.factor(f/B) in (1,-1) for f in param)

# The H-factor cannot vanish identically on a live voltage-reflection branch.
A,W,K = sp.symbols("A W K")
subs_norm = {z:W+1,w:W,X:A,k:K}
Fn = sp.factor(F.subs(subs_norm))
Hp = sp.Poly(H.subs(subs_norm),j)
top = [sp.factor(Hp.coeff_monomial(j**d)) for d in [12,11,10]]
G = sp.groebner([Fn]+top,K,A,W,order="lex")
gb = [sp.factor(g.as_expr()) for g in G.polys]
assert W in gb
assert (A-1)**2 in gb

# On F=B=0 the quotient ratio is the predicted constant.
Kexpr = sp.solve(sp.Eq(B.subs(subs_norm),0),K)[0]
Rnorm = sp.cancel(Rth.subs(subs_norm).subs(K,Kexpr))
Ynorm = 2-A
qconst = -Q(Ynorm,W+1).subs(k,Kexpr)/Q(A,W+1).subs(k,Kexpr)
numdiff = sp.factor(sp.together(Rnorm-qconst).as_numer_denom()[0])
rem = sp.rem(sp.Poly(numdiff,A),sp.Poly(Fn,A)).as_expr()
assert sp.factor(rem) == 0

print("PASS: dual source-gap label curve reflection classification verified")
