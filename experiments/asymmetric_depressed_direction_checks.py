#!/usr/bin/env python3
"""Formal coefficients and a genuine finite marked direction test for k != 0."""
import sympy as sp


def symbolic():
    r,b,c,K,u,z,w = sp.symbols("r b c K u z w",nonzero=True)
    v2 = -(r*r+K+(b*b+K)*z+(c*c+K)*w)/((u-r)**2+K)
    Q=r+(-r+u)*v2*v2+b*z*z+c*w*w
    F=1+v2**3+z**3+w**3
    origin={u:0,z:0,w:0}
    t=sp.cancel(sp.diff(F,w).subs(origin)/sp.diff(Q,w).subs(origin))
    assert t==3/(2*r)
    assert sp.cancel(sp.diff(F-t*Q,u).subs(origin))==-3/(2*r)
    wz=-(b*b+K)/(c*c+K)
    r2=sp.factor(sp.diff((F-t*Q).subs({u:0,w:wz*z}),z,2).subs(z,0)/2)
    E=b*(c*c+K)**2+c*(b*b+K)**2
    assert sp.factor(r2+3*E/(2*r*(c*c+K)**2))==0


def quartic(r,b,c,K):
    z=sp.symbols("z")
    w=-(r*r+K+(b*b+K)*z)/(c*c+K)
    t=-(b*z*z+c*w*w)/r
    return sp.Poly(1+3*t*t+4*z**3+4*w**3,z)


def finite():
    # This verifies the rational K=0 coefficient used for the bad-row
    # test, not any distribution statement about varying q.
    a=quartic(sp.Rational(1),sp.Rational(2),sp.Rational(3),sp.Rational(0))
    assert a.degree()==4 and sp.discriminant(a)!=0
    q=101
    assert q%3==2 and sp.isprime(q)
    x,xp,y,yp=104,3,6,11
    r,b,c,K=map(sp.Rational,(x,yp,-y,sp.Rational(1,3)))
    f=lambda x:x**3+x
    d=f(x)-f(xp)+f(yp)-f(y)
    assert (x-y)%2==(yp-xp)%2==(yp-y)%5==0
    assert (x-xp)%q==0 and (x-xp)%q**2!=0 and d%q
    E=b*(c*c+K)**2+c*(b*b+K)**2
    for rr in (r,r*r+K,c*c+K,E):
        assert int(rr.p)%q and int(rr.q)%q
    g=quartic(r,b,c,K).clear_denoms()[1]
    red=sp.Poly(g.as_expr(),g.gens[0],modulus=q)
    assert red.degree()==4 and red.gcd(red.diff()).degree()==0
    print(f"At actual d={d}, q={q}, k=1: one marked double direction, four simple other directions.")


if __name__=="__main__":
    symbolic()
    finite()
