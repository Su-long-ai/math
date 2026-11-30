"""Exact remainders for the ramified fractional-weight exclusions."""
import sympy as s

x,h,k,a,b,l,K=s.symbols("x h k a b l K")
R=x**3-3*k*x-h
T=a*x*x+b*x-2*a*k
quo,rem=s.div(T**3,R,x)
g=a*a*k*k+a*b*h+b*b*k
C=a**3*h*h-8*a**3*k**3-3*a*a*b*h*k+b**3*h
assert s.expand(rem-3*a*g*x*x-3*b*g*x-C)==0
P=((x+l)**3+K)*R*R+3*(x+l)**2*R*T+3*(x+l)*T*T+quo
Z=(x+l)*R+T
assert s.expand(R*P-Z**3-K*R**3+rem)==0
B=x**3+l*x*x+a*x+b
assert s.expand(P.subs({h:0,k:0,K:0})-B**3)==0

a0={h:0,k:0,l:0,b:0,K:0}
b0={h:0,k:0,l:0,a:0,K:0}
Qa=x*x+a
Ba=x*Qa
Bb=x**3+b
for base,E,q0,targets,desired in [
    (a0,Ba,Qa,[a*Qa**2,-3*a*x*Qa**2,-a*x*x*(a+2*x*x)],-3*a*x*Qa**2),
    (b0,Bb,x*x,[b*(2*b+x**3),3*b*x*(2*b+x**3),-b*(b+2*x**3)],3*b*x*(x**3+b))
]:
    for v,t in zip([h,k,K],targets):
        assert s.expand(s.rem(P.diff(v).subs(base),E**2,x)-t)==0
    assert s.expand(s.rem(-3*q0*q0*E,E**2,x)-desired)==0
print("Affine reciprocal fractional weighted-scale checks passed")
