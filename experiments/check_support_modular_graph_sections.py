import sympy as s
X,Y,Z,z,T,k,h,p,q,r,l,v1,v2,v3,a=s.symbols('X Y Z z T k h p q r l v1 v2 v3 a')
f=lambda u:u**3+k*u
x=[X,Y,Z]
v=[v1,v2,v3]
exp=s.Poly(s.expand(sum(f(x[i]+l*v[i])-f(x[i]) for i in range(3))),l)
assert exp.nth(3)==sum(t**3 for t in v)
assert exp.nth(2)==3*sum(x[i]*v[i]**2 for i in range(3))
assert s.expand(exp.nth(1)-sum((3*x[i]**2+k)*v[i] for i in range(3)))==0
assert s.expand(sum(t**3 for t in v)-3*v1*v2*v3 -(v1+v2+v3)*(v1*v1+v2*v2+v3*v3-v1*v2-v1*v3-v2*v3))==0
H=lambda x,y,z:x*x+y+2*z+3
norm=s.Poly(s.expand(a**4*H(X/a,Y/a,Z/a)*H(-X/a,-Y/a,-Z/a)),a)
assert all(e[0]%2==0 for e,c in norm.terms())
assert s.expand((f(a*X)-a**3*(X**3+X)).subs(k,a*a))==0
S=h/k
xx=(1+r)*S/2
yy=(1-r)*S/2
assert s.rem(s.together(f(xx)+f(yy)-h).as_numer_denom()[0],3*r*r+1,r)==0
assert s.rem(s.together(xx**3+yy**3).as_numer_denom()[0],3*r*r+1,r)==0
print("modular direction equations, score scaling and exact cubic-polynomial sections verified")
