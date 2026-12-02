import sympy as S
lam,U,V,s,q,w,k=S.symbols('lam U V s q w k')
f=lambda x:x**3+k*x
h0=2*f(s)+6*s*w*w-f(q)
A=2*U**3-V**3
B=6*s*U*U-3*q*V*V
C=2*(3*s*s+k)*U-(3*q*q+k)*V
D=-6*s*w*w
F=2*f(s+lam*U)-f(q+lam*V)-h0
assert S.expand(F-A*lam**3-B*lam**2-C*lam-D)==0
Delta=B*B*C*C-4*A*C**3-4*B**3*D-27*A*A*D*D+18*A*B*C*D
assert S.expand(Delta-S.discriminant(F,lam))==0
# kappa=-3, fixed true score 38; genuine distinct integral triple (18,-12,16).
sub={k:-3,s:3,w:15,q:16,U:0,V:1}
assert h0.subs(sub)==38
assert S.factor(F.subs(sub))==-(lam+15)**2*(lam+18)
assert Delta.subs(sub)==0
print("actual-score tangent sextic and genuine integral-chart anchor verified")
