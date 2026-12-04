#!/usr/bin/env python3
"""Verify leading projective tangent cases used in the all-value degree bound."""
import sympy as S

u,a,b,T,H,k,t,c,w=S.symbols("u a b T H k t c w")
def cases(x,y,T=T,H=H,t=t):
    r=[a,b,x,y]
    t3=(T*y-H)/(x-y)
    m=[t,t+T,t3,t3+T]
    ep=[-1,1,1,-1]
    D=[r[i]*(r[i]**2+3*m[i]**2+4*k)/4 for i in range(4)]
    return [S.factor(ep[i]*(2*D[i]+r[i]**3)+sum(ep[h]*r[h]*(D[i]-D[h])/(r[i]-r[h])
                     for h in range(4) if h != i)) for i in range(4)]
def limit(e,d):
    return S.factor(S.limit(u**d*e,u,0))
Ls=cases(1/u,c/u)
expect=[(1-c**3)/4,(1-c**3)/4,(6-c*(1+c+c**2))/4,(-6*c**3+(1+c+c**2))/4]
assert all(S.factor(limit(L,3)-v)==0 for L,v in zip(Ls,expect))
Ls=cases(1/u,1/u-w)
assert S.factor(limit(Ls[2],3)-3*(1+3*T*T/w**2)/4)==0
Ldiff=S.factor(limit(Ls[0]-Ls[1],1))
assert S.rem(S.together(Ldiff-(a-b)*w).as_numer_denom()[0],w*w+3*T*T,w)==0
Ls=cases(1/u,1/u-w*u)
assert S.factor(limit(Ls[2],5)-9*T*T/(4*w*w))==0
assert S.factor(limit(Ls[0],5))==0
L0=cases(1/u,1/u-w*u,T=0)
assert S.factor(limit(L0[2],3)-3*(1+H*H/w**2)/4)==0
print("exact checks passed: different poles, parallel finite gap, vanishing gap")
