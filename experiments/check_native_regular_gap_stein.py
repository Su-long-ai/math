#!/usr/bin/env python3
"""Exact fixtures for the normal-ring native Stein gap receiver."""
import sympy as S

X,Y,T,A,B,c,z=S.symbols("X Y T A B c z")
f=lambda z,k:z**3+k*z

# Diagonal pure scoreboard with arbitrary nonzero intercept and coefficient.
x,y,u,v=9,1,6,5
a0,b0=f(x,0)-f(y,0),f(u,0)-f(v,0)
for alpha,r0 in [(2,3),(-3,2),(S.Rational(5,7),S.Rational(4,3))]:
    intercept=a0-alpha*r0**3
    D=f(x,0)-intercept
    assert y**3+alpha*r0**3==D!=0
    H,YY=-4*alpha*y*r0,4*alpha*(y**3-alpha*r0**3)
    assert YY**2==H**3+16*(alpha*D)**2
    assert (D+YY/(4*alpha))/2==y**3

count=0
for kap in (0,2,-3,19):
    a0,b0=f(x,kap)-f(y,kap),f(u,kap)-f(v,kap)
    C=a0-b0
    for m in (2,3,4,5):
        # m=3 remains unaligned: from lambda^3=-1 and kap*lambda+5=0.
        extra=5*T if m==3 else 0
        if m==3:
            assert S.resultant(z**3+1,kap*z+5,z)!=0
        P=T**m+extra+a0
        F=f(Y,kap)+P-f(X,kap)
        Bb=P-C
        K1=X+Y-9
        E=S.resultant(F,K1,Y)
        assert S.resultant(E,Bb,T)!=0
        # After fixing the other head the same actual variable is exposed.
        assert S.resultant(S.resultant(F,K1,X),Bb,T)!=0
        values={T:0,X:x,Y:y}
        assert [g.subs(values) for g in (P,Bb,K1)]==[a0,b0,1]
        for k in (K1, b0*K1/Bb, Bb/(b0*K1), X/9):
            # first polynomial, then rational with poles only at b=0, then
            # the allowed choice of reciprocal cofactor, then a one-head alias
            assert k.subs(values)==u-v
            assert 3*k.subs(values)*(u+v)**2==4*b0-(u-v)**3-4*kap*(u-v)
            count+=1
        assert S.resultant(S.resultant(F,X/9,X),Bb,T)!=0

    # Truly aligned translated cubic reduces to the exact two-factor norm.
    r0=S.Rational(2,3)
    intercept=a0-f(r0,kap)
    D=f(x,kap)-intercept
    assert D==(y+r0)*(y*y-y*r0+r0*r0+kap)
print(f"PASS: {count} true four-root regular/reciprocal fixtures, cubic alignment and fixed rational 3-torsion")
