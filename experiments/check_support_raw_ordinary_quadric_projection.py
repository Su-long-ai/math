#!/usr/bin/env python3
"""Exact G,s,q projections of two physical ordinary-moment quadrics (SymPy)."""
import sympy as S
s,q,g,p=S.symbols("s q G p")
f=lambda u:u**3+u
for t,Q0,roots,degree in [(176,s**2,(9,2,7,6),22),(448,q-16,(10,2,7,6),16)]:
    m=(Q0+p)/11
    H=(q-(p*p-m*m)/2)/s
    a=(H+s/2+p)/2; b=(H+s/2-p)/2
    c=(H-s/2+m)/2; d=(H-s/2-m)/2
    F=S.fraction(S.factor(f(a)+f(b)-f(c)-f(d)-t))[0]
    W=S.fraction(S.factor(f(a)-f(c)-g))[0]
    ideal=S.factor_list(S.resultant(F,W,p))[1]
    P,exp=[(S.Poly(x,g,s,q),e) for x,e in ideal if S.Poly(x,g).degree()>0][0]
    assert sum(S.Poly(x,g).degree()>0 for x,e in ideal)==1
    assert exp==1 and P.degree(g)==4 and P.total_degree()==degree
    lead=S.Poly(P.as_expr(),g).LC()
    assert (lead/s**4).is_constant()
    x,y,z,w=roots
    row={s:x+y-z-w,q:x*x+y*y-z*z-w*w,p:x-y}
    assert f(x)+f(y)-f(z)-f(w)==t
    assert Q0.subs(row)+x-y-11*(z-w)==0
    assert [X.subs(row) for X in (a,b,c,d)]==list(roots)
    row[g]=f(x)-f(z)
    assert P.as_expr().subs(row)==0
print("PASS: primitive G degree 4, exact ordinary totals 22 and 16, leading s^4, two genuine physical rows.")
