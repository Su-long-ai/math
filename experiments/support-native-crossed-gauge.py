#!/usr/bin/env python3
"""Test the common quadratic-field exception in the actual crossed-head carrier."""

from sympy import symbols,resultant,Poly,isprime
x,z=165,177
p=6529;t=-3101275
rows=(((165,127),(177,6)),((3,78),(145,75)),((65,158),(15,83)),((129,55),(172,19)))
A=sum((sum(E,()) for E in rows),())
assert len(set(A))==16 and t%p==0 and isprime(p)
assert len({s*f%p for s in(-1,1) for f in A})==32
assert len({s*f**3%p for s in(-1,1) for f in A})==32
assert all(e[0]**3-e[1]**3-i[0]**3+i[1]**3==t for e,i in rows)

K,Z=symbols("K Z")
X0,Z0=x,z
def d(x):return K*K+6*x*K-3*x*x

def native_k(U,V):
 j=U-V
 return (U**3-V**3)*pow(j*j,-1,p)%p
KU=native_k(*rows[0][0]); KL=native_k(*rows[0][1])
assert (KU,KL)==(146,6375)
B=d(X0)
s0=Poly(B,K,modulus=p).eval(KU)%p
assert s0
rho=Z0**2*pow(s0,-1,p)%p
assert rho
F1=Z**6-rho**3*B**3
omega=[w for w in range(p) if pow(w,3,p)==1]
R=1
for w in omega:R*=Z**2-w*rho*B
assert Poly(F1-R,K,Z,modulus=p).is_zero
assert Poly(F1,K,Z,modulus=p).eval({K:KU,Z:Z0})==0
assert len({tuple(Poly(d(x),K,modulus=p).all_coeffs()) for x in A})==len(A)
assert Poly(d(X0),K,modulus=p).discriminant()!=0
print("true t,p,curvatures",t,p,KU,KL,"head",Z0)
print("crossed field has exactly the written quadratic discriminant class",
      Poly(B,K,modulus=p).all_coeffs(),"raw menu x",X0)
