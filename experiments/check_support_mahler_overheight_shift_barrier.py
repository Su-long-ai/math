#!/usr/bin/env python3
"""Exact fixed-five Mahler shift mechanism; asymptotic union size uses PNT."""
import itertools as it
import math

def roots(t): return (1+6*t**3,6*t**3-1,6*t*t,2)
def shore(A):
    a,b,c,d=A
    h,k=a-b,c-d
    H,K=a*a+a*b+b*b,c*c+c*d+d*d
    return h*H-k*K,k*H-h*K

def lucas_lehmer(e):
    p=(1<<e)-1
    a=4
    for _ in range(e-2): a=(a*a-2)%p
    assert a==0 and p%4==3
    return p

def crt(v,p):
    P=math.prod(p)
    return sum(s*(P//q)*pow(P//q,-1,q) for s,q in zip(v,p))%P

def main():
    E=(3,25,50,52)
    s,x=shore(E)
    assert (s,x)==(10,170270)
    c=[10,20,30]
    y=[shore(roots(a))[1] for a in c]
    assert all(shore(roots(a))[0]==s for a in c)
    assert all((b-x)%s==0 for b in y)
    shifts=[(b-x)//s for b in y]
    assert len(set(shifts))==3 and min(shifts)>0
    R=max(shifts)
    X=x//s
    primes=list(map(lucas_lehmer,(107,127,521)))
    assert min(primes)>(X+R+2)**2
    t=crt(c,primes)
    F=roots(t)
    s2,y=shore(F)
    assert s2==s and len(set(E+F))==8
    assert y==648*t**8-216*t**6-72*t**4-18*t*t-10
    for j,q,a in zip(shifts,primes,c):
        assert t%q==a
        assert all(b%q==d%q for b,d in zip(F,roots(a)))
        D=x+j*s-y
        assert D and D%(t-a)==0 and D%q==0
        Y=y*pow(s,-1,q)%q
        assert Y==X+j<q
        # Every other shift in [1,R] differs from j by a nonzero integer < q,
        # and every second factor (X+i)*Y+1 is positive and < q.
        assert (X+1)*Y+1>0 and (X+R)*Y+1<q and 2*X+2*R<q
        for i in shifts:
            I=-2*(x+i*s-y)*((x+i*s)*y+s*s)
            assert (I%q==0)==(i==j)
        marked=E+F
        for e in (1,3):
            signed=[sgn*pow(b,e,q)%q for b,sgn in it.product(marked,(1,-1))]
            assert 0 not in signed and len(set(signed))==16
    print("native shifts",shifts,"at distinct genuine prime bit lengths",[q.bit_length() for q in primes])
def test_offset_and_ordinary():
    E=(3,25,50,52)
    F=roots(3)
    s,x=shore(E)
    ss,y=shore(F)
    assert s==ss==10 and (y-x)%s==0
    ps=(211,223,227)
    assert all(all(p%d for d in range(2,math.isqrt(p)+1)) for p in ps)
    offs=(1,2,3)
    tau=crt([((y-x)//s)-j+p for p,j in zip(ps,offs)],[p*p for p in ps])+10*math.prod(ps)**2
    for p,j in zip(ps,offs):
        D=x+(tau+j)*s-y
        assert D%p==0 and D%(p*p)!=0
        for i in offs:
            I=-2*(x+(tau+i)*s-y)*((x+(tau+i)*s)*y+s*s)
            assert (I%p==0)==(i==j)
            assert ((x+(tau+i)*s)*y+s*s)%p
    d=(E[0]-E[1]-E[2]+E[3])-(F[0]-F[1]-F[2]+F[3])
    p=lucas_lehmer(107)
    a,j=divmod(p,d)
    assert p>max(ps) and p>max(E+F)**3 and 0<j<a and a*d+j==p
    print("fixed large offset contacts primitive on",ps,"and independent above-height ordinary prime",p)

if __name__=="__main__":
    main()
    test_offset_and_ordinary()
