#!/usr/bin/env python3
import sympy as S

x,a,c,t,k,b=S.symbols("x a c t k b")
P=lambda x:x**3+k*x
Q=lambda x,y:x*x+x*y+y*y+k
# First-order generic raw graph F(a+t)=c+b*t+...
B=(a-(a+t))*Q(c,c+b*t)-(c-(c+b*t))*Q(a,a+t)
assert S.expand(B).coeff(t,1)==S.expand(b*S.diff(P(x),x).subs(x,a)-S.diff(P(x),x).subs(x,c))
F=x/(1+2*x)
assert S.cancel(S.diff(F,x)*3*x*x-3*F*F)==0
assert S.cancel(1/F-1/x)==2
G=(3*x-1)/(3-x)
assert S.cancel(S.diff(G,x)*(3*x*x-3)-(3*G*G-3))==0
assert S.cancel((G-1)/(G+1)-2*(x-1)/(x+1))==0
# Pure finite field, choose distinct geometric head fibres with q=1 mod 3.
p=109
w=next(i for i in range(2,p) if pow(i,3,p)==1)
mul=lambda x:x*pow(1+2*x,-1,p)%p
tested=0
for a in range(1,p):
    X=w*a%p
    if (1+2*a)%p==0 or (1+2*X)%p==0: continue
    if pow(mul(a),3,p)==pow(mul(X),3,p): continue
    c,y=mul(a),mul(X)
    q0=lambda u,v:(u*u+u*v+v*v)%p
    assert pow(a,3,p)==pow(X,3,p) and X!=a and q0(a,X)==0
    assert (a-X)*q0(c,y)%p!=0
    tested+=1
assert tested>=p-8
print("CP102 diagonal jets, both differential-flow exceptions, and",tested,"finite native conjugates checked")
