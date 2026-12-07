#!/usr/bin/env python3
"""Exact coefficient certificate for the degree-(7,9,9), ordinary-sum-degree-3 branch."""
import sympy as s
U,C,p,b,d,e,q=s.symbols('U C p b d e q')
a=-1/(3*C);h=(1-p*a)/3
g=C/4;m=a*U*U+b*U+d;n=h*U+e;Q=U+q
P=s.Poly(s.expand(p*m*m+3*Q*m*n+p*p*n*n/3),U)
S=s.Poly(s.expand(Q*m**3+2*p*p*m*m*n/3+p*Q*m*n*n+(Q*Q-2*p**3/27)*n**3),U)
K=S.nth(0);kap=-P.nth(0)
L=s.cancel(-(P.as_expr()+kap-3*g*g*U*U)/U)
G=s.expand(S.as_expr()+(2*g**3+s.Rational(1,4))*U**3+kap*(1-g)*U-g*U**2*L+s.Rational(1,3)/C*U*L**2-K)
A=s.Poly(G,U)

cc,P,B,D,E,Q=s.symbols("c P B D E Q")
sb={C:cc**2,p:cc**2*P,b:cc*B,q:cc**3*Q,d:cc**4*D,e:cc**3*E}

fs={i:s.factor(s.fraction(s.factor(A.nth(i).subs(sb)))[0]) for i in range(6,0,-1)}
E0=s.solve(fs[6],E)[0];D0=s.solve(fs[5].subs(E,E0),D)[0]
ds={i:s.factor(s.fraction(s.factor(fs[i].subs(E,E0).subs(D,D0)))[0]) for i in range(4,0,-1)}
for i in ds:
 assert ds[i] != 0

Z,v=s.symbols('Z v')
def bz(f):
 ans=s.Poly(f.subs(B,v*Q),Q)
 odds={((i%2)) for (i,),c in ans.terms()}
 assert len(odds)==1
 odd=next(iter(odds))
 return s.factor(sum(c*Z**((i-odd)//2) for (i,),c in ans.terms()))
p4=bz(s.Poly(ds[4],cc).nth(3))
p2=bz(s.Poly(ds[2],cc).nth(9))
p3=bz(s.Poly(ds[3],cc).nth(6));q3=bz(s.Poly(ds[3],cc).nth(0))
p1=bz(s.Poly(ds[1],cc).nth(12));q1=bz(s.Poly(ds[1],cc).nth(10))

P4=s.Poly(p4,Z);g0=s.Poly(P4.nth(0),P,v);g1=s.Poly(P4.nth(1),P,v)
def hval(F):
 po=s.Poly(F,Z);d=po.degree();out=s.Poly(0,P,v)
 for (i,),co in po.terms():out+=s.Poly(co,P,v)*(-g0)**i*g1**(d-i)
 return out
F2p=hval(p2);A3=hval(p3);B3=hval(q3);A1=hval(p1);B1=hval(q1)
RRp=B3*A1**3-A3*B1**3*g1
print('generic degree',F2p.total_degree(), RRp.total_degree(), 'terms',len(F2p.terms()),len(RRp.terms()),flush=True)
fac=F2p.factor_list()[1]
print('F2 factors',[(f.degree(P),f.degree(v),e) for f,e in fac],flush=True)
def prim(H):
 return s.Poly(H,P,v,domain=s.QQ).monic().as_expr()
bad=[3*v+1, 2*P-3, 2*P+3, 12*P*P*v+8*P*P-9]
assert {prim(f.as_expr()) for f,e in fac if RRp.set_domain(s.QQ).rem(f.set_domain(s.QQ)).is_zero}=={prim(x) for x in bad}
# Common factors from denominator loss are all forbidden in the generic chart.
assert s.expand(g1.as_expr().subs(v,-s.Rational(1,3)))==0
assert s.expand(g0.as_expr().subs(P,s.Rational(3,2)))==0
sb_bad={v:(9-8*P**2)/(12*P**2)}
Z_bad=s.factor(-g0.as_expr().subs(sb_bad)/g1.as_expr().subs(sb_bad))
assert Z_bad==4*P**3/27
assert s.simplify(p3.subs(sb_bad).subs(Z,Z_bad))==0
assert s.simplify(q3-11337408*(2*P+3)**2)==0
# The denominator intersection is finite, and the only case where p2 can
# also vanish identically in Z has p3=0 but q3!=0.
assert s.factor(s.resultant(g1.as_expr(),g0.as_expr(),v))==-2834352*(2*P-3)**5*(2*P+3)**11
G=s.groebner([g1.as_expr(),g0.as_expr()]+s.Poly(p2,Z).all_coeffs(),P,v)
assert G.reduce((3*v+1)**4)[1]==0
assert s.Poly(g0.as_expr().subs(v,-s.Rational(1,3)),P).as_expr()==s.Poly(6*(2*P-3)**2*(2*P+3)**3,P).as_expr()
sb0={P:s.Rational(3,2),v:-s.Rational(1,3)}
assert p3.subs(sb0)==0 and q3.subs(sb0)==408146688
# Q=0: with B!=0 the two other equations give a nonzero univariate.
b0=(243-64*P**5-144*P**4+216*P**2+324*P)/(2916*P)
assert s.factor(ds[4].subs({Q:0,P:0}))==-2187*B*cc**3
p20=s.cancel(ds[2].subs(Q,0)/(B*cc**9)).subs(B**2,b0)
assert s.simplify(p20-6*(2*P-3)*(2*P+3)**4*(32*P**5+208*P**4+840*P**3+288*P**2+648*P-243))==0
# With Q=B=0, eliminate c^2 between c^6*a+b=0 and c^2*d+e=0.
j3=s.Poly(ds[3].subs({Q:0,B:0}),cc);j1=s.Poly(ds[1].subs({Q:0,B:0}),cc)
assert s.degree(j3.nth(0)*j1.nth(12)**3-j3.nth(6)*j1.nth(10)**3,P)==38
# 2P+3=0: sixth coefficient kills E; fifth gives Q=-3B.
hbad={P:-s.Rational(3,2),E:0}
assert s.factor(fs[6].subs(P,-s.Rational(3,2)))==18*E
assert s.factor(fs[5].subs(hbad))==162*(3*B+Q)**2
hbad[Q]=-3*B
assert s.simplify((s.factor(fs[3].subs(hbad)))-(-11337408*(D*cc**3-1)*(D*cc**3+1)))==0
assert s.simplify((s.factor(fs[2].subs(hbad)))-(236196*B*D**2*cc**9))==0
assert s.simplify((s.factor(fs[1].subs(hbad).subs(B,0)))-(-s.Rational(2187,2)*D**2*cc**10*(-8*D*cc**2+cc**2-12)))==0
print("generic factors and all exceptional loci verified")

# c=0, derived by exact trace/norm in the depressed cubic field.
ell,a=s.symbols('ell aa');m=a*((U+q)**2-ell);n=-p*a*(U+q)/3;Q0=U+q
NP=Q0*m**3+2*p*p*m*m*n/3+p*Q0*m*n*n+(Q0**2-2*p**3/27)*n**3
T7=lambda W:W**7-7*ell*W**5+14*ell**2*W**3-7*ell**3*W
assert s.expand((NP-a**3*T7(Q0)).subs(ell,p**3/27))==0
quart=s.Poly(s.cancel((T7(U+q)-T7(q))/U+U**2/(4*a**3)),U)
J=s.Rational(7,2)*q
H=(quart.nth(4)-J*J)/2
I=(quart.nth(3)-2*J*H)/2
dsq=s.Poly(s.expand((U**3+J*U**2+H*U+I)**2-quart.as_expr()),U)
assert s.simplify((s.factor(dsq.nth(1)))-(-7*q*(-12*ell+17*q**2)*(-4*ell+q**2)/64))==0
assert s.simplify(dsq.nth(2).subs(q*q,4*ell))==-1/(4*a**3)
assert s.simplify((s.factor(dsq.nth(2).subs(q*q,12*ell/17)))-(-(196*ell**2*a**3+289)/(1156*a**3)))==0
print("c=0 coefficient and cube-valuation obstruction verified")
