#!/usr/bin/env python3
"""Actual native four-recut obstruction. Requires SymPy; no asymptotic test."""
import sympy as s
from itertools import combinations
v,u=s.symbols('v u');f=lambda x:x**3-3*x
C=lambda z:60*z*z-2;B=lambda z:3*z*(20*z*z-1)
W=B(v);A=(W-60)/5;t=s.expand(f(A)+1942)
E=[(W-10)/5,(7*W-20)/5,C(v),(7*W+30)/5]
F=[A,B(u)-10,C(u),B(u)+10]
q=lambda x,y:x*x+x*y+y*y-3
def face_factors(e,c):
 x,y=e;X,Y=c; j=x-y;r=X-Y
 return [j,r,j-r,f(x)-f(y),f(X)-f(Y),f(X)-f(x),j*q(X,Y)-r*q(x,y),(X-x)*q(Y,y)-(Y-y)*q(X,x)]
tests=[]
for i,x in enumerate(E+F):tests.extend([('raw zero',x),('score zero',f(x))])
for i,j in combinations(range(8),2):
 x,y=(E+F)[i],(E+F)[j]
 for sg in (-1,1):tests.extend([('raw alias',x+sg*y),('score alias',f(x)+sg*f(y))])
T=s.Poly(t,v).clear_denoms()[1].primitive()[1]
for o,p in enumerate([(0,1,2,3),(0,2,1,3),(1,0,3,2),(2,0,3,1)]):
 a,b,c,d=[E[i] for i in p];A,B1,C1,D=[F[i] for i in p]
 for typ,e,e1 in [('E-vert',(a,b),(c,d)),('F-vert',(A,B1),(C1,D)),('upper',(a,b),(A,B1)),('lower',(c,d),(C1,D))]:
  tests.extend([(str(o)+typ+str(i),g) for i,g in enumerate(face_factors(e,e1))])
# Leading coefficient preserved modulo 11 and irreducible degree 9 there:
# a nontrivial characteristic-zero common factor would have to reduce
# to the full degree-9 polynomial, but each gate has a nonzero remainder.
modT = T.set_modulus(11)
assert T.degree() == modT.degree() == 9 and modT.is_irreducible
for typ,g in tests:
 coeff=s.Poly(g,u).all_coeffs()
 assert any(not s.rem(s.Poly(c0,v).clear_denoms()[1].set_modulus(11), modT).is_zero
            for c0 in coeff), typ
assert len(tests)==256
print("PASS",len(tests),"symbolic four-recut gates mod 11")
print("t*125 =",s.factor(t*125))

from fractions import Fraction
from math import isqrt
from sympy import isprime

def native_check():
    s_v=15; oldp=27941
    W=3*s_v*(20*s_v*s_v-1); c0=60*s_v*s_v-2
    a0=(W-60)//5
    left=((W-10)//5,(7*W-20)//5,c0,(7*W+30)//5)
    T0=f(a0)+1942
    assert isprime(oldp) and T0 and T0 % oldp == 0
    def level(X):return f(X[0])-f(X[1])-f(X[2])+f(X[3])
    assert level(left)==T0
    def factor_phi(X):
        x,y,z,w=X
        return ((f(z)-f(x))*((x-y)*q(z,w)-(z-w)*q(x,y)),
                (z-x)*q(w,y)-(w-y)*q(z,x))
    def V(e,g):
        n=e+g
        fs=[factor_phi(tuple(n[j] for j in I)) for I in
            ((0,1,4,5),(2,3,6,7),(0,1,2,3),(4,5,6,7))]
        if not all((a%oldp and b%oldp) for a,b in fs):return None
        r=[Fraction(a,b) for a,b in fs]
        return r[0]*r[1]/(r[2]*r[3])
    def U(e):
        s0,s1,s2,s3=map(f,e)
        return Fraction((s1-s3)*(s2-s3),(s0-s2)*(s0-s1))
    def rss(R):return R.numerator*pow(R.denominator,-1,oldp)%oldp
    def sqrat(R):
        return R>0 and isqrt(R.numerator)**2==R.numerator and isqrt(R.denominator)**2==R.denominator
    rosters=[]; packed=[];protected_raw=set();protected_score=set()
    for x in (*left,a0):
        protected_raw.update((x%oldp,-x%oldp))
        protected_score.update((f(x)%oldp,-f(x)%oldp))
    assert len(protected_score)==len(protected_raw)==10
    for i in range(100,1200):
        bi=3*i*(20*i*i-1);ci=60*i*i-2
        right=(a0,bi-10,ci,bi+10)
        assert level(right)==T0
        r0={eps*x%oldp for x in right[1:] for eps in (-1,1)}
        r1={eps*f(x)%oldp for x in right[1:] for eps in (-1,1)}
        if len(r0)!=6 or len(r1)!=6 or r0&protected_raw or r1&protected_score:continue
        perms=((0,1,2,3),(0,2,1,3),(1,0,3,2),(2,0,3,1))
        vs=[V(tuple(left[j] for j in P),tuple(right[j] for j in P)) for P in perms]
        if any(x is None for x in vs):continue
        word=vs[0]*vs[1]/(vs[2]*vs[3])
        raw_ratio=(f(right[0])-f(left[0]),f(right[3])-f(left[3]))
        direct=Fraction(*raw_ratio)**2
        assert word==U(left)*U(right)*direct
        assert rss(word)==rss(direct) and pow(rss(word),(oldp-1)//2,oldp)==1
        assert all(not sqrat(word/old) for old in packed)
        rosters.append(right);packed.append(word)
        protected_raw.update(r0);protected_score.update(r1)
        if len(rosters)==64:break
    assert len(rosters)==64
    print("PASS old p =",oldp,"exact t =",T0,"64 literal native squares, 64 distinct rational squareclasses")

native_check()
