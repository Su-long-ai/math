"""Exact congruence and pole checks for order-two off-diagonal tangencies."""
from fractions import Fraction as F
from itertools import product


def score(j,m,k):
    return j*(3*m*m+j*j/4+k)


def center_tests():
    ct=0
    for j,m,t,u,k,sg in product(map(F,(-2,1,3)),map(F,(-3,0,2)),map(F,(-2,1,3)),map(F,(-2,1)),(-3,0,5),(-1,1)):
        J=j+t/2; M=m+sg*u/2
        diff=score(j+t,sg*m+u,k)-score(j,m,k)
        K=t*(3*u*u/4+t*t/16+k)
        assert diff==3*t*M*M+6*sg*u*J*M+3*t*J*J/4+K
        ct+=1
    return ct


def quartic(p):
    inv=lambda x:pow(x%p,-1,p)
    third=inv(3)
    count=0
    for a,b,sg in product(range(1,p),range(1,p),(-1,1)):
        R=(a*a+b*b*third)%p
        if not R: continue
        e,d=sg*a,-2*sg*b
        ell=1
        j0=d*ell%p
        c=6*e*ell*inv(d)%p
        m0=(-sg*ell*inv(R)-b*b*ell*inv(3*a))%p
        W=(6*a*m0-sg*b*j0)%p
        k=-3*ell*ell
        assert (W+c*d*inv(R))%p==0
        V=(R*c+b*m0+sg*a*j0*inv(2))%p
        Z=(3*m0*m0+j0*j0*inv(4)+(1-R)*k)%p
        if (V-e*c*inv(R))%p or (Z+ell*W)%p:
            continue
        u=b*b*inv(3*a*a)%p
        t=a*(1+u)%p
        assert (t**3-sg*(1-u))%p==0
        assert (t**4-4*u)%p==0
        assert (t**4+4*sg*t**3-4)%p==0
        count+=1
    return count


def main():
    ct=center_tests()
    def K(eta): return -(eta+F(1,2))**2/(eta-F(1,2))
    for u in map(F,(-7,-2,-1,1,2,7)):
        v=1/(4*u)
        assert K(u)*K(-u)==F(1,4)-u*u
        assert K(v)==-K(u)/(2*u)
    survivors=sum(quartic(p) for p in (11,23,47,59,83,107,131,167,191,227))
    assert survivors
    print(f"PASS: {ct} exact centered source conics, six conjugate-pole comparisons, {survivors} finite-menu residue witnesses")


if __name__=="__main__":
    main()
