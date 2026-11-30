"""Exact identities, singular degeneration, and actual local endpoint tests (SymPy)."""
from itertools import product
from sympy import symbols, factor, rem, resultant
h,k,d,r,z,v=symbols('h k d r z v')
V=h**3+4*k*h-4*d
N=-h*V/3
W=(h**3-3*k*h-d)**2+12*k*h**4
assert factor(rem(W,V,h)-(3*d+k*h)**2)==0
assert factor(resultant(V,W,h)-d**2*(27*d**2+16*k**3)**2)==0
assert factor(W.subs(k,-r*r/3)-(h*(h+r)**2-d)*(h*(h-r)**2-d))==0
special={k:-3*r*r,d:4*r**3}
assert factor((N*W).subs(special)+h*(h*(h+3*r)**2-4*r**3)
              *(h-r)**2*(h-4*r)**2*(h+2*r)**2/3)==0
assert factor(W.subs({h:z+v,d:z**3+v**3+k*(z+v)})-
              (z+v)**2*(3*z*z+4*k)*(3*v*v+4*k))==0
assert factor(N.subs({h:z+v,d:z**3+v**3+k*(z+v)})-
              (z+v)**2*(z-v)**2)==0
count=0
for p,kk in product((5,7,11,13,17,19),(-5,-2,0,1,3)):
    # z and v represent an upper endpoint and the negative of the other endpoint.
    for zz,vv in product(range(p),repeat=2):
        hh=(zz+vv)%p
        dd=(zz**3+vv**3+kk*hh)%p
        def leg(x):return pow(x,(p-1)//2,p)
        l=leg(3*zz*zz+4*kk)
        if not hh or zz==vv or not dd or not l or l!=leg(3*vv*vv+4*kk):
            continue
        ww=(hh**3-3*kk*hh-dd)**2+12*kk*hh**4
        nn=hh*(4*dd-hh**3-4*kk*hh)*pow(3,-1,p)
        assert leg(nn)==leg(ww)==leg(nn*ww)==1
        count+=1
print("generic resultant, quadratic factors, singular case and endpoint formulas OK;"
      f" {count} local homogeneous-sign witnesses checked")
