"""Exact small checks and symbolic identity verification (requires SymPy)."""
from itertools import product
from sympy import symbols, factor, discriminant, resultant

a, b, h, k, d, y = symbols("a b h k d y")
D = a*a*b**4-a**3*b**3+(a**4+3*k*a*a-a*d)*b*b-a*a*d*b+d*d
L = (a*b*(a+b)+d)*(a*a+a*b+b*b)+3*k*a*b*(a+b)
V = a**3+4*k*a-4*d
W = a**6+6*k*a**4-2*d*a**3+9*k*k*a*a+6*d*k*a+d*d
T = (a**3-d)**2+3*k*a**4
U = a*b*(a+b)+d
w=lambda x:(x**3+k*x-d)/(3*x)
J=lambda x:w(x)*((w(x)-k)**2+k*x*x)
N=lambda x:x*(4*d-x**3-4*k*x)/3
assert factor(27*a**3*b**3*(J(a)-J(b))-(a-b)*D*L)==0
assert factor(discriminant(D,b)-9*a**6*d**2*V**2*W)==0
assert factor(discriminant(L,b)+3*a**3*V*W**2)==0
assert factor(resultant(D,L,b)-9*a**4*d**2*(2*a**3+2*k*a+d)**2*T**2)==0
assert factor(d*d-4*J(h)-N(h)/h**2*((2*h**3+2*k*h+d)/(3*h))**2)==0

assert factor(4*D-(a*a*b-2*a*b*b-2*d)**2+9*b*b*N(a))==0
assert factor(4*a*L-(a*(2*b*b+2*a*b+a*a+3*k)+d)**2+W)==0
assert factor(4*a*U-(a*(a+2*b))**2-3*N(a).subs(k,0))==0
common=unit_u=nonsplit=split6=quad3=0
for p, kk, dd in product((5,7,11,13,17,19),(-2,0,1),(1,-2,4)):
    f=lambda x:(x**3+kk*x)%p
    roots=lambda h:{z for z in range(p) if (f(z)-f(z-h)-dd)%p==0}
    for aa,bb in product(range(1,p),repeat=2):
        if aa==bb:continue
        cc=dd*pow(aa*bb,-1,p)%p
        z=(aa+bb+cc)*pow(3,-1,p)%p
        dv=(aa*aa+bb*bb+cc*cc-aa*bb-aa*cc-bb*cc+3*kk)%p
        shared=roots(aa)&roots(bb)
        if dv==0:
            assert shared=={z} and z in roots(cc)
            common+=1
            if kk==0 and len({aa,bb,cc})==3:
                assert p%3==1
        else:assert not shared
        lv=((aa*bb*(aa+bb)+dd)*(aa*aa+aa*bb+bb*bb)+3*kk*aa*bb*(aa+bb))%p
        if lv==0 and dv!=0:
            ww=(aa**3+kk*aa-dd)*pow(3*aa,-1,p)%p
            jj=ww*((ww-kk)**2+kk*aa*aa)%p
            bbtag=(16*kk**6+108*kk**3*(dd*dd-2*jj)+729*jj**2)%p
            if bbtag and (dd*dd-4*jj)%p:
                from sympy import Poly
                pp=Poly((y**3+kk*y)**2-dd*(y**3+kk*y)+jj,y,modulus=p)
                ff=pp.factor_list()[1]
                nroot=lambda t: t*(4*dd-t**3-4*kk*t)*pow(3,-1,p)%p
                if pow(nroot(aa),(p-1)//2,p)==1:
                    assert sorted((g.degree(),e) for g,e in ff)==[(1,1)]*6
                    split6+=1
                else:
                    assert sorted((g.degree(),e) for g,e in ff)==[(2,1)]*3
                    quad3+=1
        if kk==0 and (aa*bb*(aa+bb)+dd)%p==0 and len({aa,bb,cc})==3:
            for v in (aa,bb):
                nn=v*(4*dd-v**3)*pow(3,-1,p)%p
                if nn==0 or (2*v**3+dd)%p==0:break
                assert pow(nn,(p-1)//2,p)==pow(-3,(p-1)//2,p)
            else:
                unit_u+=1
                nonsplit+=int(p%3==2)
print(f"symbolic identities OK; {common} common local centres; "
      f"{unit_u} nondegenerate pure-U tests, {nonsplit} at primes 2 mod 3; "
      f"{split6} L-sextics split completely, {quad3} split as three quadratics")

# The earlier genuine reflected-lattice pair also supports both different
# local branches, with the same *exact* d and two different true H values.
from math import gcd
from sympy import isprime
first,second=(9,317,249,402),(13,46,23,261)
x,xp,z,zp=first
a0=x-xp+zp-z
d0=x**3-xp**3+zp**3-z**3
x,xp,z,zp=second
b0=x-xp+zp-z
assert (a0,b0,d0)==(-155,205,17672275)
assert x**3-xp**3+zp**3-z**3==d0
D0=int(D.subs({a:a0,b:b0,d:d0,k:0}))
U0=int(U.subs({a:a0,b:b0,d:d0}))
ell_D,ell_U=1692949,131
assert isprime(ell_D) and isprime(ell_U) and ell_D%3==1 and ell_U%3==2
assert D0%ell_D==U0%ell_U==0 and gcd(ell_D,U0)==gcd(ell_U,D0)==1
c0=d0*pow(a0*b0,-1,ell_D)%ell_D
centre=(a0+b0+c0)*pow(3,-1,ell_D)%ell_D
assert len({a0%ell_D,b0%ell_D,c0})==3
assert all((centre**3-(centre-hh)**3-d0)%ell_D==0 for hh in (a0,b0,c0))
for hh in (a0,b0):
    nn=int(N(h).subs({h:hh,d:d0,k:0}))
    assert pow(nn,(ell_D-1)//2,ell_D)==1
    assert pow(nn,(ell_U-1)//2,ell_U)==ell_U-1
print(f"Exact d={d0}: shared virtual centre at {ell_D}; both named classes nonsquare at {ell_U}.")
