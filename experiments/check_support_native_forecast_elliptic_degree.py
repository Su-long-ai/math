#!/usr/bin/env python3
import sympy as S
from fractions import Fraction as Q

h,k,x,y,r,u,T=S.symbols("h k x y r u T", nonzero=True)
a2=-4*k/3
a6=-16*h*h/27
assert S.factor(S.discriminant(x**3+a2*x*x+a6,x)*16+4096*h*h*(h*h+16*k**3/27)/27)==0
# Infinity integral equation and the claimed minimal vanishing orders.
local_delta=S.expand(T**12*(-4096*h*h*(h*h+16*k**3/27)/27).subs(h,1/T))
assert min(S.Poly(local_delta,T).monoms())[0]==8
assert S.factor(16*a2*a2).subs(k,1)!=0
# P=(0,c h) and its tangent third point; c is formal sqrt(-16/27).
c=S.symbols("c")
assert S.cancel(x**3+a2*x*x+a6-(c*h)**2).subs(c*c,-16/S.Integer(27)).expand()==x**3+a2*x*x
assert S.cancel((r**4+4*k*r*r-4*h*r+3*(r*u)**2)/r**2- (r*r+4*k-4*h/r+3*u*u))==0
U2=(4*h/r-r*r-4*k)/3
X=(4*h/3)/r
assert S.cancel((4*h/3)**2*U2/(r*r)-(X**3+a2*X*X+a6))==0

xx=x*(x**3-2*y**3)/(x**3+y**3)
yy=y*(y**3-2*x**3)/(x**3+y**3)
assert S.cancel(xx**3-yy**3-x**3+y**3)==0
assert S.cancel((xx-yy).subs({x:(u+r)/2,y:(u-r)/2})-4*r*u*u/(u*u+3*r*r))==0
assert S.cancel(((xx+yy)/u).subs({x:(u+r)/2,y:(u-r)/2})
                -(-u**4+6*u*u*r*r+3*r**4)/(2*u*u*(u*u+3*r*r)))==0

# Actual clean 8-root same-t example with the true tangent map only modulo p.
p=17
a,b,c0,d=(43,65),(24,57),(1,5),(30,15)
score=lambda e:e[0]**3-e[1]**3
t=score(a)-score(b)
assert t==score(c0)-score(d)==-23749 and t%p==0
roots=[*a,*b,*c0,*d]
assert len({v%p for v in [*roots,*[-x for x in roots]]})==16
assert len({v**3%p for v in [*roots,*[-x for x in roots]]})==16
pred=[Q(z.subs({x:c0[0],y:c0[1]})) for z in (xx,yy)]
delta=pred[0]-d[0]
assert delta and delta.numerator%p==0
assert all((z-w).numerator%p==0 for z,w in zip(pred,d))
def phi(e,f):
    x,y=e; a,b=f
    q=lambda a,b:a*a+a*b+b*b
    return Q((a**3-x**3)*((x-y)*q(a,b)-(a-b)*q(x,y)),
             (a-x)*q(b,y)-(b-y)*q(a,x))
M=phi(a,c0)*phi(b,d)/(phi(a,b)*phi(c0,d))
assert M.denominator%p and M.numerator%p
print("generic Weierstrass model, discriminants, doubling signs, true 8-root old-mark mismatch verified")
