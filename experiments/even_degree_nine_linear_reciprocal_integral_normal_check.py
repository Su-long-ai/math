#!/usr/bin/env python3
"""Exact transverse normal and cubic jets for the integral ramified exclusion."""
import sympy as s

x,h,a,b,k,l,q,K,L,Q,M=s.symbols("x h a b k l q K L Q M")
Bb,Cc,Hh,Jj=s.symbols("Bb Cc Hh Jj")
R=x**3-3*k*x-h
T=a*(x*x-2*k)+b*x
P=s.Poly(s.div(((x+l)*R+T)**3,R,x)[0]+K*R**2,x)
N=x*x+q*x+a-2*k+1+(q-l)*q
J0=x**3+l*x*x+(a-2*k+1)*x
J=J0+(P.nth(6)-s.Poly(J0**3-3*N**2*J0+2*N**3,x).nth(6))/3
F=s.Poly(P.as_expr()-J**3+3*N**2*J-2*N**3,x)
v=(a,b,k,h,L,Q,M)
polys=[s.Poly(F.nth(r).subs({l:1+L,q:1+Q,K:2+M}),*v)
       for r in range(5,-1,-1)]
polys.append(s.Poly(a*a*k*k+a*b*h+k*b*b,*v))
origin={t:0 for t in v}
top=s.Matrix([q0.as_expr() for q0 in polys[:3]])
which=(0,5,6)
Jac=top.jacobian([v[i] for i in which]).subs(origin)
assert Jac.det()==-36
assert all(p.as_expr().subs(origin)==0 for p in polys)
inv=-Jac.inv()

# Polynomial coefficient arrays in t, with L=t, b=t² B, k=t² C, h=t² H.
expansions=[{}, {2:Bb}, {2:Cc}, {2:Hh}, {1:s.Integer(1)}, {}, {}]
def multiply(A,B,cap):
    result={}
    for i,x1 in A.items():
        for j,x2 in B.items():
            if i+j<=cap:
                result[i+j]=result.get(i+j,0)+x1*x2
    return result

def coeffs(system,degree):
    powers=[]
    for i in range(len(v)):
        pw=[{0:s.Integer(1)},expansions[i]]
        for j in range(2,1+max(p.degree(v[i]) for p in system)):
            pw.append(multiply(pw[-1],expansions[i],degree))
        powers.append(pw)
    all_coeffs=[]
    for p in system:
        result=s.Integer(0)
        for mon,c in p.terms():
            if sum(mon)>degree:continue
            term={0:s.Integer(1)}
            for i,j in enumerate(mon):
                if j:term=multiply(term,powers[i][j],degree)
                if not term:break
            result+=c*term.get(degree,0)
        all_coeffs.append(s.expand(result))
    return all_coeffs


# Exact full nuisance locus before taking a jet at its origin.
foo=s.Matrix([f.as_expr() for f in polys[3:6]])
nuisance={a:0,b:0,L:0,Q:k,M:-h-3*k+3*k*k}
assert all(s.expand(z.subs(nuisance,simultaneous=True))==0 for z in [*top,*foo])
def normal(F,X):
    return F.jacobian(X).subs(nuisance,simultaneous=True).applyfunc(s.factor)
A0=normal(top,[a,Q,M])
assert s.factor(A0.det()+36*(h-k*k-1)*(h-k**3-1))==0
solve=-A0.inv()*normal(top,[b,L])
assert (normal(foo,[b,L])+normal(foo,[a,Q,M])*solve).applyfunc(s.cancel)==s.zeros(3,2)

# Free variables now all ordinary first derivatives, not the weighted blow-up.
Ll=s.symbols('Ll')
expansions=[{},{1:Bb},{1:Cc},{1:Hh},{1:Ll},{},{}]
jets={}
for d in range(1,4):
    correction=inv*s.Matrix(coeffs(polys[:3],d))
    for i0,new in zip(which,correction):
        expansions[i0][d]=s.expand(new)
    assert coeffs(polys[:3],d)==[0]*3
    jets[d]=coeffs(polys[3:6],d)
assert expansions[0][1]==-Bb+2*Ll
assert jets[1]==[0,0,0] and jets[2]==[9*Bb**2/4,0,0]
assert all(s.expand(x.subs(Bb,0)-y)==0 for x,y in zip(jets[3],
    [3*Ll**2*(Hh-3*Cc),9*Hh*Ll**2,0]))
print("PASS: exact nuisance transverse zero and integral ramification normals")
