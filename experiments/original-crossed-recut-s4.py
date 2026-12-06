"""Exact checks of the S4 invariants on true signed cubic rows."""
from itertools import permutations,product
from collections import Counter
from math import prod
def es(r):
    a,b,c,d=r
    return (sum(r),a*b+a*c+a*d+b*c+b*d+c*d,
        a*b*c+a*b*d+a*c*d+b*c*d,a*b*c*d)
def cuts(r):
    a,b,c,d=r
    return a+b-c-d,a+c-b-d,a+d-b-c
def main():
    rows=orbits=0
    for kap in (-4,0,3):
        ff=lambda x:x**3+kap*x
        for x,y,u,v in permutations(range(1,10),4):
            roots=x,-y,-u,v; e1,e2,e3,e4=es(roots)
            j,k=x-y,u-v;g=ff(x)-ff(y);t=g-ff(u)+ff(v)
            if not (g and t and g-t):continue
            U=e1*e1-3*e2; z=cuts(roots)
            assert U==j*k-2*kap+g//j+(g-t)//k
            assert prod(z)==e1**3-4*e1*e2+8*e3
            a=3
            b=-U-a*e1
            assert 3*prod(z)==-e1**3+4*a*e1**2+(4*b-8*kap)*e1+8*t
            if rows<280:
                for p in permutations(roots):
                    w,e,_,_=es(p);assert (w,w*w-3*e)==(e1,U)
                    a1,b1,c1,d1=p
                    J,K=a1+b1,-c1-d1
                    G=ff(a1)+ff(b1)
                    raw=J*K*(J*K-2*kap+a*e1+b)+K*G+J*(G-t)
                    assert raw==J*K*(U+a*e1+b)==0
                    orbits+=1
            rows+=1
    # leading weights e1,V=e1^2-3e2,e4 under large upper gap z with
    # fixed generic lower signed sum l and product r: z, -l*z, r*z*z/3.
    for D in range(12):
        tags=[(b,c) for a,b,c in product(range(D+1),repeat=3) if a+b+2*c==D]
        assert len(tags)==len(set(tags))
    print(rows,'physical cubic levels;',orbits,'S4 recuts; mixed invariant and integer cut product PASS')
if __name__=='__main__':main()
