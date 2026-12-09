"""Exact coefficient identities for the last normalized rational odd-zero branch."""
import sympy as S
t,a,p,c,K,T=S.symbols("t a p c K T")
r=t**3+p*t
C,D=S.symbols("C D")
z=(-3*r*r+C)*t+D*r*(t*t+2*p/3)-a*a*r/4
w=6*r**3+a*z+c*r
f=S.Poly(4*z**3+3*r*w*w+r**3+4*K*(z+r),t)
D1=a-p
assert S.factor(f.nth(19).subs(D,D1))==0
C1=(5*a**3-12*a*p*p-36*c+16*p**3)/108
assert S.factor(f.nth(15).subs({C:C1,D:D1}))==0
assert S.diff(f.nth(19),D)!=0
assert S.diff(f.nth(15).subs(D,D1),C)!=0
f=S.Poly(f.as_expr().subs({C:C1,D:D1}),t)
fact=(a-2*p)*(7*a**3-6*a*a*p-12*a*p*p-72*c+56*p**3)
assert S.factor(f.nth(13)-fact/12)==0
assert S.factor(f.nth(1).subs(a,2*p)+4*K*(9*c+p**3-27*p)/27)==0
a1={a:2*p,c:3*p-p**3/9}
assert S.factor(f.nth(9).subs(a1,simultaneous=True)+(p**3-3*p-1)*(p**3-3*p+1))==0
c1=(7*a**3-6*a*a*p-12*a*p*p+56*p**3)/72
D0=-T**3+16*T**2-44*T+56
G0=-T**6+12*T**5+36*T**4-96*T**3-240*T**2+192*T+448
assert S.factor((f.nth(1).subs(c,c1).subs(a,T*p))+K*p*(p*p*D0-72)/18)==0
assert S.factor((f.nth(9).subs(c,c1).subs(a,T*p))+(p**6*G0-1728)/1728)==0
X=S.Poly(D0**3-216*G0,T)
assert X.degree()==9 and X.LC()==-1
assert not any(X.eval(x)%23==0 for x in range(23))
print("PASS: true mixed odd-zero degree-nine polynomial system has no rational point")
