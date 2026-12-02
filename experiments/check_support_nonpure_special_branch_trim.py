import sympy as s
T,H,Q,X,k,t,C,D,b,r,q=s.symbols('T H Q X k t C D b r q')
a=3*X*X+k
D0=t-a*H-3*X*C
GX=D0*r**3+3*X*C*r*r+a*H*r-t
assert s.expand(GX-(r-1)*(D0*r*r+(D0+3*X*C)*r+t))==0
assert s.expand(s.diff(GX,r).subs(r,1)-(3*t-3*X*(C+2*X*H)-2*k*H))==0
assert s.expand((D0+3*X*C)**2-4*t*D0-a*a*H*H-2*t*a*H+3*t*t-12*t*X*C)==0
G=D*r**3+3*b*C*r*r+(3*b*b+k)*H*r-t
v={D:-t*q**3/2,H:3*t*q/(2*k),b:0,r:1/q}
assert s.cancel(G.subs(v))==0 and s.cancel(s.diff(G,r).subs(v))==0
assert s.cancel((27*t*t*D+4*k**3*H**3).subs(v))==0
v={D:-2*t*q**3,C:t*q*q/b,k:-3*b*b,r:1/q}
assert s.cancel(G.subs(v))==0 and s.cancel(s.diff(G,r).subs(v))==0
assert s.cancel((t*D**2-4*b**3*C**3).subs(v))==0
J=H**4+3*Q*Q+4*k*H*H-4*t*H
f=lambda T:T**3+k*T
assert s.expand(J.subs(Q,2*X*H-H*H)-4*H*(f(X)-f(X-H)-t))==0
print("literal, zero and derivative-critical rooted branch identities checked")
