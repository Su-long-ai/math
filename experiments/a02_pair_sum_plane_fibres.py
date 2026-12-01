#!/usr/bin/env python3
"""Regression for the A02 fixed-(tau,s,r) binary norm identity."""

def f(x,k):
    return x**3+k*x


def main():
    for k in [-4,0,7]:
        for x in range(1,10):
            for w in range(1,10):
                for y in range(1,10):
                    for z in range(1,10):
                        s=x+w
                        r=y+z
                        u=x-w
                        v=y-z
                        tau=f(x,k)+f(w,k)-f(y,k)-f(z,k)
                        lhs=3*s*u*u-3*r*v*v
                        rhs=4*tau-s*(s*s+4*k)+r*(r*r+4*k)
                        assert lhs==rhs
                        if rhs==0:
                            assert 4*tau==(s-r)*(s*s+s*r+r*r+4*k)
    print("A02 pair-sum plane fibre identities: PASS")


if __name__=="__main__":
    main()
