"""Symbolic check of the actual normalized cubic graph-edge curl."""
import sympy as s
a,b,x,y,k,j,g,r,C,H = s.symbols("a b x y k j g r C H")
A,X,B,Y = s.symbols("A X B Y")
Q=lambda u,w:u*u+u*w+w*w+k
P=lambda u:u**3+k*u
c=lambda u,w:Q(u,w)/(u-w)
qnum=Q(a,x)*Q(b,y)-Q(b,x)*Q(a,y)
e2=a*b+a*x+a*y+b*x+b*y+x*y
assert s.expand(qnum+(a-b)*(x-y)*(e2-k))==0
F=-A*A*Y+A*A*k+A*B*X+A*X*Y+A*X*k+2*B*B-B*X*X+5*B*Y-3*B*k+X*X*k+2*Y*Y-3*Y*k+k*k
N=Q(a,x)*Q(b,y)*(b-x)*(a-y)-Q(b,x)*Q(a,y)*(a-x)*(b-y)
assert s.expand(N+(a-b)*(x-y)*F.subs({A:a+b,X:x+y,B:a*b,Y:x*y}))==0
equal=(A+2*X)*(2*A+X)*((2*C/(A*X)-A-X)**2+3*(A-X)**2+12*k)/36
exact=F.subs({B:(A*A+k-C/A)/3,Y:(X*X+k-(C-H)/X)/3})
correct=(H*(2*A**3*X+3*A*A*X*X-4*A*C+4*A*X**3-5*C*X)+2*A*H*H)/(9*A*X*X)
assert s.cancel(exact-equal-correct)==0
T=s.symbols("T")
assert s.expand(e2.subs({t:t+T for t in [a,b,x,y]},simultaneous=True)-e2-3*(a+b+x+y)*T-6*T*T)==0
j=x-y;r=a-b;g=P(x)-P(y)
original=(P(a)-P(x))*(j*j*Q(a,b)-g*r)/(j*g*((a-x)*Q(b,y)-(b-y)*Q(a,x)))
factored=j*r/g*(a-x)/(b-y)*c(a,x)*(c(a,b)-c(x,y))/(c(b,y)-c(a,x))
assert s.cancel(original-factored)==0
# Actual Ramanujan equal graph scores; still do not treat a graph factor as total phase.
controls={a:1,b:12,x:9,y:10,k:0}
assert (P(a)+P(b)-P(x)-P(y)).subs(controls)==0
assert (c(a,x)*c(b,y)/(c(b,x)*c(a,y))).subs(controls)!=1
print("old CP20 graph-edge factor, biquadratic numerator, equal score factorization, exact score-offset correction and real equal-score control OK")
