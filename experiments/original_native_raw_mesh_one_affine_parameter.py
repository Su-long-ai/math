"""True integer mixed books, clipped phases, and exact affine decoding."""
from collections import Counter,defaultdict
from itertools import product
from fractions import Fraction


def check(q,p,offset):
    n = q
    assert q%3==2 and q>7 and p < q
    Z = {x:x**3 for x in range(offset+1,offset+n+1)}
    chart = {v%q:x for x,v in Z.items()}
    assert len(chart)==q
    E = defaultdict(list)
    diff = Counter()
    for x,y in product(Z,repeat=2):
        g=Z[x]-Z[y]
        diff[g]+=1
        if x!=y and (x-y)%p==0:
            assert g%q
            E[g%q].append((x,y,g))
    m=p*q
    C=Counter()
    for a,x in diff.items():
        for b,y in diff.items():
            if (a+b)%m==0:
                C[a+b]+=x*y
    books=[]
    all_u=defaultdict(list)
    scale=4
    W=Counter((x-y)%q for x in range(4) for y in range(4))
    assert W[scale]==W[-scale%q]==0 and sum(W.values())==16
    for u,chords in E.items():
        for (x,y,g),(a,b,h) in product(chords,repeat=2):
            s=(Z[x]-Z[a])%q
            v=g-h
            assert not v%m and (Z[y]-Z[b])%q==s
            rec=(x,y,a,b)
            all_u[u].append((s,v,rec))
            if v and len(set(rec))==4:
                assert s
                books.append((u,s,v,rec))
    proper=cross=0
    samples=set()
    roots4=(1,0,-1,0)
    for c in range(q):
        labels=defaultdict(list)
        # Check the exact PD step for each u at a nonzero displaced angle.
        for u,pairs in all_u.items():
            if c==u:
                continue
            coef=scale*pow(u-c,-1,q)%q
            for j in (0,1,2):
                lhs=sum(W[(coef*s)%q]*roots4[j*v%4] for s,v,_ in pairs)
                rhs=sum(roots4[j*v%4] for s,v,_ in pairs)
                assert q*lhs >= 16*rhs >= 0
        for u,s,v,qu in books:
            if u==c:
                continue
            t=scale*s*pow(u-c,-1,q)%q
            if t in (scale,(-scale)%q):
                continue
            x,y,a,b=qu
            den=pow(scale+t,-1,q)
            lam=t*den%q
            assert lam not in (0,1) and (2*lam-1)%q
            assert (u+s-Z[x]+Z[b])%q==0
            assert chart[(lam*(Z[x]-c)+(1-lam)*Z[b])%q]==y
            assert chart[((1-lam)*Z[x]+lam*(Z[b]+c))%q]==a
            # Inverse from the other book's two positive roots a,y.
            uu=(scale*(Z[a]-Z[y])-t*c)*pow(scale-t,-1,q)%q
            assert uu==u
            assert chart[(Z[y]+uu)%q]==x and chart[(Z[a]-uu)%q]==b
            # Clear the denominators with ordinary CRT representatives.
            kk=scale*p*pow(p,-1,q)
            cc=c*p*pow(p,-1,q)
            tt=next(t+j*q for j in range(p) if (t+j*q)%p)
            assert ((kk+tt)*Z[y]-tt*(Z[x]-cc)-kk*Z[b])%m==0
            labels[t,v].append((u,s,qu))
        for (t,v),li in labels.items():
            r=len(li)
            clip=min(Fraction(1),Fraction(C[v],m*r))
            assert 0<=4*m*(C[v]*r-m*clip*r*r)<=C[v]*C[v]
            for (u,s,qu),(uu,ss,q2) in product(li,repeat=2):
                if len(set(qu+q2))==8:
                    proper+=1
                    assert sum(Z[x] for x in (qu[0],qu[3],q2[1],q2[2]))==sum(
                        Z[x] for x in (qu[1],qu[2],q2[0],q2[3]))
                    if W[t]:
                        samples.add((c,t,v))
                elif u!=uu:
                    cross+=1
                    assert s!=ss
                    assert (s*uu-ss*u)*pow(s-ss,-1,q)%q==c
    print('affine q raw p offset first proper unique-contact short-hits',
          q,p,offset,len(books),proper,cross,len(samples))
    return proper,cross,len(samples)


if __name__=='__main__':
    out=[check(*a) for a in ((11,2,0),(17,2,0),(23,3,0),(29,2,29),(41,3,0))]
    assert all(sum(t)>0 for t in zip(*out))
    print('PASS integer affine/inverse decoder, proper same-v pairs, PD mask and clipping')
