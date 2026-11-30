"""Linear corrections at the negative integer ramified scale."""
import sympy as s

x,h,k,a,b,l,K=s.symbols("x h k a b l K")
R=x**3-3*k*x-h
T=a*x*x+b*x-2*a*k
quo,rem=s.div(T**3,R,x)
P=((x+l)**3+K)*R*R+3*(x+l)**2*R*T+3*(x+l)*T*T+quo
Z=(x+l)*R+T
B=x**3+l*x*x+a*x+b
g=a*a*k*k+a*b*h+b*b*k
C=a**3*h*h-8*a**3*k**3-3*a*a*b*h*k+b**3*h
assert s.expand(R*P-Z**3-K*R**3+rem)==0
assert s.expand(rem-3*a*g*x*x-3*b*g*x-C)==0
zero={h:0,k:0,K:0}
assert s.expand(P.subs(zero)-B**3)==0
for var,answer in [
    (h,-3*a*a*b*x*x-3*a*b*b*x-b**3),
    (k,-3*a*b*b*x*x-3*b**3*x),
    (K,x**9),
]:
    assert s.rem((x**3*P.diff(var)).subs(zero)-answer,B**2,x)==0

U=x*x+l*x+a
W=x*U
for var,answer in [
    (h,(a-2*l*x)*U**2),
    (k,-3*a*x*U**2),
    (K,-x*x*(a+l*x)*(a+l*x+2*x*x)),
]:
    assert s.expand(s.rem(P.diff(var).subs({**zero,b:0}),W**2,x)-answer)==0
print("Affine reciprocal integer leading-cubic checks passed")
