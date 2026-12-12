"""Finite exact checks of proved cross-row identities and modular candidate counts."""
from collections import defaultdict
from itertools import product, combinations_with_replacement
from math import gcd


def cubics(a,b,c,e):
    return lambda x: a*x**3+b*x**2+c*x+e


def equal_sum():
    count=0
    for A,B,C,E in [(1,0,0,0),(3,5,-6,2),(-2,1,5,13)]:
        f=cubics(A,B,C,E)
        for p,r in product((17,31),(0,3,9,11)):
            for w in range(6,14):
                for u,v in product(range(1,w),repeat=2):
                    x1,x2,y1,y2=[r+p*z for z in (u,w-u,v,w-v)]
                    total=x1+x2
                    D=f(x1)+f(x2)-f(y1)-f(y2)
                    assert D==(3*A*total+2*B)*(x1-y1)*(x1-y2)
                    assert D%(p*p)==0
                    if D:
                        recovered=(D//((x1-y1)*(x1-y2))-2*B)//(3*A)
                        assert recovered==total
                        count+=1
    return count


def paired_norm():
    count=0
    for (A,B,C,E),p in product(((1,0,1,0),(1,0,0,7),(3,-2,7,8)),(19,31,101)):
        f=cubics(A,B,C,E)
        for a,b in product((1,2,3),(1,-1,-4)):
            if gcd(a,b)!=1:
                continue
            for r1,r2 in product(range(p),repeat=2):
                if (a*(3*A*r1*r1+2*B*r1+C)+b*(3*A*r2*r2+2*B*r2+C))%p:
                    continue
                h=2*p
                y1,y2=31*p+r1,20*p+r2
                x1,x2=y1+a*h,y2+b*h
                D=f(x1)+f(x2)-f(y1)-f(y2)
                assert D%(p*p)==0 and D%h==0
                z1,z2=6*A*y1+3*A*a*h+2*B,6*A*y2+3*A*b*h+2*B
                N=12*A*(D//h)-3*A*A*(a**3+b**3)*h*h-(a+b)*(12*A*C-4*B*B)
                assert N==a*z1*z1+b*z2*z2
                if D and N==0:
                    assert 3*A*C==B*B and D%(p**3)==0
                count+=1
    p=101
    h=2*p
    x1,y1,x2,y2=33*p+2,31*p+2,12*p+1,20*p+1
    D=x1**3+x2**3-y1**3-y2**3
    assert (x1-y1,x2-y2)==(h,-4*h) and D==-126*p**3
    assert (6*y1+3*h)==2*(6*y2-12*h)
    assert D%2==0 and D!=0
    return count


def hensel():
    count=0
    for p in (17,29,43):
        f=cubics(1,3,-2,9)
        roots=defaultdict(list)
        for y in range(p*p):
            if (3*y*y+6*y-2)%p:
                roots[f(y)%(p*p)].append(y)
        assert all(len(v)<=3 for v in roots.values())
        for x1 in range(1,p):
            for y1 in range(x1+p,p*p,p):
                for x2 in range(1,2*p):
                    S=f(x1)+f(x2)-f(y1)
                    expected=roots[S%(p*p)]
                    found=[]
                    for r in range(p):
                        d=(3*r*r+6*r-2)%p
                        if d and (S-f(r))%p==0:
                            j=((S-f(r))//p)*pow(d,-1,p)%p
                            found.append(r+p*j)
                    assert sorted(found)==expected
                    count+=1
    return count


def cubic_triplet():
    f=cubics(2,-7,9,1)
    level=defaultdict(set)
    for x in combinations_with_replacement(range(9,30),3):
        z=[6*r-7 for r in x]
        w=sum(z)
        P=(z[0]+z[1])*(z[1]+z[2])*(z[2]+z[0])
        assert w**3-sum(v**3 for v in z)==3*P and P>0
        level[sum(x),sum(map(f,x))].add(P)
    assert all(len(ps)==1 for ps in level.values())
    return len(level)


if __name__=="__main__":
    print("equal-sum divisors, true ratio norms, shallow match/square lift, cubic triple levels:",
          equal_sum(), paired_norm(), hensel(), cubic_triplet())
