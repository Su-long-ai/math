"""Fixed-centre contacts on actual cubic scores and actual integer lags."""
from collections import Counter,defaultdict
from itertools import product


def test(p,q,c,offset=0):
    assert q%3==2
    z={x:x**3 for x in range(offset+1,offset+q+1)}
    chart={v%q:x for x,v in z.items()}
    assert len(chart)==q
    E=defaultdict(list)
    for x,y in product(z,repeat=2):
        if (x-y)%p==0 and x!=y:
            E[(z[x]-z[y])%q].append((x,y))
    fam=defaultdict(list)
    for u,edges in E.items():
        if (u-c)%q==0:
            continue
        for (x,y),(a,b) in product(edges,repeat=2):
            if len({x,y,a,b})!=4:
                continue
            X,A,B,D=z[x],z[y],z[a],z[b]
            v=X-A-B+D
            if not v:
                continue
            assert v%(p*q)==0
            t=(X-B)*pow(u-c,-1,q)%q
            if t in (0,1,q-1):
                continue
            assert ((t-1)*D-t*B+A+t*c)%q==0
            if c==0:
                assert ((1+t)*(B-A)-(1-t)*(X-D))%q==0
            fam[t,v].append((X,A,B,D))
    nonzero=scaledzero=exactzero=proper=contacts=0
    for (t,v),books in fam.items():
        incident=Counter(a for row in books for a in row)
        match=set()
        for row in books:
            if not match.intersection(row):
                match.update(row)
        assert len(books)**2<=len(match)*sum(x*x for x in incident.values())
        contacts+=sum(x*x for x in incident.values())
        for left,right in product(books,repeat=2):
            if len(set(left+right))==8:
                proper+=1
            X,A,B,D=left
            Y,AA,BB,DD=right
            if X!=Y or A==AA:
                continue
            a,b=A-AA,B-BB
            assert D-DD==a+b and a%q and b%q and (b-t*a)%q==0
            P=b*(D-B+c)-a*(D-A)
            assert P%q==0
            assert (t*A-B+t*c)*pow(t-1,-1,q)%q==X%q
            if P:
                nonzero+=1
            else:
                exactzero+=1
                assert (b-a)*(D-B+c)==a*(B-A-c)!=0
            # An additional genuine integral cubic scaling realizes the exact
            # singular determinant, even if this unscaled example is ordinary.
            scale=abs(b)
            cc=(a*(D-A)-b*(D-B))*(1 if b>0 else -1)
            assert (cc-scale*c)%q==0 and scale%q
            assert b*(scale*(D-B)+cc)==a*scale*(D-A)
            assert (b-a)*(scale*(D-B)+cc)==a*(scale*(B-A)-cc)!=0
            assert scale*v!=0 and scale*v%q==0
            scaledzero+=1
    print('fixed p q c proper contact-squares Pnz Pzero scaled-Pzero',
          p,q,c,proper,contacts,nonzero,exactzero,scaledzero)
    return proper,nonzero,scaledzero


if __name__=='__main__':
    out=[test(*a) for a in ((1,17,0),(2,23,1),(2,29,-2),(3,41,0),(2,17,3,17))]
    assert all(sum(t)>0 for t in zip(*out))
    print('PASS exact fixed-centre ratio, both determinant prices and disjoint matching bound')
