"""Exact fixed-label cubic length C4 in split norms, with nonzero rectangle defect."""

from itertools import product
from math import gcd, prod
from sympy.ntheory.modular import crt
from sympy import isprime


a = (11, 31)
b = (7, 17)
m = prod(a + b)
p = 5
z = 1+2*m
c, cm = map(int, crt((2,3,p,*a,*b), (1,0,2,-1,-1,1,1)))
c += cm * (1 + max(a+b)**6)


def cube_chord(length, center):
    assert (center-length) % 2 == 0
    u, v = (center+length)//2, (center-length)//2
    assert u > v > 0
    return u, v, u**3-v**3


def graph_at(q):
    assert isprime(q) and q not in (2,3,p,*a,*b)
    g = 6*q*q*m*m
    zb = z+g*c
    D = zb**3-z**3
    assert z%p == 4 and zb%p == (4+2*g)%p and D > 0
    assert len({z%p,zb%p,(z+g)%p}) == 3
    assert all(x%p for x in (z,zb,z+g))
    assert gcd(z*c,q) == 1
    assert (zb-z)%q**2 == 0 and (zb-z)%q**3 != 0
    A, B = {}, {}
    roots = [z,zb]
    for i,j in product(range(2), repeat=2):
        h_a,h_b = g*a[i]**2,g*b[j]**2
        num = 4*(D//g)-g*g*(a[i]**6-b[j]**6)
        assert D%g == num%3 == 0
        K = num//3
        assert K%8 == 4
        assert (K+4)%(8*a[i]) == (K-4)%(8*b[j]) == 0
        S_a,S_b = (K+4)//(4*a[i]), (K-4)//(4*b[j])
        assert (a[i]*S_a-b[j]*S_b)*(a[i]*S_a+b[j]*S_b) == K
        A[i,j], B[i,j] = cube_chord(h_a,S_a), cube_chord(h_b,S_b)
        ua,va,X = A[i,j]
        ub,vb,Y = B[i,j]
        assert X-Y == D and X > 0 and Y > 0
        assert len({z,zb,ua,va,ub,vb}) == 6
        assert va%p == z%p and vb%p == zb%p
        assert ua%p == ub%p == (z+g)%p
        assert (ua-va)%q**3 and (ub-vb)%q**3
        assert all(x%q for x in (z,va,vb))
        assert len({z*z%q,va*va%q,vb*vb%q}) == 3
        assert z-zb+h_a-h_b != 0
        roots.extend((ua,va,ub,vb))
    assert len(set(roots)) == len(roots)
    assert len({A[i,j][2] for i,j in A}) == 4
    defect = A[0,0][2]+A[1,1][2]-A[0,1][2]-A[1,0][2]
    assert defect != 0
    assert 96*defect == -g**5*(a[0]**6-a[1]**6)*(b[0]**6-b[1]**6)
    return max(roots), defect


if __name__ == "__main__":
    for q in (101,103,107,109,113):  # fixed q fixtures, not bulk inputs
        try:
            height, defect = graph_at(q)
        except AssertionError:
            continue
        print(f"true length C4: p={p}, q={q}, height={height}, rectangle defect={defect}")
        break
    else:
        raise AssertionError("no chosen fixture passed")
