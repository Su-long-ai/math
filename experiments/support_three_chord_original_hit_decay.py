"""Truth-preserving composite-Q fourth-chord regression."""
from collections import Counter
from math import isqrt, sqrt


def convolution(a,b):
    c=Counter()
    for x,u in a.items():
        for y,v in b.items():
            c[x+y]+=u*v
    return c


def signed_divisors(n):
    for j in range(1,isqrt(abs(n))+1):
        if n%j==0:
            yield j
            yield -j
            k=abs(n)//j
            if k!=j:
                yield k
                yield -k


def literal_inverse(s,Q,k,A):
    out=set()
    for d in signed_divisors(s):
        u_sq_num=4*(s//d)-(Q*d)**2-4*k
        if u_sq_num < 0 or u_sq_num%3:
            continue
        u_sq=u_sq_num//3
        U=isqrt(u_sq)
        if U*U!=u_sq:
            continue
        for u in {U,-U}:
            if (u+Q*d)%2==0:
                x=(u+Q*d)//2
                y=(u-Q*d)//2
                if x in A and y in A:
                    out.add((x,y))
    return out


def local_table(ell,Q,k):
    counts=Counter()
    for x in range(ell):
        for y in range(ell):
            s=((x**3-y**3+k*(x-y))*pow(Q,-1,ell))%ell
            if s:
                d=((x-y)*pow(Q,-1,ell))%ell
                u=(x+y)%ell
                assert d and (4*s-d*(3*u*u+Q*Q*d*d+4*k))%ell==0
                counts[s]+=1
    for s in range(1,ell):
        smooth=(27*(Q*s)**2+16*k**3)%ell!=0
        if smooth:
            assert counts[s]>=ell+1-2*sqrt(ell)-3
        if k==0 and ell%3==2:
            assert counts[s]==ell
    return counts


def test(k):
    base=31
    raw={2*base*j+(j*j)%base for j in range(base)}
    A=raw | {-x for x in raw}
    Q=35
    aux=(11,13,17,19,23,29)
    f=lambda x:x**3+k*x
    C={}
    for x in A:
        for y in A:
            t=f(x)-f(y)
            if t and (x-y)%Q==0:
                assert t%Q==0
                s=t//Q
                C.setdefault(s,set()).add((x,y))
    r=Counter({s:len(b) for s,b in C.items()})
    assert r==Counter({-s:b for s,b in r.items()})
    assert max(r.values())>=2
    R=sum(r.values())
    assert R>=len(A)**2/Q-3*len(A)

    conv2=convolution(r,r)
    conv3=convolution(conv2,r)
    weighted=sum(c*r[-s] for s,c in conv3.items())
    hit=sum(c for s,c in conv3.items() if -s in r)
    assert weighted==sum(z*z for z in conv2.values())
    assert 0<hit<=R**3 and hit<=weighted<=max(r.values())*hit

    B=max(r.values())
    layers=[Counter({s:1 for s,b in r.items() if b>=j}) for j in range(1,B+1)]
    assert sum(layers,Counter())==r
    norms=[sum(c*c for c in convolution(x,x).values())**.25 for x in layers]
    assert weighted**.25<=sum(norms)+1e-8
    assert sum(len(x)**.75 for x in layers)<=B**.25*R**.75+1e-8

    for s,b in C.items():
        assert literal_inverse(s,Q,k,A)==b
    tables={ell:local_table(ell,Q,k) for ell in aux}
    eligible=[s for s in conv3 if 0<abs(s)<=max(r) and -s not in r and
                all((-s)%ell and tables[ell][(-s)%ell]>0 for ell in aux)]
    assert eligible
    missed=min(eligible,key=abs)
    assert not literal_inverse(-missed,Q,k,A)
    print(f"literal three-chord prefix k={k}, A={len(A)}, Q={Q}, "
          f"nonzero prefix stock={R}, support={len(r)}, B={B}, "
          f"prefix hits={hit}, exact weighted matches={weighted}; "
          f"actual missed target={-missed}, local pairs="
          f"{[tables[ell][(-missed)%ell] for ell in aux]}")


if __name__=="__main__":
    test(0)
    test(-5)
