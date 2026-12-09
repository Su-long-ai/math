"""Exact coefficients used by the native double-guard head-image receivers."""
import sympy as S
y,a,h,k,lam,K,g,C,A,B0=S.symbols("y a h k lam K g C A B0")
f=lambda x:x**3+K*x
p=f(a)
base=f(y)-p+g
d=f(a)-f(a-h)-C
d0=(d-k**3-K*k)/(3*k)
assert S.rem(base, y*y-k*y-B0, y)==(k*k+B0+K)*y+k*B0-p+g
u=A-lam*a
D=S.Poly(S.expand(f(lam*y+u)-f(A)+g-C-lam**3*base),y)
assert D.degree()==2
assert S.expand(D.nth(2)-3*lam**2*u)==0
assert S.expand(D.nth(1)-(3*lam*u*u+K*lam-K*lam**3))==0
assert S.factor(D.nth(0).subs({K:0,A:lam*a},simultaneous=True)-((1-lam**3)*g-C))==0
d2=f((1-lam)*y+lam*a-k)-f(y-k)-g+C
D=S.Poly(S.expand(d2-((1-lam)**3-1)*base),y)
assert S.expand(D.nth(2)-3*lam*((1-lam)**2*a+(2-lam)*k))==0
K0=-a*(1-lam)**2/(2-lam)
assert S.limit((lam-2)**2*D.nth(1).subs(k,K0),lam,2)==-6*a*a
assert S.expand(D.nth(0)).coeff(g)==(lam**3-3*lam**2+3*lam-1)
L,e,D1,D2=S.symbols("L e D1 D2")
N=L*e-(L-D1)*(e-D2)
assert S.expand(N-(L*D2+e*D1-D1*D2))==0
print("PASS: true same-native double-guard algebra and single-factor pole checks")
