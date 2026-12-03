"""Laurent expansions and exceptional-direction tests for a single finite endpoint."""
from fractions import Fraction as F
from itertools import product


def add(*args):
    out = {}
    for a in args:
        for k,v in a.items():
            out[k] = out.get(k,0)+v
    return {k:v for k,v in out.items() if v}


def scale(a,n):
    return {k:v*n for k,v in a.items() if v*n}


def poly(*args):
    out = {0:1}
    for a in args:
        new={}
        for k,v in out.items():
            for l,w in a.items():
                new[k+l]=new.get(k+l,0)+v*w
        out=new
    return {k:v for k,v in out.items() if v}


def score(a,k):
    return add(poly(a,a,a),scale(a,k))


def s(a,b,k):
    return add(poly(a,a),poly(a,b),poly(b,b),{0:k})


def theta_jets(A,h,x,y,k,rev):
    a,b=({1:1},{0:A,-1:h}) if rev else ({0:A,-1:h},{1:1})
    j=x-y
    c=F(x*x+x*y+y*y+k,j)
    aX,bY=add(a,{0:-x}),add(b,{0:-y})
    N=add(s(a,b,k),scale(add(a,scale(b,-1)),-c))
    B=add(poly(aX,s(b,{0:y},k)),scale(poly(bY,s(a,{0:x},k)),-1))
    num=poly(add(score(a,k),{0:-x**3-k*x}),N)
    m,n=max(num),max(B)
    n0,d0=num[m],B[n]
    jet=F(num.get(m-1,0),n0)-F(B.get(n-1,0),d0)
    z=x if not rev else y
    base=A*A+A*z+z*z+k
    if not rev:
        assert A!=x and base
        assert m-n==0 and F(n0,d0)==base
        assert jet==F(h*(2*A+x),base)+A+c-y+F(base,A-x)
    else:
        assert A!=y
        assert m-n==3 and F(n0,d0)==F(-1,A-y)
        assert jet==A-c-x+F(base-h,A-y)


def f1(r):
    return 3*r**3+r*r+25*r+19


def f2(r):
    return -9*r**3+21*r*r+r+3


def main():
    jets=0
    for A,h,(x,y),k,rev in product(range(-7,8),range(-3,4),((2,1),(5,-2),(7,3)),(-3,0,1),(0,1)):
        z=y if rev else x
        if A==z or (not rev and not A*A+A*z+z*z+k):
            continue
        theta_jets(A,h,x,y,k,rev)
        jets+=1
    direction=0
    for r in map(F,range(-100,101)):
        if r in (-1,1):
            continue
        K=4*r/(r*r-1)
        b=-12/(3*r*r+1)
        a=b*r
        w=(3+b)/(a-3)
        assert w==-3*(r-1)/(3*r+1)
        assert -8-3*w-6/w-K == f1(r)/((r-1)*(r+1)*(3*r+1))
        wcrit=-4*r/(3*r*r+1)
        assert wcrit-w == -f2(r)/((3*r+1)*(3*r*r+1))
        direction+=1
    ps=(227,1427,1487,1823,1847)
    for p in ps:
        assert p%12==11
        assert all(f1(x)%p and f2(x)%p for x in range(p))
    print(f"PASS: {jets} exact finite-chart Laurent checks, {direction} direction identities, {len(ps)} clean inert primes")


if __name__=="__main__":
    main()
