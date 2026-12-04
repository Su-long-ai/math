#!/usr/bin/env python3
"""Exact identities for low-degree polynomial same-prefix petals."""
from sympy import expand, symbols

def main():
    tau,r,p,k,a,G,H,x=symbols("tau r p k a G H x")
    f=lambda z:z**3+k*z
    assert expand(f(p+tau)-f(p)-3*tau*(p+tau/2)**2-tau**3/4-k*tau)==0
    assert expand((f(r)-f(a)).subs(k,-3*a*a)-(r-a)**2*(r+2*a))==0
    F=f(x)+H-G
    assert expand(4*(F+tau**3/4).subs(k,0)-(4*x**3+tau**3-4*(G-H)))==0
    solutions=[]
    for d in range(1,30):
        for e in range(0,d):
            for r in range(1,d):
                if e%3==0 and 3*r==2*d+e:
                    assert d%3==0 and e<=d-3
                    solutions.append((d,e,r))
    assert [z for z in solutions if z[0]<=6]==[(3,0,2),(6,0,4),(6,3,5)]
    a0,b0,x0,c0,d0=60,50,45,6,7
    G0=a0**3-b0**3
    H0=c0**3-d0**3
    assert 4*x0**3+2**3==4*(G0-H0)
    for m in range(2,101):
        y,u,v=6*m**3-1,6*m*m,6*m**3+1
        assert v-y==2 and y**3+u**3-v**3==-2
        assert G0-x0**3+y**3==H0-u**3+v**3
    print("low-degree polynomial petal regression PASS:",len(solutions),
          "allowed valuation triples and 99 genuine constant-gap petals")

if __name__=="__main__":
    main()
