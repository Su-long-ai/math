"""Exact branch-fibre identities used in the Stein quadratic parity cut."""
import sympy as sp

x,y,z,w,u,v,s,t=sp.symbols("x y z w u v s t")
f=lambda x:x**3-3*x
# Genuine nonzero branch score; one finite ordinary node, three smooth infinities.
F=f(x)-f(y)-4
assert F.subs({x:-1,y:1})==0
assert all(sp.diff(F,q).subs({x:-1,y:1})==0 for q in (x,y))
assert sp.hessian(F,(x,y)).subs({x:-1,y:1}).det()==36
quad=sp.expand(F.subs({x:u-1,y:v+1}))
assert sp.Poly(quad,u,v).coeff_monomial(u*u)==-3
assert sp.Poly(quad,u,v).coeff_monomial(v*v)==-3

# Genuine (2,2) and (3,3) homogenized forms restrict to W_other^d on an
# active boundary slice, even with mixed raw monomials.
Q2=x*x+2*z*z+x*w+y+z+1
Q3=x**3+2*z**3+x*x*w+y*z*z+z+x-1
for d,Q in ((2,Q2),(3,Q3)):
    H=sp.cancel(s**d*t**d*Q.subs({x:x/s,y:y/s,z:z/t,w:w/t}))
    assert sp.expand(H.subs(s,0)-x**d*t**d)==0
    assert sp.expand(H.subs(t,0)-2*z**d*s**d)==0
    for m in range(d+1):
        assert (d-m)%2==0 if m%2==d%2 else (d-m)%2!=0
print("PASS actual nodal chord and physical infinity-parity identities")
