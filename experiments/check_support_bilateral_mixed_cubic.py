#!/usr/bin/env python3
"""Exact mixed cubic/recut fixture; requires sympy."""
import sympy as S

j,k,u,v,x,y,M,N,U,J,A,B,D,E,T,D2,H = S.symbols(
    "j k u v x y M N U J A B D E T D2 H"
)
f = lambda t: t**3+t
C = 176
assert (9-7,6-2,9+7,6+2)==(2,4,16,8)
assert 16==8+2*4
assert f(9)-f(7)-f(6)+f(2)==C

F = 4*(C+f(u)-f(v))-j*(3*(u+v+j*(u-v))**2+j*j+4)
G = 4*(f(x)-f(y)-C)-k*(3*(x+y-k*(x-y))**2+k*k+4)
for P,gap,head,output in ((F,j,u,v),(F,j,v,u),(G,k,x,y),(G,k,y,x)):
    generic=S.Poly(P,output)
    assert generic.degree()==3 and abs(generic.LC())==4
    R=S.Poly(P.subs({gap:1,head:1}),output)
    assert R.is_irreducible

raw = 3*(j*(N+j*k)**2-k*N*N) - (4*C-j*(j*j+4)+k*(k*k+4))
P = S.Poly(raw,N)
assert P.degree()==2
disc0=S.Poly(P.discriminant().subs(j,0),k)
assert disc0.as_expr()==-12*k**4-48*k**2-48*C*k
assert disc0.eval(0)==0 and disc0.diff().eval(0)!=0
assert S.gcd_list(P.all_coeffs())==1

L = S.Poly(j*A*(N-E*M-D2)-k*T*(M-B*N-D),M,N)
assert L.coeff_monomial(M)==-A*E*j-T*k
assert L.coeff_monomial(N)==A*j+B*T*k
assert S.Poly((x-y)*(u-v),x,y,u,v).coeff_monomial(x*u)==1
assert S.Poly((x-u)*(y-v),x,y,u,v).coeff_monomial(x*u)==0

p = u*(u+J-U)-J-U
d = u+J-U-1
assert S.factor(p.subs(u,1+U-J))==1-2*J
F6 = S.Poly(S.expand((f(u+J)-f(u)-f(U)-C)*d**3+p**3+p*d*d),u)
assert F6.degree()==6 and F6.LC()==1
V = S.Poly(F6.as_expr().subs({J:1,U:1}),u)
assert V.as_expr()==u**6+3*u**5-11*u**4-178*u**3+545*u**2-527*u+166
assert V.is_irreducible
print("PASS: real row, four monic mixed cubics, degree-two raw gap extension, distinct quadratic tops, monic sextic true recut.")
