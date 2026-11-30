"""Finite checks on exact residue identities and piecewise exponents, not asymptotic proofs."""
from fractions import Fraction as F
from itertools import product
from math import gcd
from random import Random


def valuation(x, p):
    x = abs(x)
    assert x
    v = 0
    while x % p == 0:
        x //= p
        v += 1
    return v


def algebra_checks():
    rng = Random(631813)
    for _ in range(4000):
        x, y, z = rng.sample(range(1, 600), 3)
        x, y, z = [s*a for s,a in zip(rng.choices((-1,1),k=3),(x,y,z))]
        g0 = rng.choice((2, 4, 3, 5, 6, 9, 11, 30, 343))
        u = [(x+y)*g0,(y+z)*g0,(z+x)*g0]
        g = gcd(gcd(abs(x),abs(y)),abs(z))*g0
        for p in (3, 5, 7, 11, 13):
            h = valuation(g,p)
            w = [valuation(a,p) for a in u]
            assert min(w) == h
            B = [b%3 for b in w]
            C = [(b-h)%3 for b in w]
            assert sum(B)%3 == sum(C)%3
            if sum(C)//3 > sum(B)//3:
                assert h%3 == 1 and sorted(B) == [0,0,1]
        for E in (u, [a//g for a in u]):
            q = abs(E[-1])//gcd(gcd(abs(E[0]),abs(E[1])),abs(E[2]))
            g1 = gcd(abs(E[0]),gcd(abs(E[1]),abs(E[2])))
            assert gcd(gcd(abs(E[0])//g1,abs(E[1])//g1),q)==1
            for s in (1,q):
                assert gcd(s,abs(E[0])//g1)*gcd(s,abs(E[1])//g1) <= s
    for p in (5,7,11,13,17,19,23):
        for r in range(1,p):
            x,y,z = r, -r+p**2, r+p
            for k in (-3,2,-3*r*r):
                fun = lambda a:a**3+k*a
                L = fun(x)+fun(y)+fun(z)
                S = x+y+z
                assert (fun(S)-L)%p**3==0
                roots=[R for R in range(S%p,p**3,p) if (fun(R)-L)%p**3==0]
                if (3*S*S+k)%p:
                    assert len(roots)<=1
                else:
                    assert len({R%(p*p) for R in roots})<=2


def phase_exponents():
    rng=Random(1123)
    count=0
    for _ in range(80000):
        rho=F(rng.randrange(600,961),1200)
        tau=F(rng.randrange(67),1200)
        sigma=F(rng.randrange(int(tau*1200)+1),1200)
        rho1=rho-sigma
        if rho1 <= F(1,2):
            continue
        beta=F(rng.randrange(int((rho1-F(1,2))*1200)+1),1200)
        a0=F(rng.randrange(int(sigma*2400)+1),1200)
        delt=F(rng.randrange(int((F(5,6)-rho+sigma)*1200)+1),1200)
        R=rho1+beta+a0+3*delt
        k=int(R*1200)
        a=rng.randrange(k+1); b=rng.randrange(k+1-a)
        x=sorted(F(j,1200) for j in (a,b,k-a-b))
        if x[2]>1-tau or x[2]>=2*rho1-1+3*delt-4*tau:
            continue
        i=0 if rho1<=F(3,4) else 1
        smallest_other=x[1] if i==0 else x[0]
        mu1=(1-tau-rho1-beta-a0-3*delt-x[i])/3
        mu2=(2*x[i]-smallest_other-(1-tau))/6+max(0,x[i]-F(2,3)*(1-tau)+F(2,3)*smallest_other)/2
        base=F(13,12)+(rho1-beta/3+delt)/2-tau
        assert base+max(0,mu1,mu2)/2 <= F(3,2)
        count+=1
    assert count>=1000
    print('PASS: 4000 gcd/carry inputs, critical/regular cubic lifts,',count,'exact rational exponent checks')


if __name__ == '__main__':
    algebra_checks()
    phase_exponents()
