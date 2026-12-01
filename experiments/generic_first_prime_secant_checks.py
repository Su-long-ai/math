#!/usr/bin/env python3
"""Finite regression for the generic first-prime secant lemma."""

from collections import defaultdict

def poly(x,a,b,c,d,p):
    return (a*x**3+b*x**2+c*x+d) % p

def fibre_bounds(p,a,b,c,d):
    fd=defaultdict(int)
    fs=defaultdict(int)
    fv=defaultdict(int)
    for x in range(p):
        for y in range(p):
            if x==y:
                continue
            w=(poly(x,a,b,c,d,p)-poly(y,a,b,c,d,p))%p
            gap=(x-y)%p
            sm=(x+y)%p
            v=(x*x-y*y)%p
            fd[(w,gap)]+=1
            fs[(w,sm)]+=1
            fv[(w,v)]+=1
    return max(fd.values()),max(fs.values()),max(fv.values())

def singular_scores(p,a,b,c,d):
    bad=set()
    for r in range(1,p):
        for gap in range(p):
            for sm in range(p):
                F=(a*gap**3+3*a*gap*sm**2+4*b*gap*sm+4*c*gap-4*r)%p
                Fd=(3*a*gap**2+3*a*sm**2+4*b*sm+4*c)%p
                Fs=(6*a*gap*sm+4*b*gap)%p
                if F==Fd==Fs==0:
                    bad.add(r)
    return bad

def exact_identity(x,y,z,w):
    d1=x-y
    d2=z-w
    s1=x+y
    s2=z+w
    v1=x*x-y*y
    v2=z*z-w*w
    h=d1-d2
    delta=d1*v2-d2*v1
    R=(x-y)*(x-z)*(w-y)*(w-z)
    D=d1*d2
    assert delta == D*(s2-s1)
    assert delta*delta == D*(D*h*h+4*R)

def main():
    fixtures=[
        (11,2,3,5,7),
        (13,2,3,5,7),
        (17,5,4,2,1),
        (19,7,1,6,3),
    ]
    for p,a,b,c,d in fixtures:
        assert p not in (2,3) and a%p
        bd,bs,bv=fibre_bounds(p,a,b,c,d)
        print(p,(bd,bs,bv))
        assert bd<=2
        assert bs<=3
        assert bv<=4
        bad=singular_scores(p,a,b,c,d)
        print("singular score residues",sorted(bad))
        assert len(bad)<=2

    for x,y,z,w in [
        (1,3,5,8),(2,7,11,4),(13,5,9,2),(-2,4,7,12)
    ]:
        exact_identity(x,y,z,w)

    print("generic first-prime secant regressions: PASS")

if __name__=="__main__":
    main()
