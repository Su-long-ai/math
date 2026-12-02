#!/usr/bin/env python3
"""Reuse the existing true native paths in support_native_modulus_turns.js."""
from fractions import Fraction
from math import gcd

paths=[
 [(1,57,113,122),(54,57,8,60),(54,17,16,34)],
 [(1,57,113,122),(79,57,50,17),(79,22,74,48)],
 [(1,113,57,122),(96,113,32,92),(96,89,2,20)],
 [(1,57,113,122),(79,57,50,17),(79,74,22,48)],
 [(3,18,125,129),(96,18,98,63),(96,94,32,55)]]
p,t=101,187759
assert t%p==0 and t%p**2
def mod(v,p):
    return v.numerator*pow(v.denominator,-1,p)%p
def rev(e):
    x,y,c,d=e
    return y,x,d,c
def mul(p1,p2,q):
    p=[0]*(len(p1)+len(p2)-1)
    for i,a in enumerate(p1):
        for j,b in enumerate(p2): p[i+j]=(p[i+j]+a*b)%q
    return p
def der(f,q):
    return [i*f[i]%q for i in range(1,len(f))]
def true(e):
    # Given stored (X,Y,c,d), the B04 companions are (d,c).
    X,Y,B,A=e
    t0=A**3-B**3-Y**3+X**3
    eps=t0//t
    assert t0==eps*t and eps in (1,-1)
    Q=A*A-B*B-Y*Y+X*X
    h=Y-X
    alpha,L=Fraction(A-B,h),Fraction(B-X,h)
    a1=2*alpha*L+alpha*alpha-1
    a2=3*alpha*L*L+3*alpha*alpha*L+alpha**3-1
    assert (a2*h**3+3*a1*X*h*h+3*(alpha-1)*X*X*h)==t0
    fx=3*a1*h*h+6*(alpha-1)*X*h
    fr=3*a2*h*h+6*a1*X*h+3*(alpha-1)*X*X
    assert fx==3*Q and fr*h==3*(t0-X*Q)
    D=1-fx/fr
    assert D==Fraction(t0-Y*Q,t0-X*Q)
    C2,Q3=Q-X*X,t0-X**3
    H,S=A-B-Y,B+Y
    d=H*H+C2
    assert 3*S*d==2*(Q3-H**3)
    if Q3*Q3+C2**3:
        assert d and (2*(Q3*Q3+C2**3))%d==0
    X0,Y0=X//gcd(X,Y),Y//gcd(X,Y)
    for m in range(1,4):
        W=(Fraction(1,X**m)-Fraction(1,Y**m))/Q**m
        assert W and W.denominator%(X0*Y0)**m==0
        assert W.denominator*(Y0**m-X0**m)%gcd(X,Y)**m==0
    chi=(Fraction(1,X)-Fraction(1,Y))/Q
    if (X*Y*Q)%p:
        assert mod((D*Fraction(X,Y)-1)/t,p)==mod(eps*chi,p)
    return D,eps*X*Q,eps*Y*Q,chi*eps
def q_lift(X,Y,A,B,U,V,eps,q):
    s=(X**3-Y**3)%q
    r=V*pow(U,-1,q)%q
    assert s and pow(r,3,q)!=1
    candidates=[]
    for x in range(1,q):
        if (1-r**3)*x**3%q != s: continue
        y=r*x%q
        Q=eps*U*pow(x,-1,q)%q
        c2=(Q+y*y-x*x)%q
        c3=(eps*t+y**3-x**3)%q
        for d in range(1,q):
            if (d**4-4*c3*d+3*c2*c2)%q: continue
            sumAB=c2*pow(d,-1,q)%q
            a=(sumAB+d)*pow(2,-1,q)%q
            b=(sumAB-d)*pow(2,-1,q)%q
            candidates.append((x,y,a,b))
    assert len(candidates)<=12
    assert tuple(w%q for w in (X,Y,A,B)) in candidates

records=0; nonzero_digits=0
for a,b,c in paths:
    forward=[a,rev(b),c]
    assert all(e[1]==f[0] for e,f in zip(forward,forward[1:]))
    all_data=[true(e) for e in forward]
    for E,(D,U,V,val) in zip(forward,all_data):
        D1,U1,V1,val1=true(rev(E))
        assert D*D1==1 and (U,V)==(V1,U1) and val+val1==0
        X,Y,B,A=E
        eps=(A**3-B**3-Y**3+X**3)//t
        q=next(z for z in (137,167,197,227,257) if U*V*t%z)
        q_lift(X,Y,A,B,U,V,eps,q)
        records+=1
    Dprod=Fraction(1)
    for D,_,_,_ in all_data: Dprod*=D
    lhs=(Dprod*Fraction(forward[0][0],forward[-1][1])-1)/t
    rhs=sum(item[3] for item in all_data)
    if lhs.denominator%p and rhs.denominator%p:
        assert mod(lhs,p)==mod(rhs,p)
        nonzero_digits+=bool(mod(lhs,p))
    # Compare formal log derivative N'/N-D'/D on the same true open arcs.
    q=next(z for z in (137,167,197,227,257)
           if all(U*V%z for _,U,V,_ in all_data))
    num,den=[1],[1]
    for _,U,V,_ in all_data:
        num=mul(num,[1,-pow(V%q,-1,q)],q)
        den=mul(den,[1,-pow(U%q,-1,q)],q)
    L=10
    logcoeff=[sum(pow(U%q,-m,q)-pow(V%q,-m,q) for _,U,V,_ in all_data)%q for m in range(1,L+1)]
    test=mul(logcoeff,mul(num,den,q),q)
    a,b=mul(der(num,q),den,q),mul(num,der(den,q),q)
    assert all(test[i]==((a[i] if i<len(a) else 0)-(b[i] if i<len(b) else 0))%q for i in range(L))
assert nonzero_digits
print(f"PASS: {records} actual edge derivatives, q endpoint-code recovery and {nonzero_digits} nonzero true open-arc p digits")
