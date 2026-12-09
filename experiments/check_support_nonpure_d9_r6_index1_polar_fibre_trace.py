import sympy as S
t,s,p,a,b,c,j,T1 = S.symbols("t s p a b c j T1")
R=t**4*(t*t-1); Z=-3*t*t*(t*t-1)**3; W=6*t*(t*t-1)**4
assert S.expand(4*Z**3+3*R*W**2)==0
assert S.expand(W**2-(36*R**3-20*Z**2+60*R*Z+12*Z))==0
assert S.diff(R,t).subs(t,1)!=0 and S.diff(W,t).subs(t,1)==0
P0,P1,U0,U1,U2,U3,V0,V1,V2,V3,V4=S.symbols("p0 p1 u0:4 v0:5")
P=P0+P1*s; U=U0+U1*s+U2*s**2+U3*s**3; V=V0+V1*s+V2*s**2+V3*s**3+V4*s**4
dt=lambda F:F.subs(s,t*t)
dR=t*dt(P); dZ=t*dt(U); dW=dt(V)
dL=a*Z+b*R+c
F1=S.expand(12*Z**2*dZ+3*W**2*dR+6*R*W*dW)
raw=3*s*(s-1)*U+3*(s-1)**3*P+s*V
assert S.expand(F1-36*t*dt(s*(s-1)**5*raw))==0
F2=S.expand(2*W*dW-W*dL-(108*R**2+60*Z)*dR-(-40*Z+60*R+12)*dZ)
M = S.linear_eq_to_matrix(S.Poly(F1,t).all_coeffs()+S.Poly(F2,t).all_coeffs(),
    [P0,P1,U0,U1,U2,U3,V0,V1,V2,V3,V4,a,b,c])[0]
assert M.rank()==13
P=p*s; U=(s-1)**2*(T1+j*(s-1)); V=-3*(s-1)**3*(T1+j*(s-1)+p)
R=s*s*(s-1);Z=-3*s*(s-1)**3
Q=12*(s-1)**4*V-6*(s-1)**4*(a*Z+b*R+c)-(108*R*R+60*Z)*P-(-40*Z+60*R+12)*U
assert S.expand(S.expand(Q.subs(s,1+s)).coeff(s,2)+12*(T1+9*p))==0
assert S.expand(S.expand(Q.subs({T1:-9*p,s:1+s},simultaneous=True)).coeff(s,3)+12*j-180*p)==0
assert S.expand(Q.subs({T1:-9*p,j:15*p,s:0})+6*(c+90*p))==0
assert V.subs(s,1)==0
print("PASS: actual (4,1,1) first anti-tangent has nonzero gamma and zero simple-root trace jet")
