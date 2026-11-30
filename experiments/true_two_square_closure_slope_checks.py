"""True labelled square closures and exact rational-slope completion."""

from fractions import Fraction as F
from itertools import product

p,q,k = 5,11,42512006
first = (4394,4599,2788,3103)
second = (4964,4734,3468,3128)
f = lambda z: z**3+k*z
fp = lambda z: 3*z*z+k
assert len(set(first+second)) == 8 and min(first+second) > 0


def extract(S):
    a,b,c,d = S
    u,v,w = b-a,c-a,a+d-b-c
    A,B,s,t = a+d,b+c,d-a,b-c
    D,Q = f(a)+f(d)-f(b)-f(c),a*a+d*d-b*b-c*c
    E=s*s-t*t+w*B
    lam=F(Q,w)
    assert a%p==b%p==4 and c%p==d%p==3
    assert len({0,fp(a)%p,fp(c)%p})==3
    assert len({0,fp(a)%q,fp(b)%q})==3
    assert all(x%p==0 and x%p**2 for x in (u,u+w))
    assert all(x%q==0 and x%q**2 for x in (v,v+w))
    assert D-f(a)+f(a-w)==3*B*(d-b)*(d-c)!=0
    assert E==2*Q-w*A
    assert 4*D == w*(w*w+3*t*t+4*k+6*A*lam-3*A*A)
    norm=(F(4*D,w)-w*w-4*k-3*lam*lam)/3
    assert norm==t*t-(A-lam)**2 and norm != 0
    assert 4*lam.denominator*D % w == 0
    return D,w,Q,lam,u*v*(u+w)*(v+w),(fp(a)%q,fp(b)%q)


X,Y=extract(first),extract(second)
assert X[0]==Y[0]==446387700
assert (X[1],Y[1],X[2],Y[2])==(110,-110,12100,-12100)
assert X[3]==Y[3]==110 and (X[1]-Y[1])%(p*q)==0
assert (X[4],Y[4])==(155146345200,187881443200)
assert len(set(X[5]+Y[5]))==4

# The hypothetical zero split norm in the translated square
# forces a common true endpoint, with either orientation.
for A,B in [(F(11,7),F(6,11)),(F(-5,3),F(23,8)),(0,F(5,2))]:
    for e1,e2 in product((-1,1),repeat=2):
        s,t=e1*B,e2*A
        plus={(A+s)/2,(A-s)/2}
        minus={(B+t)/2,(B-t)/2}
        assert (A+B)/2 in (plus&minus)

print("PASS: actual nonzero closure difference, shared slope, and zero-norm exclusion")
