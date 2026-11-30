#!/usr/bin/env python3
"""Exact weighted jet through degree six at the unique integral reduction."""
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

A={}
for d in range(1,7):
    sol=inv*s.Matrix(coeffs(polys[:3],d))
    for i0,new in zip(which,sol):
        expansions[i0][d]=s.expand(new)
    assert coeffs(polys[:3],d)==[0]*3
    A[d]=coeffs(polys[3:],d)  # f2, f1, f0, g

assert [expansions[i][1] for i in which]==[2,2,0]
assert all(A[i]==[0]*4 for i in (1,2,3))
assert A[4]==[(9*Bb**2-6*Bb-36*Cc+12*Hh-23).expand()/4,9*Hh,0,0] or \
       all(s.expand(u-v)==0 for u,v in zip(A[4],[(9*Bb**2-6*Bb-36*Cc+12*Hh-23)/4,9*Hh,0,0]))
assert s.expand(A[5][1].subs(Hh,0)-(3*Bb**2+18*Bb*Cc-26*Bb-18*Cc+3)/2)==0
assert s.expand(A[5][2]-Hh*(9*Bb+7))==0 and A[5][3]==2*Bb*Hh
g=s.expand(A[6][3].subs(Hh,0)+2*Bb*Jj)
f0=s.expand(A[6][2].subs(Hh,0)+(9*Bb+7)*Jj)
C0=(9*Bb**2-6*Bb-23)/36
J0=-(3*Bb**2+18*Bb*Cc-26*Bb-18*Cc+3)/18
Y=[s.factor(f.subs(Jj,J0).subs(Cc,C0)) for f in (g,f0)]
G0,G1=657*Bb**2-246*Bb+529,3*Bb**2+142*Bb+123
assert Y==[G0/324,G1/12] or all(s.cancel(u-v)==0 for u,v in zip(Y,[G0/324,G1/12]))
assert s.factorint(abs(s.resultant(G0,G1,Bb)))=={2:6,3:4,19:1,73:1,2251:1}
for p,b0,c0 in ((19,6,10),(73,25,46),(2251,2168,735)):
    assert [r for r in range(p) if int(G0.subs(Bb,r))%p==0 and int(G1.subs(Bb,r))%p==0]==[b0]
    assert (int(36*C0.subs(Bb,b0))*pow(36,-1,p))%p==c0
    assert b0*c0%p!=0
print("PASS: weighted affine ramified minimum excluded for every p>3")
