#!/usr/bin/env python3
import sympy as S
r,j,J,k,K,X,Xp,Y,Yp,z,w,kappa=S.symbols("r j J k K X Xp Y Yp z w kappa",nonzero=True)
u=S.symbols("u")
F=lambda x,a,b:x*(b-a)/((a-x)*(b-x))
D=S.factor(S.diff(F(u,k,K),u))
assert S.cancel(D-(K-k)*(k*K-u*u)/((k-u)**2*(K-u)**2))==0
C=lambda a,b,x:(x-a)/(x+2*a)*b
expr=S.factor((C(k,Y,u)-C(K,Yp,u)).subs({u:w*k,K:w*w*k},simultaneous=True))
assert S.cancel(expr-(w-1)*(Y/(w+2)+Yp/(1+2*w)))==0
lin=S.expand(((2*z-k*w*w)*(w+2)+Y*(1+2*w)))
assert S.Poly(lin,w).degree()==3 and S.Poly(lin,w).LC()==-k
G=lambda j,X:j*(j*j+3*X*X+4*kappa)/4
assert S.factor(G(w*w*j,-X/w)-G(j,X))==S.factor(j*((w**6-1)*j*j+4*kappa*(w*w-1))/4)
f=C(j,X,r)-C(J,Xp,r)
g=lambda s:C(k,Y,s)-C(K,Yp,s)
assert S.cancel((f+w*g(w*w*r)).subs({k:w*w*j,K:w*w*J,Y:-X/w,Yp:-Xp/w},simultaneous=True))==0
assert S.cancel((f+w*g(w*w*r)).subs({k:w*w*J,K:w*w*j,Y:Xp/w,Yp:X/w},simultaneous=True))==0
print("all-gap forward corrections: stationary derivative, physical head cubic, and direct/anti branches checked")
