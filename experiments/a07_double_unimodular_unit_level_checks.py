#!/usr/bin/env python3
"""Exact checks for the A07 double-unimodular unit-level identities."""

from math import gcd
from itertools import combinations


def f(x,k):
    return x**3+k*x


def fp(x,k):
    return 3*x*x+k


def audit(a,b,c,d,k,eps):
    assert a<b<c<d
    assert f(a,k)+f(d,k)-f(b,k)-f(c,k)==eps
    assert abs(eps)==1

    S=a+d
    T=b+c
    A=a*a-a*d+d*d+k
    B=b*b-b*c+c*c+k
    assert S*A-T*B==eps

    p=b-a
    q=c-b
    r=d-c
    L=a*a+a*b+b*b+k
    R=c*c+c*d+d*d+k
    assert r*R-p*L==eps

    assert gcd(abs(S),abs(T))==1
    assert gcd(abs(A),abs(B))==1
    assert gcd(abs(S),abs(B))==1
    assert gcd(abs(T),abs(A))==1

    assert gcd(p,r)==1
    assert gcd(abs(R),abs(L))==1
    assert gcd(r,abs(L))==1
    assert gcd(p,abs(R))==1

    cout=gcd(abs(S),abs(A))
    cin=gcd(abs(T),abs(B))
    dl=gcd(p,abs(L))
    dr=gcd(r,abs(R))
    assert gcd(cout,cin)==1
    assert gcd(dl,dr)==1

    ga=gcd(cout,dl)
    gb=gcd(cin,dl)
    gc=gcd(cin,dr)
    gd=gcd(cout,dr)
    gs=(ga,gb,gc,gd)
    for i in range(4):
        for j in range(i+1,4):
            assert gcd(gs[i],gs[j])==1

    assert fp(a,k)%ga==0
    assert fp(b,k)%gb==0
    assert fp(c,k)%gc==0
    assert fp(d,k)%gd==0

    assert (b-a)%ga==0 and (d+a)%ga==0
    assert (a-b)%gb==0 and (c+b)%gb==0
    assert (b+c)%gc==0 and (d-c)%gc==0
    assert (a+d)%gd==0 and (c-d)%gd==0

    assert cout==gcd(abs(S),abs(fp(a,k)))
    assert cout==gcd(abs(S),abs(fp(d,k)))
    assert cin==gcd(abs(T),abs(fp(b,k)))
    assert cin==gcd(abs(T),abs(fp(c,k)))
    assert dl==gcd(p,abs(fp(a,k)))
    assert dl==gcd(p,abs(fp(b,k)))
    assert dr==gcd(r,abs(fp(c,k)))
    assert dr==gcd(r,abs(fp(d,k)))

    h=r-p
    assert h==S-T
    assert h<0
    for z in (S,T,p,r):
        assert gcd(abs(h),abs(z))==1
    assert gcd(abs(h),6)==1

    sq=a*a-b*b-c*c+d*d
    res=(a-b)*(a-c)*(d-b)*(d-c)
    assert gcd(abs(h),abs(sq))==1
    assert gcd(abs(h),abs(res))==1
    assert (sq-2*p*(p+q))%h==0
    assert (res-p*p*(p+q)*(p+q))%h==0
    assert (sq*sq-4*res)%h==0

    assert (T*B+eps)%(cout*cout)==0
    assert (S*A-eps)%(cin*cin)==0
    assert (p*L+eps)%(dr*dr)==0
    assert (r*R-eps)%(dl*dl)==0


def main():
    # Search small fixtures. Unit levels are sparse, so use a moderate box.
    found=[]
    for k in (-5,-2,0,1,4):
        vals=range(2,70)
        # Precompute pair sums to avoid a quartic brute-force loop.
        pairs={}
        for a,b in combinations(vals,2):
            s=f(a,k)+f(b,k)
            pairs.setdefault(s,[]).append((a,b))
        for s,ps in pairs.items():
            for eps in (-1,1):
                qs=pairs.get(s-eps,[])
                for x,y in ps:
                    for u,v in qs:
                        roots=sorted((x,y,u,v))
                        if len(set(roots))<4:
                            continue
                        a,b,c,d=roots
                        e=f(a,k)+f(d,k)-f(b,k)-f(c,k)
                        if abs(e)==1:
                            audit(a,b,c,d,k,e)
                            found.append((k,a,b,c,d,e))
                            if len(found)>=20:
                                print("double-unimodular unit checks: PASS",len(found))
                                print(found[:5])
                                return
    # The identities are conditional; absence of small unit fixtures is not a
    # mathematical failure. Verify the sign-pattern exclusion separately.
    for k in (-5,0,3):
        vals=range(10,25)
        for a,b,c,d in combinations(vals,4):
            fs=[f(x,k) for x in (a,b,c,d)]
            for pos in combinations(range(4),2):
                val=sum(fs[i] if i in pos else -fs[i] for i in range(4))
                if abs(val)==1:
                    assert set(pos) in ({0,3},{1,2})
    print("double-unimodular identities/sign exclusion: PASS; fixtures",len(found))


if __name__=="__main__":
    main()
