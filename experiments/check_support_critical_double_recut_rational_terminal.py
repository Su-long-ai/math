#!/usr/bin/env python3
"""True disjoint original pairs and shared critical recut identities (SymPy)."""
import sympy as S

z=S.symbols("z")
def physical(roots,opp,k):
    a,b,c,d=roots
    f=lambda x:x**3+k*x
    t=f(a)+f(b)-f(c)-f(d)
    assert len(set(roots+opp))==8 and t!=0
    assert f(opp[0])+f(opp[1])-f(opp[2])-f(opp[3])==t
    u=f(a)-f(c);v=f(a)-f(d)
    s=a+b-c-d;q=a*a+b*b-c*c-d*d
    K=3*q*q+s**4+4*k*s*s-4*t*s
    assert K==12*(a-c)*(a-d)*(b-c)*(b-d)!=0
    return t,u,v,K

t,u,v,K=physical((9,2,7,6),(3,30,21,26),1)
Q=z+1; P=K*Q+(z-u)*(z-v)
assert S.gcd(P,Q)==1 and P.subs(z,u)==K*Q.subs(z,u) and P.subs(z,v)==K*Q.subs(z,v)
rho=S.Rational(Q.subs(z,u),Q.subs(z,v))
R=S.resultant(P,Q,z)
assert rho==S.Rational(S.gcd(P.subs(z,u),Q.subs(z,u)),S.gcd(P.subs(z,v),Q.subs(z,v)))
assert R%rho.p==0 and R%rho.q==0
la=S.Rational(K,u*(u-t));lb=S.Rational(K,v*(v-t));h=lb/la
assert h!=1 and (2*u-t)**2-h*(2*v-t)**2==(1-h)*t*t
core=(2*z-u-v)**4+3*(2*z-u-v)**2
assert core.subs(z,u)==core.subs(z,v)
t,u,v,K=physical((9,2,7,6),(11,42,33,34),0)
R1=K+(z-u)/(z+1)
sig=2*z-640
assert sig.subs(z,v)==u
R2=R1.subs(z,sig)
assert R1.subs(z,u)==R2.subs(z,v)==K
alpha=S.Rational(1,2);beta=320
assert v==alpha*u+beta
N=(1-alpha)*9**3-beta
assert N==6**3-alpha*7**3 and 2**3*N==12**3-4*7**3
t,u,v,K=physical((5,2,3,-3),(4,26,19,22),0)
assert v==-u+250 and 5**3+2**3==t and 3==-(-3)
print("PASS: physical disjoint original octets; common proper scaled vectors, two critical quadratics, pure affine norm and signed zero gate.")
