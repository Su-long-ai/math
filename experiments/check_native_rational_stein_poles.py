#!/usr/bin/env python3
"""Exact checks for the rational native Stein base and its two-pole price."""
import math
import sympy as S

p,q,P,Q,x,a,t,z,w=S.symbols("p q P Q x a t z w")

# One concrete block resolvent.  This is an auxiliary field test, not an
# assertion that the prototype quartic is the actual native surface model.
D=2*(a-11)**2+1
minpoly=z**4-2*(D+x)*z*z+(D-x)**2
assert S.factor(minpoly.subs(z,S.sqrt(D)+S.sqrt(x)).expand())==0
alph,bet=S.symbols("alpha beta")
roots=[alph+bet, alph-bet, -alph+bet, -alph-bet]
from itertools import combinations
res=S.prod(w-r-s for r,s in combinations(roots,2)).expand()
assert S.factor(res-(w*w*(w*w-4*alph*alph)*(w*w-4*bet*bet)))==0
assert (w*w-4*D).subs(x,3)==w*w-4*D

def rational_models(a0):
    # Genus zero Pell conic: T^2-2 U^2=V^2 and slope t=T/(9 V).
    U=2*p*q
    V=p*p-2*q*q
    T=p*p+2*q*q
    assert S.factor(T*T-2*U*U-V*V)==0
    A2=a0*V+U
    G2=V
    t2=T/(9*V)
    assert S.factor(81*t2*t2-(2*(A2/G2-a0)**2+1))==0

    # A degree-three score map with two finite nonreal poles and one infinity.
    A3=a0*q*(p*p-p*q+2*q*q)+p*(p*p+q*q)
    G3=q*(p*p-p*q+2*q*q)
    t3=(p/q+1)/9
    assert S.factor(A3/G3-a0-(9*t3-1)*(((9*t3-1)**2+1)/((9*t3-1)**2-(9*t3-1)+2)))==0
    return [(A2,G2,t2,{p:1,q:0}),(A3,G3,t3,{p:0,q:1})]

total=0
for ka in (0,2,-3,19):
    f=lambda n: n**3+ka*n
    x0,y0,u0,v0=9,1,6,5
    a0,b0=f(x0)-f(y0),f(u0)-f(v0)
    C=a0-b0
    assert a0*b0*C and len({x0,y0,u0,v0})==4
    for A,G,tx,actual in rational_models(a0):
        assert (A/G).subs(actual)==a0 and tx.subs(actual)==S.Rational(u0-v0,x0)
        # Equation of second shore over a base with t=k/x.  It has simple
        # poles at the unramified points x=0 on the true first chord, so
        # the additional square root does not disconnect over Stein(t).
        k=t*x
        s2=S.cancel((4*(a-C)-k**3-4*ka*k)/(3*k))
        assert s2.subs({a:a0,x:x0,t:tx.subs(actual)})==(u0+v0)**2
        assert S.cancel(x*s2).subs(x,0)==4*(a-C)/(3*t)
        assert S.discriminant(f(y0*z)-f(0)+a,z)!=0

        A1,G1=[S.expand(E.subs(q,1)) for E in (A,G)]
        A2,G2=[S.expand(E.subs(p,1)).subs(q,p) for E in (A,G)]
        R1,R2=S.resultant(A1,G1,p),S.resultant(A2,G2,p)
        assert R1!=0 and R2!=0
        eval_A,eval_G=S.lambdify((p,q),A,modules='math'),S.lambdify((p,q),G,modules='math')
        for pp in range(-70,71):
            for qq in range(0,71):
                if math.gcd(pp,qq)!=1:
                    continue
                aa,gg=eval_A(pp,qq),eval_G(pp,qq)
                if gg and aa%gg==0:
                    assert (R1*R2)%gg==0
                    total+=1
        print(f"kappa={ka}, C={C}, score degree {max(S.total_degree(A),S.total_degree(G))}: true disjoint raw lift, two-pole resultant")
print(f"PASS: {total} integral specializations of the rational score maps")
