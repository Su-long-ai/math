"""Old binary mark, actual readings, curve menus, independent projective reduction."""
from collections import defaultdict, Counter
from fractions import Fraction as Fr
from itertools import product, combinations
from math import gcd


def primitive(x, y):
    h = gcd(x,y)
    return (x//h,y//h) if h else None


def reduce_q(t,q):
    a,b=t
    if b%q:
        return a*pow(b,-1,q)%q
    assert a%q
    return q  # infinity


def feature(t,s):
    a,b=t
    c,d=s
    return (a*c,a*d,b*c,b*d)


def dot(A,B):
    return sum(x*y for x,y in zip(A,B))


def kernel_three(M):
    # A primitive nonzero integer (1,1) form vanishing on <=3 sampled pairs.
    A=[list(map(Fr,row)) for row in M]
    piv={}
    for j in range(4):
        row=next((r for r in A if r[j]),None)
        if row is None:
            continue
        A.remove(row)
        n=row[j]
        row[:]=[x/n for x in row]
        for z in A+list(piv.values()):
            z[:]=[x-z[j]*y for x,y in zip(z,row)]
        piv[j]=row
    free=next(j for j in range(4) if j not in piv)
    out=[Fr(int(j==free)) for j in range(4)]
    for j,v in piv.items():
        out[j]=-v[free]
    m=1
    for z in out:
        m=m*z.denominator//gcd(m,z.denominator)
    out=tuple(int(m*x) for x in out)
    assert any(out) and all(not dot(x,out) for x in M)
    return out


def check(n,c,primes):
    X=range(1,n+1)
    g=lambda x:x**3+3*c*x
    rows=defaultdict(list)
    for P in product(X,repeat=4):
        rows[sum(map(g,P))].append(P)
    T=sum(len(row)**2 for row in rows.values())
    m2total=sensor=aliases=detected=shared=hit=0
    axes=((1,0),(0,1),(-1,0),(0,-1))
    def mark(P):
        return g(P[0])+g(P[1])
    def norm2(B):
        v=[axes[(g(P[0])+g(P[2]))%4] for P in B]
        return sum(a for a,b in v)**2+sum(b for a,b in v)**2
    H=sum(norm2(row) for row in rows.values())
    for p in primes:
        signed=Fr(0)
        accepted=0
        for z,row in rows.items():
            bins=defaultdict(list)
            for P in row:
                bins[mark(P)%p].append(P)
            r=len(row)
            for members in bins.values():
                m=len(members)
                signed+=Fr(r*norm2(members),r+p*m)
                m2total+=m*m
                # Test a polynomial which is a union, not a single component.
                groups=defaultdict(list)
                for P in members:
                    if P[0]==P[2]:
                        groups[0].append(P)
                    elif P[0]+P[2]==n+1:
                        groups[1].append(P)
                assert sum(map(len,groups.values())) == sum(
                    (P[0]-P[2])*(P[0]+P[2]-n-1)==0 for P in members)
                for B in groups.values():
                    for U,V in combinations(B,2):
                        if mark(U)!=mark(V):
                            assert (mark(U)-mark(V))%p==0
                            shared+=1
                if m<4:
                    continue
                for P in members:
                    Q=(P[1],P[0],P[2],P[3])
                    labels=defaultdict(list)
                    for Y in members:
                        J=Y[2]%2
                        pair=[]
                        for B in (P,Q):
                            A=sum((3*x*x+3*c)*(y-x) for x,y in zip(B,Y))
                            C=sum((y-x)**3 for x,y in zip(B,Y))
                            pair.append(primitive(A,C))
                        if None not in pair:
                            labels[J].append(tuple(pair))
                    for B in labels.values():
                        if not B:
                            continue
                        sensor+=len(B)
                        R=kernel_three([feature(*v) for v in B[:3]])
                        sample={tuple(reduce_q(t,5) for t in v) for v in B[:3]}
                        for v in B:
                            value=dot(feature(*v),R)
                            accepted+=int(value==0)
                            if tuple(reduce_q(t,5) for t in v) in sample:
                                assert value%5==0
                                detected+=1
                                aliases+=int(value!=0)
        assert 2*p*signed>=H
        hit+=accepted
        print("PASS marked",n,c,p,"signed",round(float(signed),4),
              "floor",round(H/(2*p),4),"accepted",accepted,flush=True)
    assert m2total>=sensor>=detected>aliases>0 and shared and hit
    print("PASS exact",n,c,"T,n^5,marked,defined,integral,sampled,pure aliases,physical pairs",
          T,n**5,m2total,sensor,hit,detected,aliases,shared,flush=True)


if __name__=="__main__":
    check(11,0,[11,13,17,19])
    check(11,1,[11,13,17,19])
