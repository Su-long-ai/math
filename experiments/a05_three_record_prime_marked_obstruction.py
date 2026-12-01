#!/usr/bin/env python3
"""Exact common-level three-record obstruction for A05."""

from math import gcd

RECS = [
    (25,2,34,45),
    (37,21,35,41),
    (29,8,42,49),
]
P = 4817

def data(r):
    x,y,z,w=r
    t=x**3-y**3-z**3+w**3
    h=x-y-z+w
    q=x*x-y*y-z*z+w*w
    R=(x-y)*(x-z)*(w-y)*(w-z)
    gaps=[abs(x-y),abs(x-z),abs(w-y),abs(w-z)]
    return t,h,q,R,gaps

def check():
    ds=[data(r) for r in RECS]
    assert len(set(sum((list(r) for r in RECS), []))) == 12
    assert {d[0] for d in ds} == {67438}
    assert 67438 == 2*7*P
    assert P % 3 == 2

    expected=[
        (34,1490,-97911,[23,9,43,11]),
        (22,1384,3840,[16,2,20,6]),
        (28,1414,-78351,[21,13,41,7]),
    ]
    for d,e,r in zip(ds,expected,RECS):
        assert (d[1],d[2],d[3],d[4]) == e
        cubes=[pow(x,3,P) for x in r]
        assert len(set(cubes))==4

    for i in range(3):
        for j in range(i+1,3):
            Ri,Rj=ds[i][3],ds[j][3]
            g=gcd(abs(Ri),abs(Rj))
            assert g==3
            assert abs(Ri-Rj)>60
            assert min(abs(Ri),abs(Rj))//g>60
            assert all(abs(Rj)%d for d in ds[i][4])
            assert all(abs(Ri)%d for d in ds[j][4])

    print("verified common level",ds[0][0],"prime",P)

if __name__=="__main__":
    check()
