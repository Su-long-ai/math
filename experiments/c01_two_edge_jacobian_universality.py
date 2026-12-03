#!/usr/bin/env python3
"""
Exact symbolic regression for the universal C01 two-edge Jacobian.

Requires sympy.  It reconstructs the all-unity edge coefficients by the
coefficient recurrence, composes two germs through W^-11, and verifies:
  det J = K^10 * det J|_{K=1,Dc=0},
  the numerator is independent of Dc,
  det J|_{K=1,Dc=0} =
      4*(B1+1)*(B2+1)*R/(B1^13*B2^13),
  R has total degree 16 and is irreducible over Q,
  the witness (1,1,2,1) equals 28125/128.
"""

import sympy as sp

B1,L1,B2,L2,K,Dc = sp.symbols("B1 L1 B2 L2 K Dc")
x = sp.symbols("x")

def coeffs(B,L,maxm=11):
    alpha=B+1
    A1=sp.expand((L+alpha)**2-L**2-1)
    A2=sp.expand((L+alpha)**3-L**3-1)
    d={m:sp.Integer(0) for m in range(-5,2)}
    for n in range(maxm-1):
        s2=sp.Integer(0)
        for i in range(2,n):
            j=n+1-i
            if j>=2:
                s2 += d.get(i,0)*d.get(j,0)
        s3=sp.Integer(0)
        for i in range(2,n-3):
            for j in range(2,n-i-1):
                k=n-i-j
                if k>=2:
                    s3 += d.get(i,0)*d.get(j,0)*d.get(k,0)
        rhs=3*K if n==0 else 0
        d[n+2]=sp.cancel(
            (rhs-3*B*Dc*d.get(n,0)-3*A1*s2-A2*s3)/(3*B)
        )
    return d

d1=coeffs(B1,L1)
d2=coeffs(B2,L2)

u=sum(d1[m]*x**(m+1) for m in range(2,12))
c={}
for k in (2,5,8,11):
    expr=d1[k]
    for m in range(2,min(11,k)+1):
        need=k-m
        poly=sp.Integer(0)
        for q in range(need//3+1):
            poly += sp.binomial(-m,q)*sp.expand(u**q)
        expr += d2[m]*sp.expand(poly).coeff(x,need)
    c[k]=sp.cancel(expr)

vars_=(B1,L1,B2,L2)
J=sp.Matrix([[sp.diff(c[k],v) for v in vars_] for k in (2,5,8,11)])
det=sp.cancel(J.det())

det0=sp.cancel(det.subs({K:1,Dc:0}))
num0,den0=map(sp.factor,sp.fraction(det0))

assert sp.factor(den0)==B1**13*B2**13
assert sp.rem(sp.Poly(num0,B1),sp.Poly(B1+1,B1)).as_expr()==0
assert sp.rem(sp.Poly(num0,B2),sp.Poly(B2+1,B2)).as_expr()==0

R=sp.cancel(num0/(4*(B1+1)*(B2+1)))
assert sp.denom(R)==1
Rp=sp.Poly(R,*vars_)
assert Rp.total_degree()==16
assert sp.degree(R,B1)==8 and sp.degree(R,B2)==8
assert sp.degree(R,L1)==4 and sp.degree(R,L2)==4
assert len(sp.factor_list(R)[1])==1

# Global independence of Dc and K scaling.
assert sp.simplify(det.subs(Dc,0)/(K**10*det0))==1
# Exact symbolic determinant numerator is independent of Dc.
num,_=sp.fraction(det)
assert sp.degree(num,Dc)==0

assert sp.simplify(det0.subs({B1:1,L1:1,B2:2,L2:1})) == sp.Rational(28125,128)

print("PASS")
print("R total degree:", Rp.total_degree())
print("degrees:", {str(v): sp.degree(R,v) for v in vars_})
print("witness:", sp.Rational(28125,128))
