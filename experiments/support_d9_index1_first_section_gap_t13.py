import sympy as S
t,b,c=S.symbols('t b c')
rv=S.symbols('r0:5');U=S.symbols('u0:6')
r=t**6+sum(u*t**i for i,u in enumerate(rv));Z=r*(-3*t*t+b*t+c)+sum(u*t**i for i,u in enumerate(U))
# Only high coefficients are requested; never compute irrelevant symbolic divisions.
P=S.Poly(Z**3,t);F={i:S.Integer(0) for i in range(13,19)}
for j in range(18,12,-1):
 F[j]=S.expand(-P.nth(j+6)/27-sum(rv[e]*F.get(j+6-e,0) for e in range(5)))
 assert F[18]==1
W=t**9
for i in range(8,3,-1):
 W+=S.expand((F[i+9]-S.Poly(W*W,t).nth(i+9))/2)*t**i
Y=sum(u*t**i for i,u in F.items())*36-36*r**3
if True:
 for a0,name in zip([6*Z*W,Z*Z,6*r*W,r*Z],['ZW','Z²','rW','rZ']):
  P0=S.Poly(a0,t); d=P0.degree()
  x=S.factor(S.Poly(Y,t).nth(d)/P0.LC())
  print(name,x,flush=True)
  Y=S.expand(Y-x*a0)
 r0,r1,r2,r3,r4=rv
 u0,u1,u2,u3,u4,u5=U
 G=(21*b**5+280*b**3*c+160*b**3*r4+432*b**2*r3+720*b**2*u5+720*b*c*c
    +1152*b*c*r4+1152*b*r2+1728*b*u4+1728*c*r3+1728*c*u5+3456*r1
    -1152*r4*u5+3456*u3)
 assert S.expand(S.Poly(Y,t).nth(13)+G/96)==0
 print("PASS: exact section gap coefficient at t^13")
