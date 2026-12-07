#!/usr/bin/env python3
"""Exact two-boundary, two-recut same-sign gap resultant check."""
import sympy as S
a,s,q,t,k,x,y,z=S.symbols("a s q t k x y z")
W=s*s-2*a*s+q
K=3*q*q+s**4+4*k*s*s-4*t*s
Fa=6*s*a*a-6*(q+s*s)*a-2*k*s+3*q*s+s**3+2*t
assert S.expand(2*s*Fa-3*W*W+K)==0
Q=lambda x,y:x*x+x*y+y*y+k
sym,rest,pair=S.symmetrize(Q(a,x)*Q(a,y),[x,y],formal=True)
assert rest==0
N=S.expand(sym.subs({pair[0][0]:2*a-s,pair[1][0]:((2*a-s)**2-2*a*a+q)/2}))
F=lambda x:x**3+x
ra,rb,rc,rd=9,2,7,6
ca,cb,cc,cd=3,30,21,26
tt=F(ra)+F(rb)-F(rc)-F(rd)
assert len({ra,rb,rc,rd,ca,cb,cc,cd})==8 and tt==F(ca)+F(cb)-F(cc)-F(cd)==176
ss=ra+rb-rc-rd;qq=ra*ra+rb*rb-rc*rc-rd*rd;uu=F(ra)-F(rc);vv=F(ra)-F(rd)
K0=K.subs({s:ss,q:qq,t:tt,k:1})
AA=-S.Rational(uu+vv-tt,K0)+q-s-2
BB=S.Rational(uu*vv,K0)
for u in (uu,vv):
    assert (u*(u-tt)+K*(AA*u+BB)).subs({s:ss,q:qq,t:tt,k:1})==0
j=ra-rb
values={a:ra,s:ss,q:qq,t:tt,k:1}
for R in [Fa,180*K*AA,360*(4*N-24*BB*W)]:
    assert R.subs(values)%j==0
polys=[expr.subs({t:tt,k:1}) for expr in [Fa,K*AA,4*N-24*BB*W]]
qs=S.solve(polys[0],q)[0]
r1,r2=[S.Poly(S.fraction(S.cancel(expr.subs(q,qs)))[0],s,domain=S.QQ.frac_field(a)) for expr in polys[1:]]
div=S.gcd(r1,r2)
sl=S.Poly(s-2*a,s,domain=S.QQ.frac_field(a))
while not div.rem(sl):
    div=div.exquo(sl)
assert div.degree()==0
r,d=S.symbols("r d")
lead=N.subs({q:r,s:1,k:0,a:(1+r-d)/2},simultaneous=True)
lead=S.Poly(S.rem(lead,d*d-r*r-S.Rational(1,3),d),d)
assert S.expand(lead.nth(0)-(3*r*r+1)*(18*r*r+15*r+7)/12)==0
assert lead.as_expr().subs(r,0)==S.Rational(7,12)-d
print("PASS: genuine paired moment-critical 8-root fixture, true j-boundaries, exact generic elimination and leading norm.")
