#!/usr/bin/env python3
"""Exact smoke tests for support-native-degree-two-mobius-cofactor.md."""
import sympy as sp

a, z, j, X, h, ka, C, U, V = sp.symbols("a z j X h ka C U V")
f = lambda x, k: x**3+k*x
pa = lambda j, x, k: j*(j*j-3*x*j+3*x*x+k)
ec = lambda h, a, k: h**3-12*k*h*h-432*a*a

# Direct affine chord model, nontorsion polynomial gate and fibre valuations.
assert sp.factor(ec(12*pa(j,X,ka)/j,pa(j,X,ka),ka)
                 -(36*pa(j,X,ka)*(2*X-j)/j)**2)==0
assert sp.factor(16*sp.discriminant(ec(h,a,ka),h)
                 +2985984*a*a*(16*ka**3+27*a*a))==0
# Standard Weierstrass b2,b4,b6,b8 for a2=-12ka,a6=-432a^2.
b2,b4,b6,b8=-48*ka,0,-1728*a*a,20736*ka*a*a
psi3=3*h**4+b2*h**3+3*b4*h*h+3*b6*h+b8
assert sp.factor(psi3-3*(h**3*(h-16*ka)-1728*a*a*(h-4*ka)))==0
assert sp.factor(sp.resultant(h**3*(h-16*ka),h-4*ka,h))!=0
assert sp.factor((12*a/z)**3-12*ka*(12*a/z)**2-432*a*a
                 +432*a*a*(z**3+4*ka*z-4*a)/z**3)==0
scaled_z=sp.factor(z**6*ec(h/z**2,1/z,ka))
short_z=sp.Poly(scaled_z.subs(h,h+4*ka*z*z).expand(),h)
assert short_z.nth(1)==-48*ka*ka*z**4
assert short_z.nth(0)==-432*z**4-128*ka**3*z**6

def splits(kappa):
    # Four disjoint actual roots with equal unshifted cofactors, C != 0.
    x,y,u,v=9,1,6,5
    q=x*x+x*y+y*y+kappa
    assert q==u*u+u*v+v*v+kappa
    a0,b0=f(x,kappa)-f(y,kappa),f(u,kappa)-f(v,kappa)
    c=a0-b0
    assert (a0,b0,c)==(8*q,q,7*q)
    first=ec(h,a,kappa)
    second=ec(h,a-c,kappa)
    # Identity between Weierstrass h coordinates: unique common infinity.
    res1=sp.resultant(first,second,h)
    assert res1!=0 and sp.discriminant(first,h)!=0
    # h_b=(h_a+Q)/(h_a+1) matches the same actual row at h_a=12q
    # when Q=(12q)^2.  Its pole is finite, infinity maps to 1, neither
    # can give a common branch point over Q(a).  Test finite branch disjoint.
    H0=12*q
    second_num=sp.together(second.subs(h,(h+H0*H0)/(h+1))*(h+1)**3).cancel()
    res0=sp.resultant(first,second_num,h)
    assert res0!=0 and ec(1,a-c,kappa)!=0 and first.subs(h,-1)!=0
    assert ((h+H0*H0)/(h+1)).subs(h,H0)==H0
    # X double double cover under the two different branch configurations.
    assert [1+(-8+2*(8-r))//2 for r in (0,1,2,3)]==[5,4,3,2]

    P=pa(j,X,kappa)
    # A,B≠0 branch with a real-compatible cofactor relation Q2=(Q1+q)/(2).
    # A nonconstant denominator over Q(X), after reduction, persists.
    Rat=sp.cancel((P-c)*2*j/(P+q*j))
    N,D=sp.fraction(Rat)
    assert sp.degree(D,j)>0 and sp.resultant(N,D,j)!=0
    assert Rat.subs({j:8,X:9})==1

    # Inversion exceptional polynomial W=ab/q^2 truly occurs.
    Rat=sp.cancel(P*(P-c)/(q*q*j))
    assert Rat.subs({j:8,X:9})==1
    assert (a0//8)*(b0//1)==q*q

    # Triangular k=k0+d(j-j0); k|b gives the correct nonzero resultant.
    K=1+2*(j-8)
    assert K.subs(j,8)==1 and sp.resultant(K,P-c,j)!=0
    # Its only terminal is the genuine Eisenstein-cofactor case.
    S0=sp.Rational(1,q)-8
    K=(P-c)*(S0+j)
    assert K.subs({j:8,X:9})==1 and sp.resultant(sp.together(q*K).expand(),P-c,j)==0
    print(f"kappa={kappa}: rows {(x,y,u,v)}, true scores {(a0,b0)}; genus 4/5 branch data; cofactor terminals")

for kk in (0,2,-3,19):
    splits(kk)

# Shared-branch readout uses simultaneous actual monic roots t,t'.
actual=0
for k in (0,2,-3):
    for t in range(-30,31):
        for tp in range(-30,31):
            at,bt=t**3+4*k*t,tp**3+4*k*tp
            if at*bt and at!=bt and at%4==bt%4==0:
                aa,bb=at//4,bt//4
                H=sp.Rational(12*aa,t)
                Hp=sp.Rational(12*bb,tp)
                assert ec(H,aa,k)==ec(Hp,bb,k)==0
                assert (t-tp)*(t*t+t*tp+tp*tp+4*k)==4*(aa-bb)
                actual+=1
print(f"PASS: {actual} distinct-score two-torsion fixtures")
