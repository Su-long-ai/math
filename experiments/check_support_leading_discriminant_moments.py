import sympy as s
x,y,z,w,k=s.symbols('x y z w k')
j,J=x-y,z-w
m,M=x+y,z+w
S,Q=j-J,j*m-J*M
f=lambda x:x**3+k*x
u=f(x)-f(y)-f(z)+f(w)
K=(x-y)*(x-z)*(w-y)*(w-z)
a,L=j/J,(y-w)/J
A1=2*a*L+a*a-1
A2=3*a*L*L+3*a*a*L+a**3-1
D=9*j*J*(m-M)**2-3*S*S*(j*j+j*J+J*J)
assert s.cancel((9*A1*A1-12*A2*(a-1))*J**4-D)==0
assert s.expand(D-(9*Q*Q+12*k*S*S-12*u*S))==0
assert s.expand(D-(36*K-3*S**4))==0
for t in [((35,32,64,63),1),((7,4,28,27),1),((11,23,12,15),-7)]:
    roots,kap=t
    vals=dict(zip([x,y,z,w,k],(*roots,kap)))
    dd=D.subs(vals)
    assert dd==(36*K-3*S**4).subs(vals)
    assert dd==(9*Q*Q+12*k*S*S-12*u*S).subs(vals)
w,d,L,a,k=s.symbols('w d L a k')
xx=w+(L+a)*d
yy=w+L*d
zz=w+d
A1=2*a*L+a*a-1
A2=3*a*L*L+3*a*a*L+a**3-1
assert s.expand(f(xx)-f(yy)-f(zz)+f(w)-A2*d**3-3*A1*w*d*d-(a-1)*(3*w*w+k)*d)==0
print("B04 exact switch identity and both true moment/cross-gap discriminant forms checked")
