"""Exact uncolored lift, elimination and false-row tests. No asymptotic claim."""

from collections import Counter
from itertools import product
from math import prod
from random import Random


CUBE = tuple(product((0,1),repeat=3))
I = tuple(range(3))
PAIRS = [tuple(j for j in I if i!=j) for i in I]


def face(values, axes):
    return sum(v*(-1)**(len(axes)-sum(z))
               for z,v in values.items() if all(z[i]==0 for i in I if i not in axes))


def exact_ratio(a,b):
    q,r=divmod(a,b)
    assert r==0
    return q


def check(p, f, r, t0, steps, carry):
    a,b,c,e=f
    B=(3*a*r+b)%p
    assert B and prod(steps)%p
    val=lambda x: ((a*x+b)*x+c)*x+e
    t={z:t0+sum(steps[i]*z[i] for i in I)
       +p*sum(carry[i]*z[j]*z[k] for i,(j,k) in enumerate(PAIRS)) for z in CUBE}
    scores={z:val(r+p*tz) for z,tz in t.items()}
    assert face(t,I)==0
    assert [exact_ratio(face(t,J),p) for J in PAIRS]==carry
    k=[exact_ratio(face(scores,J),p*p) for J in PAIRS]
    v=exact_ratio(face(scores,I),p**3)
    L=(3*a*r*r+2*b*r+c)%p
    assert [(k[i]-L*carry[i])%p for i in I]==[2*B*steps[j]*steps[l]%p for j,l in PAIRS]
    assert (v-6*a*prod(steps)-2*B*sum(h*q for h,q in zip(steps,carry)))%p==0
    iv=pow(3*a,-1,p)
    def polys(x):
        Lx=(x*x+3*a*c-b*b)*iv%p
        T=[(k[i]-Lx*carry[i])%p for i in I]
        P=prod(T)%p
        G=(3*a*P+2*x*x*sum(carry[i]*T[j]*T[l] for i,(j,l) in enumerate(PAIRS)))%p
        return G*G%p,2*v*v*x**3*P%p
    y,z=polys(B)
    assert y==z
    roots=0
    for x in range(p):
        y,z=polys(x)
        assert polys(-x)==(y,-z%p)
        roots+=(y==z)
    assert 1<=roots<=12
    return v,roots


def test():
    rng=Random(9211)
    counts=Counter()
    for p in (17,19,29,41,53,101):
        for f in ((1,0,0,0),(2,-3,2,9),(-3,4,6,-13)):
            a,b,c,e=f
            for trial in range(50):
                r=rng.randrange(p)
                if (3*a*r+b)%p==0:
                    r=(r+1)%p
                B=(3*a*r+b)%p
                steps=[rng.randrange(1,p)+p*rng.randrange(-3,4) for _ in I]
                carry=[rng.randrange(-4,5) if i<trial%4 else 0 for i in I]
                if trial%5==0:
                    num=-3*a*prod(steps)*pow(B,-1,p)-sum(h*q for h,q in zip(steps[1:],carry[1:]))
                    carry[0]=num*pow(steps[0],-1,p)%p
                if trial%5==1:
                    steps=[steps[0]]*3
                    carry=[0]*3
                v,roots=check(p,f,r,rng.randrange(-p*p,p*p+1),steps,carry)
                counts["cases"]+=1
                counts["nonzero top mod p"]+=int(v%p!=0)
                counts["integer nonzero, mod p zero"]+=int(v!=0 and v%p==0)
                counts["max false and true rows"]=max(counts["max false and true rows"],roots)
    assert counts["nonzero top mod p"] and counts["integer nonzero, mod p zero"]
    for n,p in ((80,17),(100,19),(150,29)):
        # X=n[1,n], true step pn in a single row. Check all available starts.
        for j in range(1,n-3*p+1):
            r=n*j%p
            if not r:
                continue
            v,_=check(p,(1,0,0,0),r,(n*j-r)//p,[n]*3,[0]*3)
            assert v==6*n**3
            counts["dilated true progressions"]+=1
    print("uncolored third face and menu elimination:",dict(counts))


if __name__=="__main__":
    test()
