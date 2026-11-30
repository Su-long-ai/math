"""Deterministic exact checks of a genuine growing-prime CRT hexagon."""

from fractions import Fraction
from itertools import combinations, product
from math import gcd, isqrt

A=(1,5,3,1,5,3)
W=(1,5,7,5,7,1)
U=(-11,-15,-5,10,-18,1)
SIGNS=(1,1,1,-1,-1,-1)


def trim(xs):
    xs=list(xs)
    while xs and xs[-1] == 0:
        xs.pop()
    return tuple(xs)


def add(a,b):
    return trim((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0)
                for i in range(max(len(a),len(b))))


def neg(a):
    return tuple(-x for x in a)


def mult(a,b):
    if not a or not b:
        return ()
    out=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            out[i+j]+=x*y
    return trim(out)


def cube(a):
    return mult(mult(a,a),a)


def sub(a,b):
    return add(a,neg(b))


def poly_gcd(a,b):
    a,b=tuple(map(Fraction,a)),tuple(map(Fraction,b))
    while b:
        a=list(a)
        while a and len(a)>=len(b):
            m=len(a)-len(b)
            f=a[-1]/b[-1]
            for j,bj in enumerate(b):
                a[m+j]-=f*bj
            a=list(trim(a))
        a,b=b,tuple(a)
    return tuple(x/a[-1] for x in a)


def value(f,z):
    return sum(a*z**i for i,a in enumerate(f))


def form_b(a,b,c):
    return sum(e*x*y*z for e,x,y,z in zip(SIGNS,a,b,c))


def vandermonde(a):
    return mult(mult(sub(a[0],a[1]),sub(a[0],a[2])),sub(a[1],a[2]))


def prime(x):
    return x>=2 and all(x%p for p in range(2,isqrt(x)+1))


def explicit_parameters():
    p,q=101,103
    T=next(x for x in range(10**6,10**6+2000) if p*x%7==1 and prime(x))
    t=p*T
    low=(t+100*q-1)//(100*q)
    high=101*t//(10000*q)
    S=next(x for x in range(low,high+1) if q*x%7==4 and prime(x) and x not in (p,q,T))
    return p,q,q*S,t


def run():
    Bs=((A,A,A),(W,W,W),(U,U,U),(A,A,W),(A,W,W),(U,A,A),(U,W,W),
        (U,A,W),(U,U,A),(U,U,W))
    assert tuple(form_b(*s) for s in Bs)==(0,0,0,0,0,0,0,86,-402,-1348)
    # Ascending coefficient order, z=s/t.
    roots=tuple((674*w,86*u+201*w+674*a,201*a) for u,a,w in zip(U,A,W))
    assert roots==((674,-71,201),(3370,3085,1005),(4718,2999,603),
                   (3370,2539,201),(4718,3229,1005),(674,2309,603))
    c=()
    for sign,root in zip(SIGNS,roots):
        c=add(c,tuple(sign*x for x in cube(root)))
    assert c==()
    assert tuple(sum(sign*r[j] for sign,r in zip(SIGNS,roots)) for j in range(3))==(0,-2064,0)
    assert tuple(sum(sign*mult(r,r)[j] for sign,r in zip(SIGNS,roots)) for j in range(5))==(
        0,-72*23590,-72*36172,-72*7035,0)
    z0=Fraction(1,100)
    width=Fraction(1,10000)
    for f in tuple(roots)+tuple(sub(a,b) for a,b in combinations(roots,2)):
        margin=sum(i*abs(f[i]) for i in range(1,len(f)))*width
        assert abs(value(f,z0))>2*margin
        if f in roots:
            assert 0<value(f,z0)-margin<value(f,z0)+margin+1<10000
    chord_forms=[]
    for i,j in product(range(3),repeat=2):
        f=sub(cube(roots[i]),cube(roots[3+j]))
        p_power=7-len(f)
        q_power=next(k for k,c in enumerate(f) if c)
        assert p_power==(i==j)
        assert q_power==(i==(j+1)%3)
        stripped=f[q_power:]
        assert stripped[0] and stripped[-1]
        chord_forms.append(stripped)
    assert all(poly_gcd(f,g)==(1,) for f,g in combinations(chord_forms,2))
    vx,vy=vandermonde(roots[:3]),vandermonde(roots[3:])
    assert vx[0] and vy[0] and vx[-1] and vy[-1]
    assert poly_gcd(vx,vy)==(1,)
    assert (value(vx,4)%7,value(vy,4)%7)==(1,2)
    assert 4 not in {x**3%7 for x in range(7)}
    p,q,s,t=explicit_parameters()
    zs=[sum(c*s**i*t**(2-i) for i,c in enumerate(f)) for f in roots]
    assert gcd(s,t)==1 and s%q==t%p==0
    assert len(set(zs))==6 and all(x>0 for x in zs)
    assert sum(x**3 for x in zs[:3])==sum(y**3 for y in zs[3:])
    assert all(zs[i]%p==zs[3+i]%p and zs[(i+1)%3]%q==zs[3+i]%q for i in range(3))
    assert len({x%p for x in zs[:3]})==len({x%q for x in zs[:3]})==3
    print(f"36 stripped chord gcd certificates; Vandermonde gcd and noncube mod 7; exact roots at p={p}, q={q}")


if __name__ == "__main__":
    run()
