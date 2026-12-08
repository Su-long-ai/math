#!/usr/bin/env python3
"""Integer resultants and rational-root cuts for actual anti-lag formulae."""
from fractions import Fraction
from itertools import product
from math import gcd, isqrt
from collections import Counter
from sympy import symbols, Poly, gcd as pgcd, resultant

z=symbols('z')
checked=0
rational_roots=0
Cubic=[(1,0,0),(2,1,0),(8,2,3),(6,4,-9),(3,-1,-2)]
for lc,bb,dd in Cubic:
    def f(x): return lc*x**3+bb*x*x+dd*x
    for q in range(1,lc+1):
        if lc%q:continue
        for a,h in product(range(-20,20), range(1,16)):
            if gcd(a,q)!=1:continue
            w=Fraction(a,q)
            G=f(h)-f(w)
            if not G or G.denominator!=1:continue
            Fq=lambda u: lc*u**3+bb*q*u*u+dd*q*q*u
            assert Fq(q*h)-Fq(a)==q**3*G and (q**3*int(G))%(q*h-a)==0
            rational_roots+=1
    for A in [-18,-5,2,5,13,312]:
        t=lc*z**3+bb*z*z+dd*z-A
        candidates=[(z+1,z-1),(2*z+1,1),(t,2),(t*(z+1),3),(255,1),
                    ((z+3)**3,z*z-2),(t+2,z+2),(z*z+2*z+1,1)]
        for P,Q in candidates:
            assert pgcd(Poly(P,z),Poly(Q,z)).degree()==0
            B=pgcd(Poly(P,z,domain='QQ'),Poly(t,z,domain='QQ'))
            P2=Poly(P,z,domain='QQ').exquo(B).clear_denoms()[1]
            F2=Poly(t,z,domain='QQ').exquo(B).clear_denoms()[1]
            R=int(resultant(Q,P,z))
            if not R:raise AssertionError
            for v in range(1,111):
                p0=Poly(P,z).eval(v)
                q0=Poly(Q,z).eval(v)
                t0=Poly(t,z).eval(v)
                if not p0 or not q0 or not t0:continue
                lab=Fraction(int(p0),int(q0))
                compl=Fraction(int(t0),1)/lab
                if lab.denominator!=1 or compl.denominator!=1:continue
                if Poly(Q,z).degree()>0:
                    assert R%q0==0
                elif P2.degree()>0:
                    # Normalize the canceled quotient's numerator and denominator
                    rat=Poly(t,z,domain='QQ').exquo(B)
                    den=Poly(P,z,domain='QQ').exquo(B)
                    a,ri=rat.clear_denoms()
                    b,di=den.clear_denoms()
                    ri=b*int(q0)*ri
                    di=a*di
                    R2=int(resultant(di.as_expr(),ri.as_expr(),z))
                    assert R2 and R2%di.eval(v)==0
                else:
                    assert Poly(P,z).degree()==B.degree()
                checked+=1

degen=quadratic=bilinear=0
for a,b,c,e in [(1,2,3,-14),(1,-2,3,-6),(2,3,2,-24),(4,-3,1,-19)]:
  for p,d in product(range(1,100),repeat=2):
    if a*p*d+b*p+c*d+e:continue
    assert (a*p+c)*(a*d+b)==b*c-a*e
    bilinear+=1
for a,b,c in [(5,2,0),(1,-1,2),(1,2,1),(-2,1,21),(1,4,9)]:
    for x in range(-100,101):
        L=a*x*x+b*x+c
        if L<0:continue
        y=isqrt(L)
        if y*y!=L:continue
        assert (2*a*x+b)**2-4*a*y*y==b*b-4*a*c
        if b*b==4*a*c:degen+=1
        else:quadratic+=1
assert rational_roots>200 and checked>20 and quadratic>0 and bilinear>0
print("rational_root_scalings",rational_roots,"two_integer_label_cases",checked,
      "nonzero_norm_quadratic",quadratic,"split_zero",degen,"bilinear_pairs",bilinear)
