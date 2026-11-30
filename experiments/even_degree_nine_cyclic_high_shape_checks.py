"""Exact cyclic normalized formula and native-shape prime regression."""

from fractions import Fraction
from math import gcd, lcm


def vp(x, p):
    x = Fraction(x)
    assert x
    n, d = abs(x.numerator), x.denominator
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    while d % p == 0:
        d //= p
        v -= 1
    return v


def red(x, q):
    x = Fraction(x)
    return x.numerator * pow(x.denominator, -1, q) % q


def shape(m, d):
    D = m*m+4*m*d+6*d*d
    N = m+d
    a = Fraction(m,d)
    mu = Fraction(m*(2*d-m),4*D)
    lam = Fraction(-N*N*D,3*m*(m+2*d)*d*d)
    b = Fraction(2*d*d-m*m,m*(m+2*d))
    assert a-b == (a+1)*(a*a+2*a-2)/(a*(a+2))
    assert b+1 == 2*(a+1)/(a*(a+2))
    return D, N, a, mu, lam, b


def check_score_formula(m,d,u):
    D,N,a,mu,lam,b=shape(m,d)
    c=4*D
    L=mu*c**3
    assert L.denominator == 1
    sigma=4*lam*c
    s=sigma*(u**3-mu)
    z=u*(s+c)
    P=-(s-c*a)**2*(s-c*b)/(3*lam*c)
    assert 4*z**3+s*(3*P+s*s)==4*L


def check_n_prime():
    q=7
    D,N,a,mu,lam,b=shape(q**3-1,1)
    c=4*D
    e=vp(N,q)
    assert e==3 and vp(c,q)==0 and vp(lam,q)==2*e
    j=2*e//3
    K=-Fraction(q**(3*j),1)/(3*lam*c)
    A=c*(a+1)/q**j
    B=c*(b+1)/q**j
    assert vp(K,q)==0 and vp(A,q)>0 and vp(B,q)>0
    X=lambda U: K*(U-A)**2*(U-B)
    u0=11
    target=red(X(u0),q**2)
    hits=[x for x in range(q**2) if x%q and red(X(x),q**2)==target]
    assert u0 in hits and len(hits)==len({x%q for x in hits})<=3
    for U in hits:
        s=-c+q**j*U
        assert X(U)==-(s-c*a)**2*(s-c*b)/(3*lam*c)


def check_d_prime():
    q=11
    D,N,a,mu,lam,b=shape(1,1)
    c=4*D
    assert vp(D,q)==1 and vp(c,q)==1 and vp(lam,q)==1
    for s in range(1,q):
        assert vp(-(s-c*a)**2*(s-c*b)/(3*lam*c),q)==-2


def check_u_denominator():
    # Take only exact integer evaluated coordinates and an integral t^2.
    # A square for this last coordinate is unnecessary for the valuation bound.
    for m,d in ((1,1),(-4,3),(7,4),(342,1),(125,3),(-244,1),
                (31,8),(25,6),(16,7),(34,31)):
        D,N,a,mu,lam,b=shape(m,d)
        assert gcd(m,d)==1
        for u in (Fraction(2,3),Fraction(-1,7),Fraction(3,25),Fraction(15,98)):
            s0=4*lam*(u**3-mu)
            z0=u*(s0+1)
            t0=-(s0-a)**2*(s0-b)/(3*lam)
            c=lcm(s0.denominator,z0.denominator,t0.denominator,mu.denominator)
            assert all(x.denominator==1 for x in (c*s0,c*z0,c*c*t0,c**3*mu))
            for p in (2,3,5,7,11,13,17,19,31):
                bound=3*vp(D,p)+6*vp(N,p)+2*vp(c,p)
                # The two fixed small primes allow the table's constant slack.
                assert 9*vp(u.denominator,p) <= bound + (36 if p<5 else 0)


if __name__=='__main__':
    for m,d in ((1,1),(-4,3),(7,4),(12,7)):
        for u in (Fraction(2,3),Fraction(-1,7),Fraction(11,1)):
            check_score_formula(m,d,u)
    check_n_prime()
    check_d_prime()
    check_u_denominator()
    print('cyclic degree-nine global spacing algebra: PASS')
