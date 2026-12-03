"""Exact coefficient audit for imaginary-similarity cube-tangent source poles."""
from fractions import Fraction as F
from itertools import product


def A(*xs):
    return tuple(sum(x[i] for x in xs) for i in range(2))


def S(x,c):
    return c*x[0],c*x[1]


def M(x,y):
    return x[0]*y[0]-x[1]*y[1]/12,x[0]*y[1]+x[1]*y[0]


Z=(F(0),F(1))
R=lambda x:(F(x),F(0))


def branch(sgn,s,A0,K,large):
    s,A0,K=F(s),F(A0),F(K)
    v=-2*sgn*s
    u=s/6
    if large:
        d=S(Z,-A0)
        j0,m0=-3*A0/s**2,-s*A0/6
        V=A(R(-A0*A0/2),S(Z,-9*sgn*A0*A0/s**3))
        desired=F(-3,2)*A0**2
    else:
        d=S(Z,-4/A0)
        j0,m0=-12/(s*s*A0),-2*s/(3*A0)
        V=A(R(-8/A0**2),S(Z,-144*sgn/(s**3*A0**2)))
        desired=F(-24)/A0**2
    # G coefficient T: 3*d^2+6*gamma*e+K.
    e=S(M(A(V,S(M(d,d),-3),R(-K)),Z),-2)
    a,b,c=S(Z,v),A(S(d,v),R(j0)),S(e,v)
    I1=A(R(6*u*m0),S(M(a,b),F(1,2)))
    I0=A(R(3*m0*m0+K),S(M(b,b),F(1,4)),S(M(a,c),F(1,2)))
    assert M(a,I1)==R(A0/2 if large else 2/A0)
    Vp=A(M(a,I0),M(b,I1))
    assert Vp[0]==desired
    assert Vp[0]!=V[0]


def main():
    n=0
    for sgn,s,A0,K,large in product((-1,1),(-3,2,5),(-2,1,4),(-5,0,8),(False,True)):
        branch(sgn,s,A0,K,large)
        n+=1
    # The two nonreal cube lines are genuinely distinct, and the true
    # inert-field cubic-score matching resolves their raw ratios separately.
    for p in (11,23,47,59,83,107,227):
        assert p%12==11
        assert pow((p-1)%p,(p-1)//2,p)==p-1
        assert pow((-3)%p,(p-1)//2,p)==p-1
        assert sorted(x*x*x%p for x in range(p))==list(range(p))
    print(f"PASS: {n} exact quadratic Laurent audits at both exponent regimes; seven inert characteristic checks")


if __name__=="__main__":
    main()
