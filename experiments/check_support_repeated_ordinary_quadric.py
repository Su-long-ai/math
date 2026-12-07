#!/usr/bin/env python3
"""Actual early repeated slope ordinary-moment elimination (SymPy)."""
import sympy as S
Y,Z=S.symbols("a h")
f=lambda x:x**3+x
for C,roots,es,la,mu,alphas,beta in [
    (176,(9,-7,-6,2),(1,-1,-1,1),0,1,(1,2,2,3),7),
    (176,(9,-7,-6,2),(1,-1,-1,1),0,1,(1,2,2,2),9),
    (448,(10,-7,2,-6),(1,-1,1,-1),1,2,(1,2,2,3),-3),
]:
    a,b,c,d=roots
    h=sum(roots); L=b+c
    assert f(a)+f(b)+f(c)+f(d)==C!=0
    assert la*sum(e*r*r for e,r in zip(es,roots))+mu*h*h+sum(A*r for A,r in zip(alphas,roots))+beta==0
    A,B,Cc,D=alphas
    assert B==Cc
    G=C-f(Y)-f(Z-Y)
    assert G.subs({Y:a,Z:h}) % L == 0
    if la!=0:
        assert es[1]==-es[2]
        P=la*es[0]*(Y*Y-(Z-Y)**2)+mu*Z*Z+A*Y+D*(Z-Y)+beta
        rest=la*es[0]*(a*a-(Z-a-L)**2)+mu*Z*Z+A*a+B*L+D*(Z-a-L)+beta
        w=-rest/(la*es[1]*L)
        assert w.subs(Z,h)==b-c
        assert S.Poly(f(Z-a-L)+L*(L*L+3*w*w+4)/4-C+f(a),Z).degree() == 4
    elif D!=B:
        dpoly=-(mu*Z*Z+B*Z+(A-B)*Y+beta)/(D-B)
        P=Z-Y-dpoly
        assert dpoly.subs({Y:a,Z:h})==d
        assert P.subs({Y:a,Z:h})==L
    else:
        s=h-a
        assert (b+c)*(b+d)*(c+d)==(s**3+s-C+f(a))/3
        continue
    assert S.Poly(P,Z).degree()<=2 and P.subs({Y:a,Z:h}) % L == 0
    R=S.resultant(P,G,Z)
    assert R != 0 and R.subs(Y,a) != 0 and R.subs(Y,a) % L == 0
print("PASS: true two-repeat/three-repeat and mixed opposite-seat repeated-slope rows.")
