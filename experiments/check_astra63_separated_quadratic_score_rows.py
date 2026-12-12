"""Exact separated quadratic score rows and bounded feature determinants."""
from collections import Counter
from fractions import Fraction
from itertools import permutations, product
from random import Random

from check_astra63_markoff_critical_early_menu import quartet


def f(x):
    return x**3+2*x


def features(rows):
    return [tuple(row[:3])+tuple(x*x for x in row) for row in rows]


def det(rows):
    a=[list(map(Fraction,row)) for row in rows]
    d=Fraction(1)
    for i in range(len(a)):
        pivot=next((r for r in range(i,len(a)) if a[r][i]),None)
        if pivot is None:
            return 0
        if i!=pivot:
            a[pivot],a[i]=a[i],a[pivot]
            d=-d
        v=a[i][i]
        d*=v
        for j in range(i+1,len(a)):
            c=a[j][i]/v
            for k in range(i,len(a)):
                a[j][k]-=c*a[i][k]
    assert d.denominator==1
    return d.numerator


def choose_minor(a):
    def P(i,j,k):
        return a[i]*a[j]+a[i]*a[k]+a[j]*a[k]
    return next((t for t in [(0,1,2),(0,1,3),(0,2,3),(1,2,3)] if P(*t)!=0),None)


def centered(a,b,c,z,w,triple):
    order=tuple(triple)+tuple(i for i in range(4) if i not in triple)
    a=[a[i] for i in order]
    b=[b[i] for i in order]
    a1,a2,a3,a4=a
    b1,b2,b3,b4=b
    A,C=a1+a3,a2+a3
    B=a3
    D=A*C-B*B
    assert D
    r=z-w
    l=b1-b3-2*a3*r
    h=b2-b3-2*a3*r
    constant=a3*r*r+b3*r+a4*w*w+b4*w-c
    u=Fraction(C*l-B*h,2*D)
    v=Fraction(A*h-B*l,2*D)
    return A,B,C,u,v, A*u*u+2*B*u*v+C*v*v-constant


def markoff_check():
    h=1000
    tuples=[tuple(map(f,q)) for s in (200,203,207) for q in permutations(quartet(h,s))]
    assert len(tuples)==72 and len(set(tuples))==72
    z=sum(tuples[0])
    assert all(sum(y)==z for y in tuples)
    # Separation for each actual exact level, plus diverse exact rank.
    W=features(tuples)
    rng=Random(0x2fa8d)
    good=0
    orbits_hidden=0
    for _ in range(256):
        sample=rng.sample(W,8)
        good+=det([(1,)+x for x in sample])!=0
        sample=rng.sample(W[:24],8)
        assert det([(1,)+x for x in sample])==0
        orbits_hidden+=1
    assert good>0
    # Truly source-adaptive coefficients (depending on an original frozen source).
    exact_checks=0
    quadratic_slices=Counter()
    for source in tuples[:16]:
        rng.shuffle(tuples)
        a=(2+source[0]%5, -3-source[1]%7, 1+source[2]%11, 0)
        b=tuple(source[i]%23-11 for i in range(4))
        base=tuples[0]
        c=sum(u*s*s+v*s for u,v,s in zip(a,b,base))
        tri=choose_minor(a)
        assert tri is not None
        order=tuple(tri)+tuple(i for i in range(4) if i not in tri)
        for t in tuples:
            x,y,zz,w=tuple(t[i] for i in order)
            A,B,C,u,v,N=centered(a,b,c,z,w,tri)
            U,V=x+u,y+v
            assert zz==z-w-x-y
            assert A*U*U+2*B*U*V+C*V*V-N==sum(aa*s*s+bb*s for aa,bb,s in zip(a,b,t))-c
            quadratic_slices[N==0]+=1
            exact_checks+=1
    # An identically-zero centered RHS really is the union of two exact planes.
    u,v=tuples[0][:2]
    for t in tuples:
        a=(1,-1,0,0)
        b=(-2*u,2*v,0,0)
        c=v*v-u*u
        _,_,_,_,_,N=centered(a,b,c,z,t[3],(0,1,2))
        assert N==0
        x,y=t[:2]
        assert ((x-u)**2-(y-v)**2==0) == (x-y==u-v or x+y==u+v)
    print("actual exact-score quartets, independent 8-determinants, dependent orbit samples:",
          len(tuples),good,orbits_hidden)
    print("exact completed-square identity checks, zero/nonzero centered branches:",
          exact_checks,quadratic_slices)


def modular_check():
    h=1000
    tuples=[tuple(map(f,q)) for s in (200,203,207) for q in permutations(quartet(h,s))]
    W=features(tuples)
    rng=Random(7123)
    total=Counter()
    for p in (5,7,11,13,17,19,23,29,31,37,41,43):
        for case in range(16):
            a=tuple(rng.randrange(p) for _ in range(7))
            if not any(a):
                continue
            classes={}
            for row in W:
                b=sum(c*d for c,d in zip(a,row))%p
                classes.setdefault(b,[]).append(row)
            for group in classes.values():
                if len(group)<8:
                    continue
                for _ in range(3):
                    det0=det([(1,)+x for x in rng.sample(group,8)])
                    assert det0%p==0
                    total[det0!=0]+=1
    assert total[True]>0 and total[False]>0
    print("adaptively accepted modular determinant witnesses, exact-zero/nonzero:",total[False],total[True])


def symmetric_check():
    h=120
    triples=[]
    for t in range(h//10,h//5):
        raw=(9*t**4,h**4-9*h*t**3,3*h**3*t-9*t**4)
        assert min(raw)>0
        scores=tuple(x**3 for x in raw)
        assert sum(scores)==h**12
        triples.append(scores)
    points=[(sum(s*s for s in row),sum(s**3 for s in row)) for row in triples]
    assert len(set(points))==len(points)
    exact=zero=nonzero=0
    for a,b in [(1,0),(0,1),(2,-3),(7,19),(-11,3)]:
        for scores,(x,y) in zip(triples,points):
            if not b:
                shifted=(3*s-sum(scores) for s in scores)
                assert sum(v*v for v in shifted)==9*x-3*sum(scores)**2
                exact+=1
                continue
            u,v,w=(3*b*s+a for s in scores)
            assert u**3+v**3+w**3 == 27*b*b*(a*x+b*y)+9*b*a*a*sum(scores)+3*a**3
            assert (u+v+w)**3-u**3-v**3-w**3 == 3*(u+v)*(u+w)*(v+w)
            exact+=1
    for p in (5,7,11,13):
        for a,b in product(range(p),repeat=2):
            if a==b==0:
                continue
            book={}
            for x,y in points:
                book.setdefault((a*x+b*y)%p,[]).append((x,y))
            for c in book.values():
                if len(c)<3:
                    continue
                d=det([(1,x,y) for x,y in c[:3]])
                assert d%p==0
                zero+=d==0
                nonzero+=d!=0
    assert nonzero>0
    print("Mahler exact three-score target fibre/identity checks/zero or nonzero modular line determinants:",
          len(points),exact,zero,nonzero)


if __name__=="__main__":
    markoff_check()
    modular_check()
    symmetric_check()
    print("Finite exact ground truth only; the bank lift and receiver bounds are separate proofs.")
