"""Finite exact identities and class/endpoint accounting, no asymptotic test."""
from collections import Counter, defaultdict
from math import gcd
from random import Random


def run():
    rng=Random(193184)
    norm_checks=layers=bases=aliases=0
    for a,b,c,e in ((1,0,0,0),(1,-13,5,8),(-2,5,-3,11)):
        f=lambda x:a*x**3+b*x*x+c*x+e
        for r in (1,3,7,13):
            xs={i for i in range(-56,57) if rng.randrange(4) or i%9==0}
            groups=defaultdict(list)
            for x in xs: groups[x%r].append(x)
            m=Counter()
            edges=[]
            for group in groups.values():
                for x in group:
                    for y in group:
                        if x==y: continue
                        u=(x-y)//r
                        sc=(f(x)-f(y))//r
                        Q=a*(x*x+x*y+y*y)+b*(x+y)+c
                        assert sc==u*Q
                        X,Y=3*a*x+b,3*a*y+b
                        assert X*X+X*Y+Y*Y==9*a*Q+3*b*b-9*a*c
                        m[u]+=1
                        edges.append((x,y,u,sc,Q))
                        norm_checks+=1
            # Include steps correlated with r, and many translated tests.
            for D in (1,2,r,3*r,83,113,-1):
                if D<=0: continue
                for H in (1,6,37,395):
                    for x,y,u,sc,Q in edges:
                        if sc%D==0 and abs(sc)<=D*H:
                            g=gcd(D,u)
                            assert Q%(D//g)==0
                            assert abs(Q//(D//g))*abs(u)<=H*g
                            assert ((x-y)//r)==u and m[u]>=1
                            layers+=1
                    offset=rng.choice([-632,0,593,edges[rng.randrange(len(edges))][3]])
                    links=defaultdict(list)
                    for x,y,u,sc,Q in edges:
                        if (sc-offset)%D==0 and 0<=sc-offset<=D*H:
                            links[x].append(y)
                    src=Counter()
                    amount=sum(len(ls)*(len(ls)-1) for ls in links.values())
                    for x,ls in links.items():
                        for y in ls:
                            for z in ls:
                                if y==z: continue
                                assert x%r==y%r==z%r
                                sc=(f(z)-f(y))//r
                                assert sc%D==0 and abs(sc)<=D*H
                                src[y,z]+=1
                                bases+=1
                    assert sum(src.values())==amount
                    assert all(cnt<=len(groups[y%r]) for (y,z),cnt in src.items())
                    aliases+=sum(cnt-1 for cnt in src.values())
    assert norm_checks>20000 and layers>1000 and bases>1000 and aliases>0
    print(f"norm={norm_checks} divisibility={layers} common_bases={bases} repeated_physical_leaf_anchors={aliases}")


if __name__=="__main__":
    run()
