#!/usr/bin/env python3
import sympy as S

r,j,k,C,t,K,a,w,x=S.symbols("r j k C t K a w x", nonzero=True)
h=w**-2
s=r+C*w*w
u1=-(r*r+4*K)/(6*a)
v1=u1-a*(t+C/r)/2
u=a/w+u1*w
score=lambda z:z**3+K*z
q=lambda z,zz:z*z+z*zz+zz*zz+K
a2rel=lambda f:S.cancel(S.powdenest(S.simplify(f),force=True)).subs(a*a,4/(3*r))
def constant(f): return S.simplify(S.expand(f).coeff(w,0))
def coeff(f,jj): return S.simplify(S.expand(f).coeff(w,jj))

for eps in [1,-1]:
    v=eps*(a/w+v1*w)
    ch,ct=(u+r)/2,(u-r)/2
    dh,dt=(v+s)/2,(v-s)/2
    U=S.expand(score(dh)-score(ch))
    sec=S.expand((dh-ch)*q(dt,ct)-(dt-ct)*q(dh,ch))
    NperU=S.series(r*(h-t)/s-s*h/r,w,0,2).removeO()
    assert S.simplify(NperU+(t+2*C/r))==0
    assert len([k0 for k0 in range(-4,0) if coeff(sec,k0)!=0])==0
    if eps==1:
        assert S.simplify(coeff(U,-1)+3*a**3*(t+C/r)/16)==0
        assert S.simplify(constant(sec).subs(a*a,4/(3*r))-(t+2*C/r))==0
    else:
        assert S.simplify(coeff(U,-3)+a**3/4)==0
        assert S.simplify(constant(sec).subs(a*a,4/(3*r))-(t+2*C/(3*r)))==0

L=x+r/(j-r)+k/(k-r)
assert S.simplify(S.limit((r-j)*L,r,j)+j)==0
assert S.simplify(S.limit((r-k)*L,r,k)+k)==0
print("full vertical gauges: all same/opposite score-leading coefficients checked")
