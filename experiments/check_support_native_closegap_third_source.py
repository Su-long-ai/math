"""Exact rational identities for the regular two-close-gap CP47 pole cut."""
from fractions import Fraction as F
from itertools import product


def quotient_K(q,r,l,X0,x):
    y=(x-X0)/l
    return -x/(l*(3*r*y+2))-y/(3*q*x+2)


def qm(z,t):
    return (z[0]*t[0]-z[1]*t[1]/12,z[0]*t[1]+z[1]*t[0])


def qi(z):
    n=z[0]*z[0]+z[1]*z[1]/12
    return (z[0]/n,-z[1]/n)


def main():
    check0=check1=0
    for l,r in product(map(F,(-3,-2,-1,1,2,3)),map(F,(-5,2,7))):
        q=l*l*r
        H=(1-l**3)/(4*l*l*r)
        Q=2*(l**3-1)/(3*l*l*r)
        assert H-Q==11*(1-l**3)/(12*l*l*r)
        for S,x in product(map(F,(-5,-2,0,1,3,8)),map(F,(1,2,4,6,7,9))):
            y=(x-S)/l
            if 3*r*y+2==0 or 3*q*x+2==0:
                continue
            lhs=quotient_K(q,r,l,S,x)
            num=x*(3*q*x+2)+l*y*(3*r*y+2)
            assert lhs==-num/(l*(3*r*y+2)*(3*q*x+2))
            check0+=1
    l=F(-1)
    for r,h,x in product(map(F,(2,5,6)),map(F,(-2,0,5)),map(F,(1,2,5,7))):
        q=r; S=2*l/(3*r); y=(x-S)/l
        q1=-h/l; l1=r
        C=F(1,3)-2*l*h/(3*r*r)
        V=(l*q1-h)/r
        if x==0 or y==0:
            continue
        assert 3*r*x*y*V == -2*C+3*q1*x*x-3*l*h*y*y-2*l1*y-q*x+r*y
        j=q+1/x; jj=r+1/y
        assert (r+2*j)*(r+2*jj)==9*r*r
        U=C-(q1*x*x-l*h*y*y-l1*y-q*x/2+r*y/2)
        assert U==(h/l)*(2*x*x-2*S*x-S*S/2)
        check1+=1
    for e in (1,-1):
        xx,yy=(F(1,2),F(e)),(F(-1,2),F(e))
        result=qm(qm(xx,xx),qi(yy))
        assert result==(0,-2*e), result
    print(f"PASS: {check0} close-gap midpoint determinants, {check1} exact residual hyperbola identities")


if __name__=="__main__":
    main()
