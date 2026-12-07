#!/usr/bin/env python3
"""Exact ordinary and antidiagonal true hyperplane projections (SymPy)."""
import sympy as S
s,q,g,p,U=S.symbols("s q G p U")
f=lambda z:z**3+z
t=176
raw=(9,2,7,6)
x,y,z,w=raw
s0=x+y-z-w;q0=x*x+y*y-z*z-w*w;g0=f(x)-f(z)
assert f(x)+f(y)-f(z)-f(w)==t
assert x-y-11*(z-w)+4==0 and x+w+2*(y+z)-33==0
def check(a,b,c,d,aux,aux0,degree):
    row={s:s0,q:q0,aux:aux0}
    assert [Z.subs(row) for Z in (a,b,c,d)]==list(raw)
    F=S.fraction(S.factor(f(a)+f(b)-f(c)-f(d)-t))[0]
    P=S.fraction(S.factor(f(a)-f(c)-g))[0]
    factors=S.factor_list(S.resultant(F,P,aux))[1]
    gs=[(S.Poly(W,g,s,q),e) for W,e in factors if S.Poly(W,g).degree()>0]
    assert len(gs)==1
    W,e=gs[0]
    assert e==1 and W.degree(g)==4 and W.total_degree()==degree
    assert (S.Poly(W.as_expr(),g).LC()/s**4).is_constant()
    assert W.as_expr().subs({g:g0,s:s0,q:q0})==0

m=(p+4)/11
H=(q-(p*p-m*m)/2)/s
check((H+s/2+p)/2,(H+s/2-p)/2,(H-s/2+m)/2,(H-s/2-m)/2,p,x-y,16)
V=(33-U)/2
L=(s+U+V)/2
a=(q-2*V*L+U**2+V**2)/(2*(U-V))
b=L-a
check(a,b,V-b,U-a,U,x+w,14)
print("PASS: true hyperplane primitive G degrees 4, exact ordinary totals 16 and 14, leading s^4.")
