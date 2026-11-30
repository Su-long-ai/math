"""Symbolic checks of polarized signs, class identities and a collapsed mixed class."""
import sympy as s
h,t,d,x,y,r=s.symbols('h t d x y r')
k=-t*t/3
V=h**3+4*k*h-4*d
N=-h*V/3
F=lambda t:h*(h+t)**2-d
U=lambda t:-3*h*F(t)
W=F(t)*F(-t)
for sgn in (1,-1):
    tt=sgn*t
    assert s.factor(V-4*F(tt)+h*(3*h+4*tt)**2/3)==0
    assert s.factor(9*N-4*U(tt)-h*h*(3*h+4*tt)**2)==0
    sub={h:x-y,d:x**3-y**3+k*(x-y)}
    assert s.factor(U(tt).subs(sub)-(x-y)**2*(3*x+2*tt)*(3*y-2*tt))==0
w=(h**3+k*h-d)/(3*h)
J=w*((w-k)**2+k*h*h)
a=t/3
kap=-2*a**3
for sgn in (1,-1):
    assert s.factor(U(sgn*t)*(w-sgn*a*h+a*a)**2+9*h*h*(J-sgn*kap*d+kap**2))==0
assert s.factor(W*((w+a*a)**2-a*a*h*h)**2-9*h*h*((J+kap**2)**2-kap**2*d*d))==0
assert s.factor((V*F(-t)).subs({t:3*r,d:4*r**3})
                -(h-4*r)**2*(h+2*r)**2*(h-r)**2)==0
print("both shift identities, two actual endpoint signs, rational W-transport and singular collapse OK")
