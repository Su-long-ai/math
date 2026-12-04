#!/usr/bin/env python3
#!/usr/bin/env python3
"""Literal residue tests for the three third-cut additive pairing cases."""
from sympy import symbols,expand,Poly
x,U,V,d,k,S,T,a,c,h,s=symbols("x U V d k S T a c h s")
f=lambda z:z**3+k*z

raw_t=expand(f(x)-f(x-U)-f(x-V)+f(x-U-V+d))
assert expand(raw_t.coeff(x,2)-3*d)==0
assert expand(raw_t.subs(d,0).coeff(x,1)-6*U*V)==0
a0,b0,c0=x-U,x-V,x-U-V+d
assert expand(a0+c0+U-(x+c0))==0
assert expand(b0+c0+V-(x+c0))==0
# When both S=x+c,T=a+b are constant, native score level supplies a
# genuine quadratic at all nonzero S or T, not a vacuous identity.
u,v=U+V-d,V-U
model=expand(S*(S*S+3*u*u+4*k)-T*(T*T+3*v*v+4*k))
assert expand(model.coeff(U,2)-3*(S-T))==0
assert expand(model.coeff(U,1).coeff(V,1)-6*(S+T))==0
# Adjacent and crossed residues contain these cubic score differences.
assert expand(f(a)-f(a+h)).coeff(a,2)==-3*h
assert expand(f(x)-f(x-s)).coeff(x,2)==3*s
# The actual alternate expression 2R−P−Q is R−f(c)+native level.
P,Q,R=f(a0),f(b0),f(x)
assert expand((2*R-P-Q)-(R-f(c0))-raw_t)==0
print("checked raw exact-t coefficients, parallel conic, and adjacent/crossed true score residues")
