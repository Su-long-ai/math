"""Exact integer scopes for full-contact and large-own-prime W iterations."""
from itertools import product


def check():
    outside=own=terminal=0
    for m in range(3,101):
        d=2*m+1
        for a in range(2,m+1,2):
            for b in range(a,2*m-a+1,2):
                nu=d-a-b
                if nu<1:
                    continue
                C=(m+1+a-1)//a
                D=C-1
                p=2*m-C
                assert p<=2*m-2 and p>=0
                assert 2*m*a-m-1>=p*a
                assert 2*m*b-m-1>=p*b
                if nu>D:
                    outside+=1
                    for pp in range(p,2*m-1):
                        assert nu>2*m-1-pp
                else:
                    own+=1
                    assert a+D<=m+1
                    assert b>=m>D
                    for pp in range(p,2*m-1):
                        cc=2*m-pp
                        assert cc>=2 and cc*b-m-1>cc-1
                if nu==1:
                    assert a+b==2*m and a<=m
                    assert a//2+b>m+1
                    terminal+=1
    print("actual start/degree gates, outside, high own, final odd pattern",outside,own,terminal)


if __name__=="__main__":
    check()
