"""Exact integer face holes and reduced-denominator decoder; no modular model."""
from math import gcd, isqrt
from fractions import Fraction
from itertools import product

def signed_divs(z):
    z=abs(z)
    assert z
    ds=set()
    for i in range(1,isqrt(z)+1):
        if z%i==0:ds.update([i,-i,z//i,-(z//i)])
    return ds

def face(x,y,u,v,k):
    Q=lambda a,b:a*a+a*b+b*b+k
    return (x-y)*Q(u,v)-(u-v)*Q(x,y), (u-x)*Q(v,y)-(v-y)*Q(u,x)

def decode_den(x,y,q,k):
    A=3*x*x+k; B=3*y*y+k
    for a0 in signed_divs(q*A):
        for b0 in signed_divs(q*B):
            if gcd(a0,b0)!=1: continue
            C=a0*B-b0*A
            if not C: continue
            for h in signed_divs(q*C):
                if h>0 and Fraction(C,h*a0*b0).denominator==q:
                    yield x+h*a0,y+h*b0

Ntest=Dtest=Rtest=rays=0
for k in [-7,0,5]:
    for x,y in product(range(2,10),repeat=2):
        if x==y:continue
        d=x-y;Qxy=x*x+x*y+y*y+k;A=3*x*x+k;B=3*y*y+k
        for u,v in product(range(1,19),repeat=2):
            N,D=face(x,y,u,v,k)
            r=u-v;s=u+v;a=u-x;b=v-y
            assert (d*r-2*Qxy)**2+3*d*d*s*s-(4*Qxy*Qxy-4*k*d*d)==4*d*N
            assert D==a*b*(b-a+3*(y-x))+a*B-b*A
            Ntest+=1;Dtest+=1
            if not a or not b:continue
            h=gcd(a,b);a0=a//h;b0=b//h;C=a0*B-b0*A
            R=Fraction(D,a*b);q=R.denominator
            assert q==Fraction(C,h*a0*b0).denominator
            if not C:
                assert q==1
                rays+=1;continue
            assert (q*A)%a0==0 and (q*B)%b0==0 and (q*C)%h==0
            Rtest+=1

# Entire denominator fibres from an independent divisor decoder, not merely
# checking necessary conditions on the observed completions.
for k in [-7,0,5]:
    for x,y in [(2,3),(3,2),(4,7),(8,3)]:
        A=3*x*x+k;B=3*y*y+k
        table={}
        for u,v in product(range(1,18),repeat=2):
            a=u-x;b=v-y
            if not a or not b or a*B==b*A:continue
            _,D=face(x,y,u,v,k)
            table.setdefault(Fraction(D,a*b).denominator,set()).add((u,v))
        for q,observed in table.items():
            predicted={(u,v) for u,v in decode_den(x,y,q,k) if 1<=u<18 and 1<=v<18}
            assert predicted==observed,(x,y,k,q,predicted^observed)
assert (Ntest,Dtest,Rtest,rays)==(54432,54432,48510,42)
print(Ntest,Dtest,Rtest,rays,"verified, all small denominator fibres agree")
