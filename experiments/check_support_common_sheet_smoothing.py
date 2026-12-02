import sympy as s
z,g,c,L,u,v,t,w,U,V,q,p=s.symbols('z g c L u v t w U V q p')
A=4-L**3
Q=A*(z*z+g*g)+2*(2+L**3)*g*z+4*c*(1-L)
C=12*g*g+4*c*(1-L)
assert s.expand(Q.subs(z,g+t)-(A*t*t+12*g*t+C))==0
assert s.expand(Q.subs(z,g+g*w)-g*g*(A*w*w+12*w+12)-4*c*(1-L))==0
s0=L*(z-g)
f=lambda x:x**3+c*x
X=(s0+v)/2;Y=(s0-v)/2
assert s.expand(4*(f(X)+f(Y)-f(z)+f(g)-u)-((z-g)*(3*L*v*v-Q)-4*u))==0
E=36*q*q*A*V-3*q*q*U*U*A*A-c*(1-L)*(12+U*A)**2
tt=q-g
assert s.cancel(E.subs({U:12*g/(A*tt),V:C/(A*tt*tt)}))==0
# Reorder actual positive row (1,17,2,6) in chord difference signs.
a,b,cc,d=1,2,6,17
p=47;f1=lambda x:x**3+x
u=f1(a)-f1(b)-f1(cc)+f1(d)
l=(a-b)*pow(cc-d,-1,p*p)%(p*p)
C=(12*d*d+4*(1-l))%(p*p)
assert u==4700 and u%(p*p) and C%p
shift=(-4*(u//p)*pow(C,-1,p))%p
assert ((4-l**3)*(p*shift)**3+12*d*(p*shift)**2+C*p*shift+4*u)%(p*p)==0
print("same-sheet normalizations, exact carry identity and native smoothing digit checked")
