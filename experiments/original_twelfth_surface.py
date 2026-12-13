"""Exact finite diagnostics only; no proof of an asymptotic incidence theorem."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd


def classes():
    types = [(0, 1, 9), (0, 3, 3), (1, 1, 6), (1, 2, 3), (2, 1, 3)]
    count = Counter()
    for row in product(types, repeat=4):
        assert all(3*(3-v) == b*d for v,b,d in row)
        if sum(t[0] for t in row)>3 or all(t[2]!=9 for t in row):
            continue
        n9=sum(t[2]==9 for t in row)
        rest=sorted(v for v,b,d in row if d!=9)
        if any(t[1]==3 for t in row): key="triple"
        elif n9==1: assert rest==[1,1,1]; key="one"
        elif n9==2: assert rest in ([1,1],[1,2]); key="two"
        elif n9==3: assert rest in ([1],[2]); key="three"
        else: assert not rest; key="four"
        count[key]+=1
    assert len(count)==5
    graph=Counter()
    edges=list(combinations(range(4),2))
    for mask in range(64):
        comp=[{i} for i in range(4)]
        for j,(a,b) in enumerate(edges):
            if mask>>j&1:
                merged=comp[a]|comp[b]
                for i in merged:
                    comp[i]=merged
        graph[tuple(sorted({tuple(sorted(c)) for c in comp},key=min))]+=1
    sizes=Counter()
    for c,r in graph.items():
        sizes[tuple(sorted(map(len,c)))]+=r
    assert sizes=={(4,):38,(1,3):16,(2,2):3,(1,1,2):6,(1,1,1,1):1}
    checked=0
    for i in range(30,361):
        delta=F(i,360)
        for k in range(0,361-i,6):
            w=F(k,360)
            J=max(0,F(2,9)-2*delta-w)
            J1=max(0,F(13,18)-2*delta-F(3,2)*w)
            assert 11*J < 1-w and 3*J+J1 < 1-w
            assert F(5,9)+3*delta+2*w-11*J>=F(7,36)
            assert 1+delta+w+2+2*J1 < 5+delta
            checked+=1
    print("PASS: mixed head types, rulers, exponent samples:",dict(count),dict(sizes),checked)


def pivots():
    def det(x,y):
        return x[0]*y[1]-x[1]*y[0]
    def vec(x,u,t):
        return tuple(x[i]+u[i]*t for i in (0,1))
    cnt=0
    for a,b,c,d in product(range(-3,4),repeat=4):
        u,v=(a,b),(c,d)
        if not det(u,v): continue
        for x,y in product([-19,-1,0,7],[0,13,-4]):
            base=(2*d-b*b,3*a+c)
            helper=det(vec(base,v,y),v)
            assert helper==det(base,v)
            scale=F(17,23)*F(23,41)*F(41,13)
            assert scale==F(17,13)
            actual=tuple(scale*z for z in vec(base,u,x))
            assert (det(actual,v)/scale-helper)/det(u,v)==x
            cnt+=1
    assert cnt
    print("PASS: indirect-ruler determinant decoder:",cnt)


def cross_gcd():
    values={F(i,j) for i,j in product(range(-18,19),range(1,15)) if i}
    dyad=defaultdict(lambda:defaultdict(list))
    for x,y in product(values, repeat=2):
        A,B,C,D=x.numerator,x.denominator,y.numerator,y.denominator
        u,v=gcd(A,D),gcd(C,B)
        a,b,c,d=A//u,B//v,C//v,D//u
        assert (a*c,b*d)==((x*y).numerator,(x*y).denominator)
        assert F(a*u,b*v)==x and F(c*v,d*u)==y
        dyad[x*y][a,b,c,d].append((x,y,u,v))
    for row in dyad.values():
        for cut in row.values():
            assert len(set(x for x,y,u,v in cut))==len(cut)
            assert len(set(y for x,y,u,v in cut))==len(cut)
    assert max(len(cut) for row in dyad.values() for cut in row.values())<=len(values)
    assert len(dyad[F(1)][1,1,1,1])==sum(x>0 and 1/x in values for x in values)
    print("PASS: signed rational gcd decomposition:",len(values),len(dyad))


def ledger():
    A=range(1,15)
    f=lambda x:x**3
    V=lambda x,y:F((x-y)*19+1,y+17)
    Z=lambda u,v:F(2+(u+v)%3,3)
    v2=Counter(V(x,y) for x,y in product(A,repeat=2))
    E=sum(z*z for z in v2.values())
    for signs in [(1,1,1,1),(1,-1,-1,1)]:
        a,b,c,d=signs
        bin2=Counter(c*f(u)+d*f(v) for u,v in product(A,repeat=2))
        by=defaultdict(Counter); base=Counter()
        for x,y,u,v in product(A,repeat=4):
            h=a*f(x)+b*f(y)+c*f(u)+d*f(v)
            t=(a*f(x)+c*f(u))%11
            z=V(x,y)*Z(u,v)
            by[h,t][z]+=1
            base[h,z]+=1
        hh=Counter()
        for (h,t),row in by.items(): hh[h]+=sum(row.values())
        W=sum(sum(r.values())**2 for r in by.values())
        T=sum(j*j for j in hh.values())
        assert T==1000514 and (signs!=(1,1,1,1) or W==193418)
        joint=sum(y*y for r in by.values() for y in r.values())
        assert joint<=sum(y*y for y in base.values())
        for J in [1,2,11]:
            max_hits=sum(sum(r.values())*sum(v for z,v in r.most_common(J)) for r in by.values())
            assert max_hits**2<=J*W*joint
        print("PASS: fifth-scale cross-mark lists:",signs,T,W,joint,E,sum(z*z for z in bin2.values()))


if __name__=="__main__":
    classes()
    pivots()
    cross_gcd()
    ledger()
