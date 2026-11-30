"""Exact true diagonal-center norm, depths, and gcd band."""

from math import gcd

p, q = 7, 11
first = (60,2938625,2938479,5024)
second = (774,2938604,2938500,4310)
third = (5158,69,65,5294)


def extract(rect):
    a,b,c,d = rect
    assert len(set(rect)) == 4 and min(rect) > 0
    u,v = b-a,c-a
    A,B,s,t = a+d,b+c,d-a,b-c
    w = A-B
    assert w and s and t
    assert all(d0%p==0 and d0%p**2 for d0 in (u,u+w))
    assert all(d0%q==0 and d0%q**2 for d0 in (v,v+w))
    assert len({0,(3*a*a)%p,(3*c*c)%p}) == 3
    assert len({0,(3*a*a)%q,(3*b*b)%q}) == 3
    D = a**3+d**3-b**3-c**3
    N = 4*D-A**3+B**3
    assert N == 3*A*s*s-3*B*t*t and N % (p*q) == 0
    assert B*t*t == A*s*s-N//3
    assert (A-B)%(p*q) == (s+t)%p == (s-t)%q == 0
    E = s*s-t*t+w*B
    return D,N,A,B,E,u*v*(u+w)*(v+w),((3*a*a)%q,(3*b*b)%q)


X,Y,Z = map(extract,(first,second,third))
assert len(set(first+second)) == 8
assert X[0]==Y[0]==-50749309350134897040
assert X[1]==Y[1]==0 and X[2:4]==Y[2:4]
assert X[4] and Y[4] and X[4] != Y[4] and X[5] != Y[5]
assert (X[6],Y[6]) == ((9,5),(4,1))
assert Z[1] and gcd(Z[2],Z[3]) == 134
g = gcd(Z[2],Z[3])
assert (Z[2]//g,Z[3]//g) == (78,1)
assert gcd(g,p*q) == 1 and (Z[2]-Z[3])//g == p*q

# The exceptional fixed-score center equation is definite
# even outside the common large monotone piece.
a0,b0,k0 = 6,8,-37
phi = lambda x: x**3+4*k0*x
assert phi(a0) == phi(b0) and a0 != b0
assert a0*a0 + a0*b0 + b0*b0 == -4*k0

print("PASS: true homogeneous center norm and adjacent prime-product gcd band")
