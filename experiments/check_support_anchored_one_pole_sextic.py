#!/usr/bin/env python3
"""Exact algebra and characteristic-211 certificate (Python 3, SymPy 1.14).
Coordinates/labels match the companion proof. No sampling or external input.
"""
from sympy import *
from functools import reduce
a,x,b,c,d,h,i,j,k,v,w,r,K,e,t,B=symbols('a x b c d h i j k v w r K e t B')
X=x**3+(h*a+i)*x+3*Rational(1,4)*a**2+j*a+k
Z=a*x+x**2+v*a+w*x+r
F=Poly(rem(expand(e*a**3+3*a*(a*a+b*a+c*Z+d)**2+4*Z**3-4*K),X,x),a,x)
f=dict(F.terms())
for mn,s in zip([(4,1),(3,2),(4,0),(3,1),(2,2),(3,0)],[h,v,j,i,r,d]):
 ss=solve(f[mn],s)
 f={mn:factor(p.subs(s,ss[0])) for mn,p in f.items()}
f={mn:factor(p.subs(b,(B-9+11*c-3*c*c+16*w+c**3)/8).subs(c,t+3)) for mn,p in f.items()}

# Each solved coefficient is globally linear with nonzero constant coefficient.
F0=f.copy()
def coeff(mn,subs):
    return factor(F0[mn].subs(subs,simultaneous=True))
assert factor((coeff((0,2),{w:0}))-(3*B**2*t**2/64))==0
assert factor((coeff((2,1),{w:0,t:0}))-(-3*(3*B**2+64*e)/64))==0
G={mn:coeff(mn,{w:0,B:0}) for mn in [(2,1),(2,0),(1,0)]}
lin=[G[(2,1)],G[(2,0)]]
assert factor((factor(det(Matrix([[diff(p,z) for z in [e,k]] for p in lin]))))-(3*t*(t+2)*(t+6)/2))==0
sol=solve(lin,[e,k])
assert factor((factor(G[(1,0)].subs(sol,simultaneous=True)))-(-9*t**2*(t+2)**5*(4*t**2+33*t+66)/(256*(t+6)**2)))==0
for T in [-2,-6]:
    C=groebner([p.subs(t,T) for p in G.values()],e,k)
    assert list(C)==[e+8*k,k**2] if T==-2 else list(C)==[1]

for mn,s in zip([(0,2),(2,1)],[k,e]):
    ss=solve(f[mn],s)
    assert len(ss)==1
    f={mn:factor(q.subs(s,ss[0])) for mn,q in f.items()}
y=symbols('y')
f={mn:factor(q.subs(B,16*y*w*w/t)) for mn,q in f.items()}
p,q=[fraction(f[mn])[0] for mn in [(2,0),(1,0)]]
assert factor((f[(0,0)])-(4*expand(-K+y*(y+1)**3*w**6)))==0
assert factor((factor(p.subs(w,0)))-(9*t**4*(t+2)**4*(t+3)))==0
assert factor((factor(f[(2,0)].subs(t,-2)))-(-3*w**4*y*(4*w*y**2-2*w*y-7*y-4)))==0
assert factor((factor(f[(1,0)].subs(t,-2)))-(3*w**5*y*(4*w*y**3-4*w*y**2+w*y+4*y**2+8*y+4)))==0
l1,l2=[fraction(factor(f[mn].subs(y,-(t+3)/t)))[0] for mn in [(2,0),(1,0)]]
assert Poly(gcd(l1,l2),t,w).total_degree()==0
R=resultant(p,q,w)
fixed=t**24*y**5*(t+2)**20*(t+3)**6*(y+1)**4*(t*y+t+3)
P=Poly(exquo(Poly(R,t,y),Poly(fixed,t,y))).primitive()[1]
assert P.degree(t)==16 and P.degree(y)==10

H=Poly(P.as_expr(),t,y,modulus=211)
Hby=Poly(H.as_expr(),y)
coeffs=[Poly(gg,t,modulus=211) for gg in Hby.all_coeffs()]
assert reduce(gcd,coeffs).degree()==0
fiber=Poly.from_list([g.eval(7) for g in coeffs],y,modulus=211)
assert fiber.degree()==10 and fiber.is_irreducible
pts=[]
for j0 in range(211):
    ff=[int(g.eval(j0)) % 211 for g in coeffs]
    df=[int(g.diff().eval(j0)) % 211 for g in coeffs]
    for k0 in range(211):
        v1=v2=v3=0
        for a0,d0 in zip(ff,df):
            v2=(v2*k0+v1)%211
            v1=(v1*k0+a0)%211
            v3=(v3*k0+d0)%211
        if v1==0 and (v2 or v3):
            pts.append((j0,k0))
assert len(pts)==247 and (1,85) in pts
assert len(pts)>211+1+int(2*211**0.5)
print("primitive (16,10) factor: degree-10 irreducible F211 fibre; 247 smooth affine points")

# Case u=0 over noncube K.  At a=0 the generator is w*x, hence i=r=0.
A=symbols("A", nonzero=True)
X0=x**3+h*a*x+3*A*A*a*a/4+j*a-K/w**3
Z0=(a+w)*x+v*a
G0=Poly(rem(expand(a**3+3*a*(A*a*a+b*a+c*Z0+d)**2+4*Z0**3-4*K),X0,x),a,x)
S={h:3*A*c/2,v:-c*c/4,d:A*w**2,b:2*A*w+c**3/8,j:3*A*A*w/4-3*A*c**3/16}
J=G0.as_dict()
for mn in [(4,1),(3,2),(1,1),(3,1),(4,0)]:
    assert factor((factor(J[mn].subs(S,simultaneous=True)))-(0))==0
assert factor((factor(J[(2,0)].subs(S,simultaneous=True)))-(3*(A*c**3*w**4+8*K)/(2*w**2)))==0
assert factor((factor(J[(1,0)].subs(S,simultaneous=True)))-(3*(A*c**3*w**4+16*K)/(4*w)))==0
print("all oblique one-pole sextic specializations and exclusions verified")
