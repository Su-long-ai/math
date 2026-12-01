#!/usr/bin/env python3
"""Checks for the signed unit-level Hadamard / A03 pair-code identities."""

from itertools import combinations


def f(x,k):
    return x**3+k*x


def audit(a,b,c,d,k,eps):
    assert a<b<c<d
    assert f(a,k)+f(d,k)-f(b,k)-f(c,k)==eps
    assert abs(eps)==1
    p=b-a
    q=c-b
    r=d-c
    kk=p-r
    assert kk>0
    T=a+b+c+d
    X=p+r
    Y=p+r+2*q
    Q=a*a-b*b-c*c+d*d
    assert 4*a==T-kk-X-Y
    assert 2*Q==X*Y-kk*T
    assert 16*eps == -kk*(3*T*T+kk*kk+16*k+3*X*X+3*Y*Y)+6*T*X*Y
    assert Q<0


def main():
    found=0
    for k in (-4,-2,0,2,4):
        vals=range(3,160)
        pairmap={}
        for a,b in combinations(vals,2):
            pairmap.setdefault(f(a,k)+f(b,k),[]).append((a,b))
        for s,ps in pairmap.items():
            for eps in (-1,1):
                for uv in pairmap.get(s-eps,[]):
                    for xy in ps:
                        roots=sorted(xy+uv)
                        if len(set(roots))<4:
                            continue
                        a,b,c,d=roots
                        e=f(a,k)+f(d,k)-f(b,k)-f(c,k)
                        if abs(e)==1:
                            audit(a,b,c,d,k,e)
                            found+=1
                            if found>=100:
                                print("unit signed pair-code checks: PASS",found)
                                return
    print("unit signed pair-code checks: PASS; fixtures",found)


if __name__=="__main__":
    main()
