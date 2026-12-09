
import sympy as S
s,d,h,v=S.symbols('s d h v')

def residual(U,d):
 Q=s**4
 for i in range(3,-1,-1):
  Q+=S.factor(S.Poly(U-(s-d)*Q**2,s).nth(i+5)/2)*s**i
 F=S.Poly(U-(s-d)*Q**2,s)
 return F
r=s**3+6*s+2
Z=(-3*r+6)*s+6*(s*s+4)-h*r/4
H=S.solve(Z.subs(s,d),h)[0];V=4*S.Integer(11664)/(r.subs(s,d)**3)
F=residual(S.cancel(((4*(11664-Z**3)-v*r**3)/(108*r)).subs({h:H,v:V})),d)
L=[S.fraction(S.factor(F.nth(i)))[0] for i in range(5)]
assert S.polys.polytools.gcd_list(L)==1
# The p=c=0,b=3q rational critical point s0=0, in the nonzero Delta chart.
q=S.symbols("q")
r=s**3+q;Z=-3*s**4-h*r/4;l=-27*q**4
U,rem=S.div(4*(l-Z**3)-v*r**3,108*r,s)
assert rem==0
F=residual(U,(1-h)/12)
q0=S.solve(F.nth(4),q)[0]
assert S.cancel((4*h-1)*q0).is_polynomial(h,v)
f=[S.fraction(S.factor(F.nth(i).subs(q,q0)))[0] for i in range(4)]
G=S.Poly(S.gcd_list([S.resultant(f[3],f[i],v) for i in range(3)]),h,domain=S.QQ).monic()
assert G==S.Poly((h-S.Rational(1,4))**2,h,domain=S.QQ)
hh=S.Rational(1,4)
assert S.solve(F.nth(4).subs(h,hh),v)==[S.Rational(1,16)]
L=[S.fraction(S.factor(F.nth(i).subs({h:hh,v:S.Rational(1,16)})))[0] for i in range(4)]
assert S.polys.polytools.gcd_list(L)==1
print("PASS: critical pure shape with s0 nonrational or zero is empty")
