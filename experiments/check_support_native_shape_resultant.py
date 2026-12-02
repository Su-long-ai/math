import sympy as s
a,L,w,R,k=s.symbols('a L w R k')
f=lambda x:x**3+k*x
x=w+(L+a)*R;y=w+L*R;z=w+R
A1=2*a*L+a*a-1;A2=3*a*L*L+3*a*a*L+a**3-1
u=s.expand(f(x)-f(y)-f(z)+f(w))
assert s.cancel(u/R-A2*R*R-3*A1*w*R-(a-1)*s.diff(f(w),w))==0
mu=s.symbols('mu')
Q=A2*mu*mu+(-2*A2+3*A1)*mu+A2-3*A1+3*(a-1)
assert s.expand(Q.subs(mu,1)-3*(a-1))==0
assert s.expand(s.discriminant(Q,mu)-9*A1*A1+12*A2*(a-1))==0
for H in [a-1,A2,s.discriminant(Q,mu),Q.subs(mu,0)]:
    assert not s.Poly(H,a,L).is_zero
print("native shape map identity and nonzero B04 leading degeneracy polynomials verified")
